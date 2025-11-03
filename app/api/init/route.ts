import { NextResponse } from 'next/server';
import { initDB } from '@/lib/db';

export async function GET() {
  const result = await initDB();
  return NextResponse.json(result);
}

