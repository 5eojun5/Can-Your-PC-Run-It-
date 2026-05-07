import { NextResponse } from 'next/server';
import { CPUS } from '@/lib/hardware-data';

export async function GET() {
  return NextResponse.json(CPUS);
}
