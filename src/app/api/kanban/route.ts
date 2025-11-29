import { NextResponse } from 'next/server';

import { _board } from 'src/_mock/_kanban';

// ----------------------------------------------------------------------

export async function GET() {
  return NextResponse.json({ board: _board });
}
