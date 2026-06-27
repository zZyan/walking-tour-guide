const tours = [
  {
    title: "Old Town Highlights",
    duration: "90 min",
    distance: "2.5 km",
    stops: ["Central Square", "Old Cathedral", "Riverside Park", "Market Hall"]
  },
  {
    title: "Street Art Trail",
    duration: "60 min",
    distance: "1.8 km",
    stops: ["Mural Alley", "Underpass Gallery", "Cube Building", "Garden Corner"]
  },
  {
    title: "Food & Market Walk",
    duration: "120 min",
    distance: "3.2 km",
    stops: ["Morning Market", "Noodle Lane", "Tea House", "Dessert Street"]
  }
];

const container = document.getElementById("tours");

tours.forEach((tour) => {
  const card = document.createElement("section");
  card.className = "tour";
  card.innerHTML = `
    <h2>${tour.title}</h2>
    <div class="meta">${tour.duration} · ${tour.distance}</div>
    <ol class="stops">
      ${tour.stops.map((s) => `<li>${s}</li>`).join("")}
    </ol>
  `;
  container.appendChild(card);
});