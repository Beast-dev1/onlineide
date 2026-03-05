import { NextRequest, NextResponse } from 'next/server';

export interface SaveFileBody {
  fileId: string;
  path?: string;
  content: string;
}

/**
 * Phase 1.5: Accept file save from the IDE.
 * Persists to in-memory for now; can be wired to services/api or disk later.
 */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as SaveFileBody;
    const { fileId, path, content } = body;
    if (typeof fileId !== 'string' || typeof content !== 'string') {
      return NextResponse.json(
        { error: 'fileId and content are required' },
        { status: 400 }
      );
    }
    // TODO: persist to disk or forward to services/api
    return NextResponse.json({ ok: true, fileId, path: path ?? fileId });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : 'Save failed' },
      { status: 500 }
    );
  }
}
