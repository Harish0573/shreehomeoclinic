import { google } from '../src/data/reviews.js';

// Same-origin, read-only endpoint. Never send the API key to the browser.
export async function getReviews(key, fetcher = fetch) {
  if (!key) return { status: 503, body: { error: 'Reviews are not configured.' } };
  try {
    const upstream = await fetcher(`https://places.googleapis.com/v1/places/${encodeURIComponent(google.placeId)}`, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'reviews,attributions' },
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });
    if (!upstream.ok) return { status: 502, body: { error: 'Reviews are temporarily unavailable.' } };
    const place = await upstream.json();
    const reviews = (Array.isArray(place.reviews) ? place.reviews : []).map((r, i) => ({
      id: r.name || `review-${i}`,
      name: r.authorAttribution?.displayName || 'Name unavailable',
      authorUrl: r.authorAttribution?.uri || '',
      photoUrl: r.authorAttribution?.photoUri || '',
      rating: r.rating,
      text: r.originalText?.text || r.text?.text || '',
      url: r.googleMapsUri || '',
    })).filter(r => Number.isInteger(r.rating) && r.rating >= 1 && r.rating <= 5);
    return { status: 200, body: { reviews, attributions: place.attributions || [] } };
  } catch {
    return { status: 502, body: { error: 'Reviews are temporarily unavailable.' } };
  }
}

export async function serveReviews(req, res, key) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET');
    return res.end(JSON.stringify({error:'Method not allowed'}));
  }
  const { status, body } = await getReviews(key);
  res.statusCode = status;
  res.end(JSON.stringify(body));
}
export default function handler(req, res) {
  return serveReviews(req, res, process.env.GOOGLE_PLACES_API_KEY);
}
