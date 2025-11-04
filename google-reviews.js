// === Configuration ===
const placeId = "ChIJxdQjnRWvlEcRRpXxQEALOOI"; // Place ID de ton entreprise
const apiKey = "AIzaSyACf1Lc2wkc5tFZGexya-uCLfDVxS5mApE"; // Clé API Google Places

// === Fonction principale ===
export async function loadGoogleReviews() {
  const container = document.getElementById("google-reviews");
  if (!container) return console.error("❌ Élément #google-reviews introuvable.");

  const proxyUrl = "https://corsproxy.io/?";
  const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,rating,reviews,user_ratings_total&key=${apiKey}`;

  try {
    const response = await fetch(proxyUrl + url);
    const data = await response.json();

    if (data.result && data.result.reviews) {
      const r = data.result;
      container.innerHTML = `
        <h2 style="text-align:center;">⭐ Avis Google pour ${r.name}</h2>
        <p style="text-align:center;font-size:18px;">
          Note moyenne : <strong>${r.rating} / 5</strong> (${r.user_ratings_total} avis)
        </p>
        ${r.reviews.slice(0, 5).map(rv => `
          <div style="border:1px solid #ddd;border-radius:12px;padding:15px;margin:10px 0;background:#fafafa;box-shadow:0 2px 4px rgba(0,0,0,0.1);">
            <div style="display:flex;align-items:center;margin-bottom:5px;">
              <strong style="flex:1;">${rv.author_name}</strong>
              <span style="color:#FFD700;">${'★'.repeat(rv.rating)}${'☆'.repeat(5 - rv.rating)}</span>
            </div>
            <p style="font-size:14px;color:#555;">${rv.text}</p>
            <small style="color:#888;">${rv.relative_time_description}</small>
          </div>
        `).join('')}
      `;
    } else {
      container.innerHTML = "<p>Aucun avis disponible pour le moment.</p>";
    }
  } catch (error) {
    container.innerHTML = "<p>Erreur lors du chargement des avis.</p>";
    console.error("Erreur API Google :", error);
  }
}

