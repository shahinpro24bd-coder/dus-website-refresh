import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import type { ContentKind, ContentMap } from "@/lib/content";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
      headers.set("apikey", key);
      return fetch(input, { ...init, headers });
    } },
  });
}

export const getPublicSiteContent = createServerFn({ method: "GET" }).handler(async (): Promise<ContentMap> => {
  const { data, error } = await publicClient().from("site_content").select("key, value_en, value_bn, kind").limit(5000);
  if (error) throw new Error("Could not load website content");
  return Object.fromEntries((data ?? []).map((row) => [row.key, { en: row.value_en, bn: row.value_bn, kind: row.kind as ContentKind }]));
});

export const getAdminSetupAvailable = createServerFn({ method: "GET" }).handler(async (): Promise<boolean> => {
  const { data, error } = await publicClient().rpc("admin_setup_available");
  if (error) throw new Error("Could not check administrator setup");
  return Boolean(data);
});

async function assertAdmin(supabase: {
  rpc: (fn: "has_role", args: { _user_id: string; _role: "admin" }) => PromiseLike<{ data: boolean | null; error: unknown }>;
}, userId: string) {
  const { data, error } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error || !data) throw new Error("Administrator access required");
}

const contentInput = z.object({
  key: z.string().min(1).max(2500),
  valueEn: z.string().max(50000),
  valueBn: z.string().max(50000),
  kind: z.enum(["text", "image", "link"]),
});

export const saveSiteContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => contentInput.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("site_content").upsert({
      key: data.key,
      value_en: data.valueEn,
      value_bn: data.valueBn,
      kind: data.kind,
      updated_by: context.userId,
      updated_at: new Date().toISOString(),
    });
    if (error) throw new Error("Could not save this change");
    return { ok: true };
  });

export const resetSiteContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ key: z.string().min(1).max(2500) }).parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("site_content").delete().eq("key", data.key);
    if (error) throw new Error("Could not restore the original content");
    return { ok: true };
  });

export const claimFirstAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc("claim_first_admin");
    if (error || !data) throw new Error("This account cannot claim the first administrator role");
    return { ok: true };
  });

export const getAdminMessages = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { data, error } = await context.supabase.from("quote_requests").select("*").order("created_at", { ascending: false }).limit(500);
    if (error) throw new Error("Could not load visitor messages");
    return data;
  });

export const updateAdminMessage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({
    id: z.string().uuid(),
    status: z.enum(["new", "in_progress", "closed"]),
    adminNote: z.string().max(5000),
  }).parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("quote_requests").update({ status: data.status, admin_note: data.adminNote }).eq("id", data.id);
    if (error) throw new Error("Could not update this message");
    return { ok: true };
  });
