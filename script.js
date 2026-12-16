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

async function loadNews() {
  const response = await fetch(
    "https://microcms-proxy.25aw0122.workers.dev/api/news"
  );

  const data = await response.json();

  const newsList = document.querySelector("#news-list");

  data.contents.forEach((news) => {
    const article = document.createElement("article");

    const title = document.createElement("h3");
    title.textContent = news.title;

    const thumbnail = document.createElement("img");
    thumbnail.src = news.thumbnail.url;
    thumbnail.alt = news.title;

    const body = document.createElement("div");
    body.innerHTML = news.body;

    article.appendChild(thumbnail);
    article.appendChild(title);
    article.appendChild(body);

    newsList.appendChild(article);
  });
}

loadNews();

loadGallery();