const artistInput = document.getElementById("artist");
const decadeMenu = document.getElementById("decade");
const genreMenu = document.getElementById("genre");

const shelf = document.getElementById("shelf");

function makeRecordCard(album) {
  const card = document.createElement("a");
  card.className = "card";
  card.id = album.id;
  card.href = "record.html?id=" + album.id;
  card.innerHTML = `
    <img src="${album.cover}" alt="">
    <p class="meta">${album.artist} · ${album.year}</p>
    <p class="album-title">${album.title}</p>
    <p>${album.edition}</p>
    <p>CAD $${album.price.toFixed(2)}</p>`;
  return card;
}

function filterRecords() {
  const search = artistInput.value.trim().toLowerCase();
  shelf.innerHTML = "";
  let count = 0;

  for (let i = 0; i < albums.length; i++) {
    const album = albums[i];
    const decade = Math.floor(album.year / 10) * 10 + "s";
    const artistMatches = album.artist.toLowerCase().includes(search);
    const decadeMatches =
      decadeMenu.value === "" || decadeMenu.value === decade;
    const genreMatches =
      genreMenu.value === "" || genreMenu.value === album.genre;

    if (artistMatches && decadeMatches && genreMatches) {
      shelf.appendChild(makeRecordCard(album));
      count++;
    }
  }

  document.getElementById("count").textContent = "Records found: " + count;
  document.getElementById("empty").hidden = count > 0;
}

function clearFilters() {
  artistInput.value = "";
  decadeMenu.value = "";
  genreMenu.value = "";
  filterRecords();
  artistInput.focus();
}

artistInput.addEventListener("input", filterRecords);
decadeMenu.addEventListener("change", filterRecords);
genreMenu.addEventListener("change", filterRecords);
document.getElementById("clear").addEventListener("click", clearFilters);
filterRecords();
