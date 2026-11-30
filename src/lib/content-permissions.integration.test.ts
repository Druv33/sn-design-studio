import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url=process.env['SUPABASE_URL'];
const key=process.env['SUPABASE_PUBLISHABLE_KEY'];
const serviceKey=process.env['SUPABASE_SERVICE_ROLE_KEY'];
const adminToken=process.env['CMS_ADMIN_TEST_TOKEN'];
const adminId=process.env['CMS_ADMIN_TEST_ID'];

describe.runIf(Boolean(url&&key&&serviceKey&&adminToken&&adminId))("Actual live content access policies",()=>{
  let anon:SupabaseClient, admin:SupabaseClient, outsider:SupabaseClient, service:SupabaseClient;
  let outsiderId="";
  const client=(apiKey:string, token?:string)=>createClient(url??"",apiKey,{auth:{persistSession:false,autoRefreshToken:false,storageKey:`cms-test-${crypto.randomUUID()}`},global:{fetch:(input,init)=>{
    const headers=new Headers(init?.headers);
    if(token)headers.set("Authorization",`Bearer ${token}`);
    else if(apiKey.startsWith("sb_"))headers.delete("Authorization");
    headers.set("apikey",apiKey);return fetch(input,{...init,headers});
  }}});
  beforeAll(async()=>{
    anon=client(key??"");admin=client(key??"",adminToken);service=client(serviceKey??"");
    const password=crypto.randomUUID()+crypto.randomUUID();
    const {data,error}=await service.auth.admin.createUser({email:`permission-test-${crypto.randomUUID()}@example.com`,password,email_confirm:true});
    if(error||!data.user)throw new Error("Permission test account could not be created");
    outsiderId=data.user.id;
    const login=client(key??"");const signed=await login.auth.signInWithPassword({email:data.user.email??"",password});
    if(signed.error||!signed.data.session)throw new Error("Permission test session failed");
    outsider=client(key??"",signed.data.session.access_token);
  });
  afterAll(async()=>{if(outsiderId)await service.auth.admin.deleteUser(outsiderId);});
  it("allows visitors to read the website document",async()=>{
    const {data,error}=await anon.from("site_content").select("id").eq("id","website").single();
    expect(error).toBeNull();expect(data?.id).toBe("website");
  });
  it("denies visitor edits",async()=>{
    const {data,error}=await anon.from("site_content").update({updated_at:new Date().toISOString()}).eq("id","website").select("id");
    expect(error?true:data?.length===0).toBe(true);
  });
  it("denies signed-in non-admin edits",async()=>{
    const {data,error}=await outsider.from("site_content").update({updated_at:new Date().toISOString()}).eq("id","website").select("id");
    expect(error?true:data?.length===0).toBe(true);
  });
  it("denies assigning oneself an administrator role",async()=>{
    const {error}=await outsider.from("user_roles").insert({user_id:outsiderId,role:"admin"});
    expect(error).not.toBeNull();
  });
  it("allows the assigned administrator to edit",async()=>{
    const {data,error}=await admin.from("site_content").update({updated_at:new Date().toISOString()}).eq("id","website").select("id").single();
    expect(error).toBeNull();expect(data?.id).toBe("website");
  });
  it("denies non-admin photo uploads",async()=>{
    const {error}=await outsider.storage.from("site-images").upload(`uploads/permission-${crypto.randomUUID()}.webp`,new Uint8Array([1,2,3]),{contentType:"image/webp"});
    expect(error).not.toBeNull();
  },15000);
});