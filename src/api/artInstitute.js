// Documentation lists max results queryable as 10,000, but it appears to actually only be
// 1,000 in practice, so the max query allowed is page 50 (20 results per page * 50 pages = 1000)
const MAX_RANDOM_PAGE = 50;

function generateRandomPage() {
  return Math.floor(Math.random() * MAX_RANDOM_PAGE) + 1;
}

export async function fetchArtData() {
  const response = await fetch(
    `https://api.artic.edu/api/v1/artworks/search?query[term][is_public_domain]=true&limit=20&fields=id,title,artist_display,date_display,image_id,thumbnail&page=${generateRandomPage()}`,
  );

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  const data = await response.json();
  return normalizeArtData(data);
}

function normalizeArtData(artData) {
  if (
    artData === null ||
    typeof artData !== "object" ||
    !Array.isArray(artData.data) ||
    artData.config === null ||
    typeof artData.config !== "object" ||
    typeof artData.config.iiif_url !== "string" ||
    artData.config.iiif_url.trim() === ""
  ) {
    throw new Error("Invalid data returned from API");
  }

  const foundIds = new Set();

  const uniqueValidArtData = artData.data.filter((artwork) => {
    if (foundIds.has(artwork.id) || !artwork.id || !artwork.image_id) {
      return false;
    }
    foundIds.add(artwork.id);
    return true;
  });

  if (uniqueValidArtData.length < 12) {
    throw new Error("Fewer than 12 usable artworks were returned");
  }

  return uniqueValidArtData.slice(0, 12).map((cur) => {
    return {
      id: cur.id,
      title: cur.title ?? "Untitled",
      artist: cur.artist_display ?? "Artist unknown",
      date: cur.date_display ?? "Date unknown",
      imageUrl: `${artData.config.iiif_url}/${cur.image_id}/full/400,/0/default.jpg`,
      altText: cur.thumbnail
        ? (cur.thumbnail.alt_text ?? cur.title ?? "Artwork image")
        : (cur.title ?? "Artwork image"),
    };
  });
}
