

const title = document.getElementById("posterTitle");
const subtitle = document.getElementById("posterSubtitle");
const poster = document.getElementById("poster");

const previewTitle = document.getElementById("previewTitle");
const previewSubtitle = document.getElementById("previewSubtitle");

// Title
title.addEventListener("input", function() {
  previewTitle.textContent = this.value || "Your Title";
});

// Subtitle
subtitle.addEventListener("input", function() {
  previewSubtitle.textContent = this.value || "Your Subtitle";
});

// Background colour
document.getElementById("bgColor").addEventListener("input", function() {
  poster.style.background = this.value;
});

// Text colour
document.getElementById("textColor").addEventListener("input", function() {
  previewTitle.style.color = this.value;
  previewSubtitle.style.color = this.value;
});

// Alignment
document.getElementById("textAlign").addEventListener("change", function() {
  previewTitle.style.textAlign = this.value;
  previewSubtitle.style.textAlign = this.value;
});

// Font size
document.getElementById("titleSize").addEventListener("input", function() {
  previewTitle.style.fontSize = this.value + "px";
});

document.getElementById("subtitleSize").addEventListener("input", function() {
  previewSubtitle.style.fontSize = this.value + "px";
});

// Font style
document.getElementById("fontStyle").addEventListener("change", function() {
  previewTitle.style.fontFamily = this.value;
  previewSubtitle.style.fontFamily = this.value;
});

// Bold
document.getElementById("boldText").addEventListener("change", function() {
  const weight = this.checked ? "bold" : "normal";
  previewTitle.style.fontWeight = weight;
  previewSubtitle.style.fontWeight = weight;
});

// Italic
document.getElementById("italicText").addEventListener("change", function() {
  const style = this.checked ? "italic" : "normal";
  previewTitle.style.fontStyle = style;
  previewSubtitle.style.fontStyle = style;
});

// Photo upload
document.getElementById("photoUpload").addEventListener("change", function(event) {
  const file = event.target.files[0];

  if (file) {
    const image = document.getElementById("posterImage");
    image.src = URL.createObjectURL(file);
    image.hidden = false;
  }
});

// Download
function downloadPoster() {
  html2canvas(poster).then(function(canvas) {
    const link = document.createElement("a");
    link.download = "My-Poster.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }).catch(function() {
    alert("Download failed. Please try again.");
  });
}

function addSticker(sticker) {
  const poster = document.getElementById("poster");

  const newSticker = document.createElement("span");
  newSticker.textContent = sticker;

  newSticker.style.fontSize = "35px";
  newSticker.style.margin = "8px";
  newSticker.style.display = "inline-block";

  poster.appendChild(newSticker);
}
function applyTemplate(type) {
  const poster = document.getElementById("poster");

  if (type === "birthday") {
    poster.style.background = "#ffe0ec";
    poster.style.color = "#d63384";
  }

  else if (type === "business") {
    poster.style.background = "#dbeafe";
    poster.style.color = "#1e40af";
  }

  else if (type === "sale") {
    poster.style.background = "#ffdddd";
    poster.style.color = "#dc2626";
  }

  else if (type === "festival") {
    poster.style.background = "#fff0c2";
    poster.style.color = "#9a3412";
  }
}
function changeFont() {
  const font = document.getElementById("fontStyle").value;
  const poster = document.getElementById("poster");

  poster.style.fontFamily = font;
}
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(() => console.log("App Ready!"))
      .catch(error => console.log(error));
  });
}
