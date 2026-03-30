const PLACE_ID = "ChIJYSERkYd1zhIRsaGMAXKnBAQ";

// Cache reviews for 24 hours to avoid hitting API limits
let cachedData: any = null;
let cacheTimestamp = 0;
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24h

export default async function handler(req: any, res: any) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Google Places API key not configured" });
  }

  // Return cached data if still valid
  const now = Date.now();
  if (cachedData && now - cacheTimestamp < CACHE_DURATION) {
    return res.status(200).json(cachedData);
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${PLACE_ID}?fields=rating,userRatingCount,reviews&languageCode=fr`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Google API error: ${response.status}`);
    }

    const data = await response.json();

    const result = {
      rating: data.rating || 4.9,
      totalReviews: data.userRatingCount || 114,
      reviews: (data.reviews || []).map((review: any, index: number) => ({
        id: index + 1,
        author: review.authorAttribution?.displayName || "Client",
        rating: review.rating || 5,
        text: review.text?.text || "",
        date: review.relativePublishTimeDescription || "",
        profilePhoto: review.authorAttribution?.photoUri || "",
        profileUrl: review.authorAttribution?.uri || "",
      })),
    };

    // Cache the result
    cachedData = result;
    cacheTimestamp = now;

    return res.status(200).json(result);
  } catch (error: any) {
    console.error("Google Places API error:", error);
    return res.status(500).json({ error: "Failed to fetch reviews" });
  }
}
