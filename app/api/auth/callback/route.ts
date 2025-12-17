import { NextRequest, NextResponse } from 'next/server'

export async function GET(_req: NextRequest) {
  // Minimal handler to satisfy Next.js module requirement.
  // Replace with your Supabase auth callback logic if needed.
  return NextResponse.json({ ok: true })
}
