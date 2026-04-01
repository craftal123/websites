import { NextRequest, NextResponse } from "next/server";
import { getServiceSupabaseClient } from "@/lib/supabase/server";

function isAuthorized(request: NextRequest) {
  const incomingPass = request.headers.get("x-admin-pass");
  return Boolean(process.env.ADMIN_PASS) && incomingPass === process.env.ADMIN_PASS;
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Wrong admin password." }, { status: 401 });
  }

  const supabase = getServiceSupabaseClient();
  const { data, error } = await supabase
    .from("team_profiles")
    .select("id, display_name, role, photo_url, updated_at")
    .order("updated_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ items: data ?? [] });
}

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Wrong admin password." }, { status: 401 });
  }

  const body = await request.json();
  const supabase = getServiceSupabaseClient();

  const { data, error } = await supabase
    .from("team_profiles")
    .insert({
      display_name: body.display_name,
      role: body.role,
      photo_url: body.photo_url
    })
    .select("id, display_name, role, photo_url, updated_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ item: data });
}
