import type { GoogleBusinessData } from "@/types";
import { FALLBACK_RATING, FALLBACK_REVIEW_COUNT } from "@/constants";

const SERPAPI_URL = "https://serpapi.com/search.json";
const REVALIDATE_SECONDS = 60 * 60 * 24; // once a day — rating/review count change slowly

type SerpApiReview = {
  review_id: string;
  rating: number;
  snippet?: string;
  date?: string;
  user?: {
    name?: string;
    thumbnail?: string;
  };
};

type SerpApiReviewsResponse = {
  error?: string;
  place_info?: {
    rating: number;
    reviews: number;
  };
  reviews?: SerpApiReview[];
};

// A reviewer pasted an AI assistant's reply without deleting its opening line
// ("Here's a polished review you can use:"). Shown under "Verified Google
// Review" it reads as fake, so a review that opens like that stays off the
// site. It is left as-is on Google; only the rating and count still use it.
const AI_PREAMBLE =
  /^\s*(?:sure[!.,]?\s*)?here(?:(?:'|’)?s| is) (?:a|an|the|your)\b[^:\n]{0,60}\breview\b[^:\n]{0,40}:/i;

/**
 * Fetches live rating + reviews for the business from SerpApi's Google Maps
 * Reviews API. Returns null (never throws) when credentials are missing or
 * the request fails, so callers can fall back to static content.
 */
export async function getGoogleBusinessData(): Promise<GoogleBusinessData | null> {
  const apiKey = process.env.SERPAPI_API_KEY;
  const placeId = process.env.SERPAPI_PLACE_ID;

  if (!apiKey || !placeId) return null;

  const url = `${SERPAPI_URL}?engine=google_maps_reviews&place_id=${encodeURIComponent(placeId)}&hl=en&api_key=${apiKey}`;

  try {
    const res = await fetch(url, {
      next: { revalidate: REVALIDATE_SECONDS },
      // SerpApi's google_maps_reviews engine is a live scrape and can take many
      // seconds. With no signal, undici gives up only after 300s — and the root
      // layout's generateMetadata awaits this call, so one slow response holds a
      // whole page render open for that long. The build gets a longer budget so
      // a slow call there doesn't quietly bake the fallback numbers into every
      // page. A timeout throws, which the existing catch already turns into a
      // null return and the static fallback.
      signal: AbortSignal.timeout(
        process.env.NEXT_PHASE === "phase-production-build" ? 15_000 : 2_500,
      ),
    });
    if (!res.ok) return null;

    const data = (await res.json()) as SerpApiReviewsResponse;
    if (data.error || !data.place_info) return null;

    const reviews = (data.reviews ?? [])
      .filter((r) => !!r.snippet?.trim() && !AI_PREAMBLE.test(r.snippet))
      .map((r) => ({
        id: r.review_id,
        author: r.user?.name ?? "Google User",
        authorPhoto: r.user?.thumbnail,
        rating: r.rating,
        text: r.snippet!.trim(),
        relativeDate: r.date ?? "",
      }));

    return {
      rating: data.place_info.rating,
      reviewCount: data.place_info.reviews,
      reviews,
    };
  } catch {
    return null;
  }
}

/**
 * Live rating + review count, falling back to the static constants when
 * SerpApi isn't configured or the request fails. Use this (instead of
 * FALLBACK_RATING/FALLBACK_REVIEW_COUNT directly) anywhere the numbers are
 * displayed or embedded in schema, so they stay in sync automatically.
 */
export async function getRatingSummary(): Promise<{ rating: number; reviewCount: number }> {
  const data = await getGoogleBusinessData();
  return {
    rating: data?.rating ?? FALLBACK_RATING,
    reviewCount: data?.reviewCount ?? FALLBACK_REVIEW_COUNT,
  };
}
