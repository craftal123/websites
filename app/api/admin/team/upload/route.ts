import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getServiceSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const password = formData.get("password");
  const file = formData.get("file");

  if (!process.env.ADMIN_PASS || password !== process.env.ADMIN_PASS) {
    return NextResponse.json({ error: "Wrong admin password." }, { status: 401 });
  }

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing image file." }, { status: 400 });
  }

  const bucket = process.env.SUPABASE_STORAGE_BUCKET || "team-photos";
  const extension = file.name.split(".").pop() || "jpg";
  const path = `profiles/${randomUUID()}.${extension}`;
  const supabase = getServiceSupabaseClient();

  const arrayBuffer = await file.arrayBuffer();
  const { error } = await supabase.storage
    .from(bucket)
    .upload(path, arrayBuffer, { contentType: file.type, upsert: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return NextResponse.json({ url: data.publicUrl });
}
