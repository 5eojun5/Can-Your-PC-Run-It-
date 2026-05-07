import { NextResponse } from 'next/server';
import { GAMES } from '@/lib/hardware-data';

export async function GET() {
  return NextResponse.json(GAMES);
}
