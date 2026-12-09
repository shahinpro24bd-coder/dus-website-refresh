import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Check, ExternalLink, FileText, Image as ImageIcon, Lock, LogOut, Mail, RotateCcw, Save, Search, Settings, Upload } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { getAdminMessages, resetSiteContent, saveSiteContent, updateAdminMessage } from "@/lib/content.functions";
import { imageFields, settingFields, textDefaults, defaultBangla } from "@/lib/content-schema";
import { imageKey, textKey, type ContentKind, type ContentMap } from "@/lib/content";
import { useContent } from "@/lib/editable";
import { useContentMap } from "@/lib/content-context";
import { useT } from "@/lib/i18n";
import type { Database } from "@/integrations/supabase/types";

type Message = Database["public"]["Tables"]["quote_requests"]["Row"];
type Tab = "settings" | "text" | "media" | "messages";

const tabs: { id: Tab; label: string; icon: typeof Settings }[] = [
  { id: "settings", label: "Site settings", icon: Settings },
  { id: "text", label: "Text content", icon: FileText },
  { id: "media", label: "Images", icon: ImageIcon },
  { id: "messages", label: "Visitor messages", icon: Mail },
];

async function save(key: string, en: string, bn: string, kind: ContentKind) {
  await saveSiteContent({ data: { key, valueEn: en, valueBn: bn, kind } });
}

export function AdminDashboard() {
  const tr = useT();
  const router = useRouter();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<Tab>("settings");
  const [access, setAccess] = useState<"checking" | "allowed" | "denied">("checking");

  useEffect(() => {
    let active = true;
    void supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { if (active) setAccess("denied"); return; }
      const { data: role } = await supabase.from("user_roles").select("role").eq("user_id", data.user.id).eq("role", "admin").maybeSingle();
      if (active) setAccess(role ? "allowed" : "denied");
    });
    return () => { active = false; };
  }, []);

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", search: { redirect: "/admin" }, replace: true });
  };

  if (access !== "allowed") {
    return <main className="admin-loading"><img src="/media/dus_logo_clear.png" alt="DUS" /><p>{tr(access === "checking" ? "Checking administrator access…" : "This account does not have administrator access.")}</p>{access === "denied" && <button className="admin-button" onClick={() => void signOut()}>{tr("Sign out")}</button>}</main>;
  }

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <Link to="/" className="admin-brand"><img src="/media/dus_logo_clear.png" alt="DUS" /><span><strong>DUS</strong><small>{tr("Website administration")}</small></span></Link>
        <nav aria-label={tr("Administration sections")}>
          {tabs.map((item) => <button key={item.id} className={tab === item.id ? "is-active" : ""} onClick={() => setTab(item.id)}><item.icon size={19} />{tr(item.label)}</button>)}
        </nav>
        <div className="admin-sidebar-foot"><Link to="/" className="admin-button"><ExternalLink size={17} />{tr("View website")}</Link><button className="admin-button admin-signout" onClick={() => void signOut()}><LogOut size={17} />{tr("Sign out")}</button></div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar"><div><span className="admin-eyebrow">{tr("DUS content manager")}</span><h1>{tr(tabs.find((item) => item.id === tab)?.label ?? "Administration")}</h1></div><span className="admin-live"><i />{tr("Changes appear on the live website")}</span></header>
        {tab === "settings" && <SettingsPanel onSaved={() => router.invalidate()} />}
        {tab === "text" && <TextPanel onSaved={() => router.invalidate()} />}
        {tab === "media" && <MediaPanel onSaved={() => router.invalidate()} />}
        {tab === "messages" && <MessagesPanel />}
      </section>
    </main>
  );
}

function TextEditor({ defaultEnglish, onSaved, compact = false }: { defaultEnglish: string; onSaved: () => void; compact?: boolean }) {
  const tr = useT();
  const content = useContentMap();
  const key = textKey(defaultEnglish);
  const saved = content[key];
  const [en, setEn] = useState(saved?.en ?? defaultEnglish);
  const [bn, setBn] = useState(saved?.bn ?? defaultBangla(defaultEnglish));
  const [busy, setBusy] = useState(false);
  useEffect(() => { setEn(saved?.en ?? defaultEnglish); setBn(saved?.bn ?? defaultBangla(defaultEnglish)); }, [key, saved, defaultEnglish]);
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true);
    try { await save(key, en, bn, "text"); onSaved(); toast.success(tr("Text saved")); }
    catch { toast.error(tr("Could not save. Please try again.")); }
    finally { setBusy(false); }
  };
  const reset = async () => {
    setBusy(true);
    try { await resetSiteContent({ data: { key } }); setEn(defaultEnglish); setBn(defaultBangla(defaultEnglish)); onSaved(); toast.success(tr("Original text restored")); }
    catch { toast.error(tr("Could not restore the original text")); }
    finally { setBusy(false); }
  };
  return <form className={`admin-editor ${compact ? "is-compact" : ""}`} onSubmit={submit}>
    <div className="admin-editor-grid">
      <label><span>{tr("English")}</span><textarea value={en} onChange={(e) => setEn(e.target.value)} rows={compact ? 2 : 5} /></label>
      <label><span>{tr("Bangla")}</span><textarea value={bn} onChange={(e) => setBn(e.target.value)} rows={compact ? 2 : 5} /></label>
    </div>
    <div className="admin-editor-actions"><button className="admin-button admin-button-primary" disabled={busy}><Save size={16} />{tr("Save changes")}</button>{saved && <button type="button" className="admin-button" disabled={busy} onClick={() => void reset()}><RotateCcw size={16} />{tr("Restore original")}</button>}</div>
  </form>;
}

function SettingsPanel({ onSaved }: { onSaved: () => void }) {
  const tr = useT();
  return <div className="admin-content"><p className="admin-intro">{tr("Update the organisation's contact details. Phone and WhatsApp links update automatically.")}</p><div className="admin-settings-grid">{settingFields.map((field) => <section className="admin-panel" key={field.value}><h2>{tr(field.label)}</h2><TextEditor defaultEnglish={field.value} onSaved={onSaved} compact /></section>)}<PasswordPanel /></div></div>;
}

function TextPanel({ onSaved }: { onSaved: () => void }) {
  const tr = useT();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const filtered = useMemo(() => textDefaults.filter((text) => `${text} ${defaultBangla(text)}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const pages = Math.max(1, Math.ceil(filtered.length / 25));
  const safePage = Math.min(page, pages - 1);
  const shown = filtered.slice(safePage * 25, safePage * 25 + 25);
  const [selected, setSelected] = useState(textDefaults[0] ?? "About Us");
  return <div className="admin-content"><p className="admin-intro">{tr("Every English and Bangla website sentence can be changed here. Search for a sentence, select it, edit both languages and save.")}</p><div className="admin-text-layout"><section className="admin-panel admin-text-list"><label className="admin-search"><Search size={17} /><input value={query} onChange={(e) => { setQuery(e.target.value); setPage(0); }} placeholder={tr("Search website text")} /></label><div className="admin-text-count">{tr("Website text entries")}: {filtered.length}</div><div className="admin-text-items">{shown.map((text) => <button key={text} className={selected === text ? "is-active" : ""} onClick={() => setSelected(text)}><span>{text}</span><small>{defaultBangla(text)}</small></button>)}</div><div className="admin-pagination"><button disabled={safePage === 0} onClick={() => setPage(safePage - 1)}>{tr("Previous")}</button><span>{safePage + 1} / {pages}</span><button disabled={safePage >= pages - 1} onClick={() => setPage(safePage + 1)}>{tr("Next")}</button></div></section><section className="admin-panel admin-selected-text"><h2>{tr("Edit selected text")}</h2><p>{selected}</p><TextEditor key={selected} defaultEnglish={selected} onSaved={onSaved} /></section></div></div>;
}

function MediaPanel({ onSaved }: { onSaved: () => void }) {
  const tr = useT();
  const { get } = useContent();
  const content = useContentMap();
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState("");
  const [urls, setUrls] = useState<Record<string, string>>({});
  const fields = imageFields.filter((field) => `${field.label} ${field.field}`.toLowerCase().includes(query.toLowerCase()));
  const upload = async (field: string, file: File) => {
    if (!file.type.startsWith("image/") || file.size > 10 * 1024 * 1024) { toast.error(tr("Choose an image smaller than 10 MB")); return; }
    setBusy(field);
    try {
      const clean = file.name.toLowerCase().replace(/[^a-z0-9._-]/g, "-").slice(-80);
      const path = `uploads/${Date.now()}-${clean}`;
      const { error } = await supabase.storage.from("site-media").upload(path, file, { contentType: file.type });
      if (error) throw error;
      await save(imageKey(field), `/api/public/media/${path}`, "", "image");
      onSaved(); toast.success(tr("Image uploaded and updated"));
    } catch { toast.error(tr("Could not upload the image")); }
    finally { setBusy(""); }
  };
  const useUrl = async (field: string) => {
    const url = (urls[field] ?? "").trim();
    if (!/^https:\/\//.test(url) && !/^\/[A-Za-z0-9]/.test(url)) { toast.error(tr("Enter a valid secure image address")); return; }
    setBusy(field);
    try { await save(imageKey(field), url, "", "image"); onSaved(); toast.success(tr("Image updated")); }
    catch { toast.error(tr("Could not update the image")); }
    finally { setBusy(""); }
  };
  const reset = async (field: string) => {
    setBusy(field);
    try { await resetSiteContent({ data: { key: imageKey(field) } }); onSaved(); toast.success(tr("Original image restored")); }
    catch { toast.error(tr("Could not restore the image")); }
    finally { setBusy(""); }
  };
  return <div className="admin-content"><p className="admin-intro">{tr("Upload a replacement or paste a secure image address. Images up to 10 MB are supported. Every photo on the website is listed below.")}</p><label className="admin-search admin-media-search"><Search size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tr("Search photos by name or page")} /></label><div className="admin-media-grid">{fields.map((field) => { const key = imageKey(field.field); return <article className="admin-media-card" key={field.field}><div className="admin-media-preview"><img src={get(field.field, field.src)} alt={field.label} loading="lazy" /></div><h2>{tr(field.label)}</h2><code>{field.field}</code><label className="admin-button admin-upload"><Upload size={16} />{tr(busy === field.field ? "Uploading…" : "Upload replacement")}<input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml" disabled={busy === field.field} onChange={(e) => { const file = e.target.files?.[0]; if (file) void upload(field.field, file); e.target.value = ""; }} /></label><div className="admin-image-url"><input value={urls[field.field] ?? ""} onChange={(e) => setUrls({ ...urls, [field.field]: e.target.value })} placeholder={tr("Or paste an image URL")} /><button className="admin-button" disabled={busy === field.field} onClick={() => void useUrl(field.field)}><Check size={16} />{tr("Use")}</button></div>{content[key] && <button className="admin-restore" onClick={() => void reset(field.field)}><RotateCcw size={14} />{tr("Restore original image")}</button>}</article>; })}</div></div>;
}

function MessagesPanel() {
  const tr = useT();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const load = async () => { setLoading(true); try { setMessages(await getAdminMessages()); } catch { toast.error(tr("Could not load messages")); } finally { setLoading(false); } };
  useEffect(() => { void load(); }, []);
  if (loading) return <div className="admin-content"><p>{tr("Loading messages…")}</p></div>;
  return <div className="admin-content"><p className="admin-intro">{tr("Messages submitted through the website contact form appear here. Add a private note and track their progress.")}</p>{messages.length === 0 ? <div className="admin-empty"><Mail size={36} /><h2>{tr("No messages yet")}</h2></div> : <div className="admin-messages">{messages.map((message) => <MessageCard key={message.id} message={message} onSaved={(next) => setMessages(messages.map((m) => m.id === next.id ? next : m))} />)}</div>}</div>;
}

function MessageCard({ message, onSaved }: { message: Message; onSaved: (message: Message) => void }) {
  const tr = useT();
  const [status, setStatus] = useState<Message["status"]>(message.status);
  const [note, setNote] = useState(message.admin_note ?? "");
  const [busy, setBusy] = useState(false);
  const saveMessage = async () => { setBusy(true); try { await updateAdminMessage({ data: { id: message.id, status, adminNote: note } }); onSaved({ ...message, status, admin_note: note }); toast.success(tr("Message updated")); } catch { toast.error(tr("Could not update the message")); } finally { setBusy(false); } };
  return <article className="admin-message"><div className="admin-message-head"><div><h2>{message.name}</h2><p>{new Date(message.created_at).toLocaleString("en-GB")} · {message.property_type || tr("Website visitor")}</p></div><select value={status} onChange={(e) => setStatus(e.target.value as Message["status"])}><option value="new">{tr("New")}</option><option value="in_progress">{tr("In progress")}</option><option value="closed">{tr("Closed")}</option></select></div><div className="admin-message-contact"><a href={`tel:${message.phone}`}>{message.phone}</a>{message.email && <a href={`mailto:${message.email}`}>{message.email}</a>}<span>{message.location}</span></div><dl><div><dt>{tr("Help needed")}</dt><dd>{message.service}</dd></div>{message.company && <div><dt>{tr("Patient age")}</dt><dd>{message.company}</dd></div>}<div><dt>{tr("Message")}</dt><dd>{message.details}</dd></div></dl><label className="admin-note">{tr("Private admin note")}<textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} /></label><button className="admin-button admin-button-primary" disabled={busy} onClick={() => void saveMessage()}><Save size={16} />{tr("Save message")}</button></article>;
}

function PasswordPanel() {
  const tr = useT();
  const [busy, setBusy] = useState(false);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); const form = new FormData(event.currentTarget); const current = String(form.get("current") ?? ""); const next = String(form.get("next") ?? ""); const repeat = String(form.get("repeat") ?? "");
    if (next.length < 8 || next !== repeat) { toast.error(tr("Passwords must match and contain at least 8 characters")); return; }
    setBusy(true); const { error } = await supabase.auth.updateUser({ password: next, current_password: current }); setBusy(false);
    if (error) toast.error(tr("Could not change the password. Check your current password.")); else { event.currentTarget.reset(); toast.success(tr("Password changed")); }
  };
  return <section className="admin-panel"><h2><Lock size={20} /> {tr("Change password")}</h2><form className="admin-form" onSubmit={submit}><label>{tr("Current password")}<input name="current" type="password" required autoComplete="current-password" /></label><label>{tr("New password")}<input name="next" type="password" required minLength={8} autoComplete="new-password" /></label><label>{tr("Repeat new password")}<input name="repeat" type="password" required minLength={8} autoComplete="new-password" /></label><button className="admin-button admin-button-primary" disabled={busy}>{tr("Update password")}</button></form></section>;
}
