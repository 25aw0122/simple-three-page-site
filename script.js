async function loadGallery() {
  const response = await fetch(
    "https://microcms-proxy.25aw0122.workers.dev/api/gallery"
  );

  const data = await response.json();

  const gallery = document.querySelector("#gallery");

  data.images.forEach((image) => {
    const img = document.createElement("img");

    img.src = image.url;
    img.alt = "日々喫茶のギャラリー画像";

    gallery.appendChild(img);
  });
}

async function loadNews() {
  const response = await fetch(
    "https://microcms-proxy.25aw0122.workers.dev/api/news"
  );

  const data = await response.json();

  console.log(data);
}

loadGallery();