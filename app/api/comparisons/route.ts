import { NextResponse } from "next/server";
import { getSupabase } from "../../lib/supabase";

export async function GET() {
  const supabase = getSupabase();

  if (!supabase) {
    return NextResponse.json(
      { error: "Storage not configured" },
      { status: 503 },
    );
  }

  const { data, error } = await supabase
    .from("comparisons")
    .select("id, topic, created_at")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    console.error("Supabase fetch error:", error.message);
    return NextResponse.json(
      { error: "Failed to load comparisons" },
      { status: 500 },
    );
  }

  return NextResponse.json(data ?? []);
}
