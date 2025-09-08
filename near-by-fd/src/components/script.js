const map = L.map("map").setView([20.5937, 78.9629], 5); 

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors"
}).addTo(map);

function haversine(lat1, lon1, lat2, lon2) {
  const toRad = deg => deg * Math.PI / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

navigator.geolocation.getCurrentPosition(
  async position => {
    const { latitude, longitude } = position.coords;
    map.setView([latitude, longitude], 10);

    L.marker([latitude, longitude]).addTo(map).bindPopup("You are here").openPopup();

    try {
      const response = await fetch(`http://localhost:5000/nearby?lat=${latitude}&lon=${longitude}`);
      const sites = await response.json();

      const list = document.getElementById("list");
      list.innerHTML = "";

      if (sites.length === 0) {
        list.innerHTML = "<p>No heritage sites found within 50km.</p>";
      } else {
        sites.forEach(site => {
          const item = document.createElement("div");
          item.className = "site";
          item.innerHTML = `
            <h3>${site.name}</h3>
            <img src="${site.image_url}" alt="${site.name}" />
            <p>${site.description}</p>
            <p><strong>Distance:</strong> ${site.distance.toFixed(2)} km</p>
          `;
          list.appendChild(item);

          L.marker([site.latitude, site.longitude])
            .addTo(map)
            .bindPopup(`<b>${site.name}</b><br>${site.distance.toFixed(1)} km away`);
        });
      }
    } catch (err) {
      console.error("Failed to fetch heritage sites:", err);
      alert("Could not fetch data from the server.");
    }
  },
  error => {
    alert("Geolocation permission denied.");
  }
  
);
// Get user's location and fetch nearby heritage sites
navigator.geolocation.getCurrentPosition(async position => {
  const { latitude, longitude } = position.coords;

  const response = await fetch(`http://localhost:5000/nearby?lat=${latitude}&lon=${longitude}`);
  const sites = await response.json();

  const map = L.map('map').setView([latitude, longitude], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
  L.marker([latitude, longitude]).addTo(map).bindPopup('You are here').openPopup();

  const siteList = document.getElementById('site-list');
  siteList.innerHTML = '';

  sites.forEach(site => {
    const { name, latitude, longitude, image_url, description, distance } = site;

    // Add marker
    const marker = L.marker([latitude, longitude]).addTo(map);
    marker.bindPopup(`<strong>${name}</strong><br>${description}<br><em>${distance.toFixed(2)} km away</em>`);

    // Add card
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${image_url}" alt="${name}" />
      <h3>${name}</h3>
      <p>${description}</p>
      <small>Distance: ${distance.toFixed(2)} km</small>
    `;
    siteList.appendChild(card);
  });
}, () => {
  alert('Location access denied. Cannot fetch nearby sites.');
});

