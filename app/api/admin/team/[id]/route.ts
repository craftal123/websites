import { NextRequest, NextResponse } from "next/server";
import { getServiceSupabaseClient } from "@/lib/supabase/server";

function isAuthorized(request: NextRequest) {
  const incomingPass = request.headers.get("x-admin-pass");
  return Boolean(process.env.ADMIN_PASS) && incomingPass === process.env.ADMIN_PASS;
}

function getIdFromRequest(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  return segments.at(-1);
}

export async function PUT(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Wrong admin password." }, { status: 401 });
  }

  const id = getIdFromRequest(request);
  if (!id || id === "undefined") {
    return NextResponse.json({ error: "Missing team profile id." }, { status: 400 });
  }

  const body = await request.json();
  const supabase = getServiceSupabaseClient();

  const { data, error } = await supabase
    .from("team_profiles")
    .update({
      display_name: body.display_name,
      role: body.role,
      photo_url: body.photo_url
    })
    .eq("id", id)
    .select("id, display_name, role, photo_url, updated_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ item: data });
}

export async function DELETE(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Wrong admin password." }, { status: 401 });
  }

  const id = getIdFromRequest(request);
  if (!id || id === "undefined") {
    return NextResponse.json({ error: "Missing team profile id." }, { status: 400 });
  }

  const supabase = getServiceSupabaseClient();
  const { error } = await supabase.from("team_profiles").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
