import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { LogOut, ExternalLink, Save } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ContentEditor, PhotoField } from "@/components/admin/ContentEditor";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import { contentSchema, type SiteContent } from "@/lib/content-schema";
import copyLabels from "@/lib/content-copy-labels.json";

export const Route = createFileRoute("/admin")({
  head: () => ({meta: [
    {title: "Admin — SN Interior Studio"}, {name: "description", content: "Private website content management for SN Interior Studio."},
    {property: "og:title", content: "Admin — SN Interior Studio"}, {property: "og:description", content: "Private website content management for SN Interior Studio."},
    {property: "og:type", content: "website"}, {name: "twitter:card", content: "summary"}, {name: "robots", content: "noindex, nofollow"},
  ]}), component: Admin,
});
const tabs = ["Hero", "Projects", "About", "Services", "Testimonials", "Contact", "Other sections"] as const;
type Tab = typeof tabs[number];
const prefixes: Record<Tab,string[]> = {Hero:["Hero"],Projects:["Portfolio"],About:["Studio"],Services:["Services"],Testimonials:["Reviews"],Contact:["Contact"],"Other sections":["Intro","Process","Footer","Nav","Estimator"]};

function Admin() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [status,setStatus]=useState<"loading"|"login"|"denied"|"admin">("loading");
  const [busy,setBusy]=useState(false); const [tab,setTab]=useState<Tab>("Hero");
  const [content,setContent]=useState<SiteContent|null>(null); const [version,setVersion]=useState(0);
  const [dirty,setDirty]=useState(false);
  async function load() {
    const {data:{user},error} = await supabase.auth.getUser();
    if(error || !user){setStatus("login");return;}
    const {data:isAdmin,error:roleError}=await supabase.rpc("has_role",{_user_id:user.id,_role:"admin"});
    if(roleError || !isAdmin){setStatus("denied");return;}
    const {data,error:contentError}=await supabase.from("site_content").select("content,version").eq("id","website").single();
    if(contentError || !data)throw new Error("Content could not be loaded. Please try again.");
    setContent(contentSchema.parse(data.content));setVersion(data.version);setDirty(false);setStatus("admin");
  }
  useEffect(()=>{void load().catch(e=>{toast.error(e.message);setStatus("login");});},[]);
  useEffect(()=>{const guard=(e:BeforeUnloadEvent)=>{if(dirty){e.preventDefault();e.returnValue="";}};window.addEventListener("beforeunload",guard);return()=>window.removeEventListener("beforeunload",guard);},[dirty]);
  async function login(e:FormEvent){e.preventDefault();setBusy(true);try{
    const {error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;
    setPassword("");await load();
  }catch(error){toast.error(error instanceof Error?error.message:"Sign-in failed");}finally{setBusy(false);}}
  async function logout(){if(dirty&&!window.confirm("Discard unsaved changes and log out?"))return;const {error}=await supabase.auth.signOut();if(error){toast.error(error.message);return;}setContent(null);setDirty(false);setStatus("login");}
  function change(key:keyof SiteContent,value:unknown){setContent(old=>old?{...old,[key]:value}:old);setDirty(true);}
  async function save(){if(!content)return;setBusy(true);try{
    const parsed=contentSchema.safeParse(content);
    if(!parsed.success){const issue=parsed.error.issues[0];throw new Error(`${issue?.path.join(" / ")}: ${issue?.message}`);}
    const {data,error}=await supabase.from("site_content").update({content:JSON.parse(JSON.stringify(parsed.data)) as NonNullable<Json>}).eq("id","website").eq("version",version).select("version").single();
    if(error || !data)throw new Error("Save failed or another admin has changed the site. Your edits are kept here; reload before merging changes.");
    setVersion(data.version);setDirty(false);toast.success("Changes saved — refresh the live site to see them");
  }catch(error){toast.error(error instanceof Error?error.message:"Changes could not be saved");}finally{setBusy(false);}}
  const bodyClass="min-h-screen bg-background text-foreground";
  if(status==="loading")return <main className={`${bodyClass} flex items-center justify-center`}>Loading…</main>;
  if(status!=="admin")return <main className={`${bodyClass} flex items-center justify-center px-5`}><div className="w-full max-w-sm">
    <h1 className="font-display text-3xl">SN Interior Studio</h1><p className="mb-8 mt-2 text-sm text-muted-foreground">Admin login</p>
    {status==="denied"?<div className="space-y-5"><p>This account does not have administrator access.</p><Button onClick={()=>void logout()}><LogOut/>Logout</Button></div>:<form onSubmit={login} className="space-y-5">
      <label className="grid gap-2 text-sm">Email<input type="email" required autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} className="h-12 rounded-md border border-input bg-background px-3" /></label>
      <label className="grid gap-2 text-sm">Password<input type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} className="h-12 rounded-md border border-input bg-background px-3" /></label>
      <Button type="submit" disabled={busy} className="h-12 w-full">{busy?"Signing in…":"Login"}</Button>
    </form>}
  </div></main>;
  if(!content)return null;
  const copy=Object.fromEntries(Object.entries(content.copy).filter(([key])=>prefixes[tab].some(prefix=>key.startsWith(prefix+"."))));
  const assets=Object.entries(content.assets).filter(([key])=>prefixes[tab].some(prefix=>key.startsWith(prefix+".")));
  return <main className={bodyClass}>
    <header className="sticky top-0 z-20 border-b border-border bg-background"><div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
      <h1 className="font-display text-xl">SN Interior Studio</h1><div className="flex flex-wrap gap-2">
        <Button variant="outline" asChild><a href="https://sninteriorstudio.com/" target="_blank" rel="noreferrer"><ExternalLink/>View Live Site</a></Button>
        <Button variant="outline" onClick={()=>void logout()}><LogOut/>Logout</Button>
      </div>
    </div><nav className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4 pb-3" aria-label="Content tabs">{tabs.map(t=><Button key={t} variant={tab===t?"default":"ghost"} onClick={()=>setTab(t)} aria-pressed={tab===t}>{t}</Button>)}</nav></header>
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-8 pb-32">
      <h2 className="font-display text-3xl">{tab}</h2>
      {tab==="Hero"&&<ContentEditor value={content.hero} onChange={v=>change("hero",v)} />}
      {tab==="Projects"&&<ContentEditor name="project" value={content.projects} onChange={v=>change("projects",v)} />}
      {tab==="About"&&<ContentEditor value={content.about} onChange={v=>change("about",v)} />}
      {tab==="Services"&&<ContentEditor name="service" value={content.services} onChange={v=>change("services",v)} />}
      {tab==="Testimonials"&&<ContentEditor value={content.testimonials} onChange={v=>change("testimonials",v)} />}
      {tab==="Contact"&&<ContentEditor value={content.studio} onChange={v=>change("studio",v)} />}
      {tab==="Other sections"&&<><h3 className="text-lg font-medium">Process</h3><ContentEditor name="step" value={content.process} onChange={v=>change("process",v)}/><h3 className="text-lg font-medium">Intro</h3><ContentEditor value={content.intro} onChange={v=>change("intro",v)}/><h3 className="text-lg font-medium">Navigation</h3><ContentEditor name="link" value={content.navigation} onChange={v=>change("navigation",v)}/></>}
      {Object.keys(copy).length>0&&<section className="space-y-5 border-t border-border pt-6"><h3 className="text-lg font-medium">Section text</h3><ContentEditor value={copy} labels={copyLabels} onChange={v=>change("copy",{...content.copy,...v as Record<string,string>})}/></section>}
      {assets.length>0&&<section className="space-y-5 border-t border-border pt-6"><h3 className="text-lg font-medium">Section photos</h3>{assets.map(([key,value])=><PhotoField key={key} label={key.split(".").at(-1)??key} value={value} onChange={v=>change("assets",{...content.assets,[key]:v})}/>)}</section>}
    </div>
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background px-4 py-4"><div className="mx-auto flex max-w-3xl items-center justify-between gap-3"><p className="text-sm text-muted-foreground">{dirty?"Unsaved changes":"All changes saved"}</p><Button disabled={busy||!dirty} onClick={()=>void save()}><Save/>{busy?"Saving…":"Save Changes"}</Button></div></div>
  </main>;
}