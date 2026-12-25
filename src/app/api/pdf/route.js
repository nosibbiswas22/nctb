import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { findBookById } from '@/repositories/books';

const STORAGE = 'https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/';

const pdfResponse = (body) =>
  new Response(body, { headers: { 'Content-Type': 'application/pdf', 'Cache-Control': 'public, max-age=86400' } });

// Returns a PDF response, or null (and logs why) so the next source can be tried
async function tryFetch(url, label, depth = 0) {
  try {
    const res = await fetch(url, { cache: 'no-store' });
    const type = res.headers.get('content-type') || '';
    if (res.ok && !type.includes('text/html')) return pdfResponse(res.body);

    const text = await res.text();
    // Large files: Drive first shows a "can't scan for viruses" page with a form
    const action = text.match(/<form[^>]+id="download-form"[^>]+action="([^"]+)"/)?.[1];
    // Only follow the form if it points back to Google
    if (action && depth === 0 && /^https:\/\/[\w.-]+\.(google|googleusercontent)\.com\//.test(action)) {
      const next = new URL(action);
      for (const [, name, value] of text.matchAll(/<input type="hidden" name="([^"]+)" value="([^"]*)"/g)) {
        next.searchParams.set(name, value);
      }
      return tryFetch(next, label, 1);
    }
    console.warn(`[pdf] ${label}: ${res.status} ${type} ${text.match(/<title>(.*?)<\/title>/)?.[1] || ''}`);
  } catch (error) {
    console.warn(`[pdf] ${label}: ${error.message}`);
  }
  return null;
}

export async function GET(request) {
  const q = new URL(request.url).searchParams;
  const id = q.get('id');
  const src = q.get('src');

  if (src?.startsWith(STORAGE) && new URL(src).href.startsWith(STORAGE)) {
    return (await tryFetch(src, 'storage')) || new Response('PDF unavailable', { status: 502 });
  }
  if (!(await findBookById(id))) return new Response('Not allowed', { status: 400 });

  // 1. A copy saved in the project
  try {
    return pdfResponse(await readFile(path.join(process.cwd(), 'public/docs/books', `${id}.pdf`)));
  } catch {}

  // 2. Drive API (if you have a key), 3. public Drive download
  const key = process.env.GOOGLE_DRIVE_API_KEY;
  const result =
    (key && (await tryFetch(`https://www.googleapis.com/drive/v3/files/${id}?alt=media&key=${key}`, 'drive api'))) ||
    (await tryFetch(`https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`, 'drive download'));

  return result || new Response('PDF unavailable', { status: 502 });
}