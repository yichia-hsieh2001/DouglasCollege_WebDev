if (record === null) {
  document.getElementById("missing").hidden = false;
} else {
  document.getElementById("detail").hidden = false;
  showRecord();
  document.title = record.title + " | Side A Records";
  document.getElementById("year").textContent = record.year;
  document.getElementById("style").textContent = record.genre;
  document.getElementById("description").textContent = record.description;
  document.getElementById("source").href = record.source;
  document.getElementById("track").textContent =
    record.track + " · Apple Music preview";
  document.getElementById("sample").src = record.preview;
  document.getElementById("apple").href = record.apple;
  document.getElementById("listen").href = record.listen;
  document.getElementById("order").href =
    "request.html?mode=order&id=" + record.id;
  document.getElementById("ask").href =
    "request.html?mode=inquiry&id=" + record.id;
}
