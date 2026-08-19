/* =========================================================================
   Помічник: дивиться, які фото лежать у теці images\works\, і пише для
   кожного готовий блок для файлу data\works.js — щоб не набирати руками.

   Запуск (з теки сайту):   node _build\зібрати-блоки-з-фото.js

   Нічого не змінює й не псує: тільки читає теку з фото і створює поруч
   із собою текстовий файл  _build\готові-блоки.txt  з блоками, які
   лишається скопіювати у data\works.js між дужками WORKS = [ ... ].

   Назви робіт скрипт вгадати не може, тому підставляє назву файлу —
   її треба замінити на справжню. Роки, розміри й техніку теж вписуєте ви.
   Фото, які вже згадані в data\works.js, скрипт пропускає, тому його
   можна запускати щоразу, коли додали нову партію знімків.
   ========================================================================= */

const fs   = require("fs");
const path = require("path");

const ROOT   = path.join(__dirname, "..");
const PHOTOS = path.join(ROOT, "images", "works");
const OUT    = path.join(__dirname, "готові-блоки.txt");

const KNOWN = [".jpg", ".jpeg", ".png", ".webp"];

if (!fs.existsSync(PHOTOS)) {
  console.error("Немає теки images\\works — покладіть туди фото й запустіть ще раз.");
  process.exit(1);
}

/* Що вже вписано в works.js — щоб не пропонувати те саме вдруге */
const worksFile = path.join(ROOT, "data", "works.js");
const already = fs.existsSync(worksFile) ? fs.readFileSync(worksFile, "utf8") : "";

const files = fs.readdirSync(PHOTOS)
  .filter((f) => KNOWN.includes(path.extname(f).toLowerCase()))
  .sort();

const fresh = files.filter((f) => !already.includes("images/works/" + f));

if (!files.length) {
  console.log("У теці images\\works ще немає фото.");
  console.log("Покладіть туди знімки робіт (jpg, до 1600 пікселів) і запустіть ще раз.");
  process.exit(0);
}

if (!fresh.length) {
  console.log("Усі " + files.length + " фото вже вписані в data\\works.js — додавати нічого.");
  process.exit(0);
}

/* Назва файлу → чернетка назви роботи: дефіси на пробіли, перша літера велика */
function guessTitle(file) {
  const bare = path.basename(file, path.extname(file)).replace(/[-_]+/g, " ").trim();
  return bare.charAt(0).toUpperCase() + bare.slice(1);
}

const blocks = fresh.map((f) => (
  "  {\n" +
  '    image:  "images/works/' + f + '",\n' +
  '    title:  { uk: "' + guessTitle(f) + '", en: "" },\n' +
  '    year:   "",\n' +
  '    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },\n' +
  '    size:   "",\n' +
  '    series: "landscape",\n' +
  '    status: "",\n' +
  "    description: { uk: \"\", en: \"\" }\n" +
  "  },\n"
)).join("\n");

const header =
  "Готові блоки для data\\works.js — скопіюйте їх між дужками WORKS = [ ... ]\n" +
  "Нові роботи мають стояти НАГОРІ списку.\n\n" +
  "Що обов'язково замінити в кожному блоці:\n" +
  "  title  — справжня назва роботи (uk та en)\n" +
  "  year   — рік, напр. 2024 (без лапок) або лишити \"\"\n" +
  "  medium — техніка, якщо не олія\n" +
  "  size   — розмір у сантиметрах, напр. \"70 × 50 см\"\n" +
  "  series — landscape / cityscape / still-life / portrait / graphics\n" +
  "  status — available / sold / private / \"\"\n\n" +
  "──────────────────────────────────────────────────────────\n\n";

fs.writeFileSync(OUT, header + blocks, "utf8");

console.log("Нових фото: " + fresh.length + " з " + files.length + " у теці.");
fresh.forEach((f) => console.log("  + " + f));
console.log("\nБлоки записано у  _build\\готові-блоки.txt");
console.log("Відкрийте цей файл, скопіюйте блоки у data\\works.js і впишіть назви.");
