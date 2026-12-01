import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ImagePlus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { reorderItems } from "@/lib/content-schema";

const options: Record<string, string[]> = {
  category: ["Living & Dining", "Modular Kitchens", "Bedrooms", "Mandir & Foyers", "Commercial"],
  size: ["regular", "tall", "wide"], icon: ["turnkey", "kitchen", "living", "bedroom", "mandir", "planning"],
};
const inputClass = "w-full min-w-0 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring";
const labelFor = (key: string) => ({src: "Banner photo", image: "Project photo", alt: "Image description (SEO)", story: "Description", body: "Description", word: "Room name", phoneHref: "Phone link (tel:+91…)", whatsappNumber: "WhatsApp number (country code, no +)", instagramUrl: "Instagram link", reelsUrl: "Instagram Reels link"})[key] ?? key.replace(/([A-Z])/g, " $1").replace(/^./, c => c.toUpperCase());

function newValue(value: unknown): unknown {
  if (typeof value === "string") return "";
  if (typeof value === "number") return 0;
  if (Array.isArray(value)) return [];
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, child]) => [key,
    key === "id" ? crypto.randomUUID() : key === "title" ? "New item" : options[key] || key === "className" ? child : newValue(child),
  ]));
  return "";
}

function emptyTemplate(name: string): unknown {
  if (name === "project") return {id: crypto.randomUUID(), title: "New item", category: "Living & Dining", material: "", image: "", alt: "", size: "regular", story: "", highlights: [], palette: []};
  if (name === "service") return {icon: "planning", title: "New item", body: "", cta: "Get Quote"};
  if (name === "REVIEWS") return {name: "", date: "", text: ""};
  if (name === "promises") return {title: "New item", body: ""};
  if (name === "step") return {title: "New item", body: "", meta: ""};
  if (name === "link") return {id: "contact", label: "Contact"};
  if (name === "facts") return {value: "", label: ""};
  if (name === "hours") return {day: "", time: ""};
  return "";
}

export function PhotoField({value, onChange, label}: {value: string; onChange: (v: string) => void; label: string}) {
  const [preview, setPreview] = useState(value);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let cancelled = false;
    if (!value.startsWith("storage://")) {setPreview(value); return;}
    supabase.storage.from("site-images").createSignedUrl(value.slice(10), 3600).then(({data}) => {
      if (!cancelled && data) setPreview(data.signedUrl);
    });
    return () => {cancelled = true;};
  }, [value]);
  async function upload(file: File) {
    if (file.size > 20 * 1024 * 1024) {toast.error("Please choose a photo under 20 MB"); return;}
    setBusy(true);
    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 1920 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(bitmap.width * scale); canvas.height = Math.round(bitmap.height * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("This photo could not be processed");
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height); bitmap.close();
      const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error("Photo conversion failed")), "image/webp", 0.86));
      const path = `uploads/${crypto.randomUUID()}.webp`;
      const {error} = await supabase.storage.from("site-images").upload(path, blob, {contentType: "image/webp", upsert: false});
      if (error) throw error;
      onChange(`storage://${path}`); toast.success("Photo uploaded — save changes to show it on the site");
    } catch (error) {toast.error(error instanceof Error ? error.message : "Photo upload failed");}
    finally {setBusy(false);}
  }
  return <div className="space-y-2">
    <label className="block space-y-2"><span className="text-sm font-medium">{label}</span><input aria-label={label} className={inputClass} value={value} onChange={e => onChange(e.target.value)} /></label>
    {preview && <img src={preview} alt={label} className="h-36 w-full rounded-md border border-border object-contain" />}
    <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm">
      <ImagePlus className="h-4 w-4" /> {busy ? "Uploading…" : "Upload photo"}
      <input type="file" className="sr-only" accept="image/jpeg,image/png,image/webp,image/avif" disabled={busy} onChange={e => {const file=e.target.files?.[0]; if(file) void upload(file); e.target.value="";}} aria-label={`Upload ${label}`} />
    </label>
  </div>;
}

export function ContentEditor({value, onChange, name = "", labels = {}}: {value: unknown; onChange: (v: unknown) => void; name?: string; labels?: Record<string, string>}) {
  if (Array.isArray(value)) return <div className="space-y-3">
    {value.map((item, index) => {
      const title = item && typeof item === "object" && "title" in item ? String(item.title) : item && typeof item === "object" && "name" in item ? String(item.name) : `${labelFor(name)} ${index+1}`;
      return <details key={index} className="rounded-md border border-border bg-background">
        <summary className="cursor-pointer break-words px-4 py-3 text-sm font-medium">{title}</summary>
        <div className="space-y-4 border-t border-border p-4">
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" size="icon" title="Move up" aria-label={`Move ${title} up`} disabled={index===0} onClick={() => onChange(reorderItems(value,index,-1))}><ArrowUp /></Button>
            <Button type="button" variant="outline" size="icon" title="Move down" aria-label={`Move ${title} down`} disabled={index===value.length-1} onClick={() => onChange(reorderItems(value,index,1))}><ArrowDown /></Button>
            <Button type="button" variant="destructive" size="icon" title="Delete" aria-label={`Delete ${title}`} onClick={() => {if(window.confirm(`Delete ${title}? Save Changes will apply this to the live site.`))onChange(value.filter((_,i)=>i!==index));}}><Trash2 /></Button>
          </div>
          <ContentEditor value={item} name={name} onChange={v => onChange(value.map((old,i)=>i===index?v:old))} />
        </div>
      </details>;
    })}
    <Button type="button" variant="outline" onClick={() => onChange([...value,value.length ? newValue(value[0]) : emptyTemplate(name)])}><Plus />Add {labelFor(name)}</Button>
  </div>;
  if (value && typeof value === "object") return <div className="grid min-w-0 gap-5">{Object.entries(value).filter(([key]) => key !== "className" && key !== "id").map(([key,child]) => <ContentEditor key={key} value={child} name={key} labels={labels} onChange={v => onChange({...value,[key]:v})} />)}</div>;
  const label = labels[name] ?? labelFor(name);
  if(typeof value === "string" && (name === "image" || name === "src" || name.startsWith("asset:"))) return <PhotoField value={value} label={label} onChange={onChange} />;
  if(options[name] && typeof value === "string") return <label className="grid gap-2 text-sm font-medium">{label}<select aria-label={label} value={value} className={inputClass} onChange={e => onChange(e.target.value)}>{options[name]?.map(option => <option key={option}>{option}</option>)}</select></label>;
  return <label className="grid min-w-0 gap-2 text-sm font-medium"><span className="break-words">{label}</span>{typeof value === "number" ? <input aria-label={label} type="number" className={inputClass} value={value} onChange={e => onChange(Number(e.target.value))} /> : <textarea aria-label={label} className={inputClass} rows={typeof value === "string" && value.length > 100 ? 4 : 2} value={String(value ?? "")} onChange={e => onChange(e.target.value)} />}</label>;
}