import { answerQuestion, configuration, isConfigured } from '../lib/assistant.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  return Response.json({ configured: isConfigured(configuration()) }, { headers: { 'cache-control': 'no-store' } });
}

export async function POST(request) {
  // Reject cross-origin browser requests to this server-side adapter.
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return Response.json({ error: '请从教程页面提问。' }, { status: 403 });
  try {
    const input = await request.json();
    const { status, body } = await answerQuestion(input);
    return Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
  } catch {
    return Response.json({ error: '问题为空或过长，请缩短后重试。' }, { status: 400 });
  }
}
