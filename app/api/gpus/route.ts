import { NextResponse } from 'next/server';
import { GPUS } from '@/lib/hardware-data';

export async function GET() {
  return NextResponse.json(GPUS);
}
