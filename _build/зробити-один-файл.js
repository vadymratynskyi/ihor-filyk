/* =========================================================================
   Збирає весь сайт в ОДИН файл Ihor-Filyk.html — його можна
   надіслати у Viber, Telegram чи поштою, і він відкриється будь-де,
   без теки з картинками.

   Запуск (з теки сайту):   node _build\зробити-один-файл.js

   Робочі файли сайту скрипт не змінює — лише читає їх.
   ========================================================================= */

const fs   = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const OUT  = path.join(ROOT, "Ihor-Filyk.html");

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

const MIME = {
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".png": "image/png",  ".webp": "image/webp",
  ".gif": "image/gif",  ".svg": "image/svg+xml"
};

/* Фото → рядок data:... Якщо файлу немає, лишаємо шлях як був:
   сайт сам покаже заглушку замість зображення. */
function asDataUri(rel) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) {
    console.warn("  ! немає файлу, пропускаю: " + rel);
    return null;
  }
  const mime = MIME[path.extname(rel).toLowerCase()];
  if (!mime) {
    console.warn("  ! невідомий тип файлу, пропускаю: " + rel);
    return null;
  }
  return "data:" + mime + ";base64," + fs.readFileSync(file).toString("base64");
}

/* Усі шляхи images/... у тексті замінюємо на самі зображення */
function inlineImages(text) {
  const seen = new Map();
  return text.replace(/images\/[A-Za-z0-9._\/-]+\.(?:jpe?g|png|webp|gif|svg)/g, (rel) => {
    if (!seen.has(rel)) {
      const uri = asDataUri(rel);
      seen.set(rel, uri);
      if (uri) console.log("  + " + rel + "  (" + Math.round(uri.length / 1024) + " КБ у файлі)");
    }
    return seen.get(rel) || rel;
  });
}

console.log("Збираю сайт в один файл…\n");

const css = read("assets/css/style.css");
const js  = [read("data/content.js"), read("data/works.js"), read("assets/js/app.js")].join("\n;\n");

let html = read("index.html");

// CSS замість посилання на файл
/* Заміна робиться ФУНКЦІЄЮ, а не рядком. Це принципово: якби другим
   аргументом стояв рядок, JavaScript вважав би поєднання «$» з наступним
   символом службовим — і, зокрема, з'їдав би подвоєні долари в коді
   ($$ перетворював би на $). У app.js такі є, тому зібраний файл виходив
   зламаний: галерея порожня, мова не перемикається. Функція віддає текст
   як є. */

const styleTag = "\n<style>\n" + css + "\n</style>";
html = html.replace(
  /\s*<link rel="stylesheet" href="assets\/css\/style\.css">/,
  () => styleTag
);

// Три скрипти замість трьох посилань
const scriptTag =
  "\n<script>\n" + inlineImages(js).replace(/<\/script>/gi, "<\\/script>") + "\n</script>";
html = html.replace(
  /\s*<script src="data\/content\.js"><\/script>\s*<script src="data\/works\.js"><\/script>\s*<script src="assets\/js\/app\.js"><\/script>/,
  () => scriptTag
);

// Фото, вписані прямо в розмітку (якщо колись з'являться)
html = inlineImages(html);

// Перевірка: чи не лишилося посилань на зовнішні файли теки
const leftovers = html.match(/(?:src|href)="(?!https?:|data:|mailto:|tel:|#)([^"]+)"/g);
if (leftovers) {
  console.warn("\n! У файлі лишилися посилання на теку — вони не працюватимуть окремо:");
  leftovers.forEach((m) => console.warn("  " + m));
}

fs.writeFileSync(OUT, html, "utf8");

const kb = Math.round(fs.statSync(OUT).size / 1024);
console.log("\nГотово: " + path.basename(OUT) + "  —  " + kb + " КБ");
console.log("Цей файл можна надсилати як є. Шрифти підтягуються з інтернету;");
console.log("без нього сайт відкриється системними — виглядатиме простіше, але читатись буде.");
