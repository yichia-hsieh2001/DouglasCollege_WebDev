// Example: record.html?id=thriller. Read the ID to show the same record after a refresh.
const parameters = new URLSearchParams(window.location.search);
const selectedId = parameters.get("id");
let record = null;
for (let i = 0; i < albums.length; i++) {
  if (albums[i].id === selectedId) {
    record = albums[i];
    break;
  }
}

function money(amount) {
  return "CAD $" + amount.toFixed(2);
}

// Both the details page and the form show the selected pressing.
function showRecord() {
  const cover = document.getElementById("cover");
  cover.src = record.cover;
  cover.alt = record.artist + " — " + record.title;
  document.getElementById("title").textContent = record.title;
  document.getElementById("artist-name").textContent =
    record.artist + " · " + record.edition;
  document.getElementById("price").textContent = money(record.price);
}
