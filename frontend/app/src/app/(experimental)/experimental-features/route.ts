import { NextResponse } from 'next/server';

export function GET () {
  return NextResponse.json({ message: 'OK' }, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET',
    },
  });
}

export const dynamic = 'force-dynamic';
