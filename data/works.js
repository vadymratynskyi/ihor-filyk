/* ============================================================
   РОБОТИ
   ------------------------------------------------------------
   ЩОБ ДОДАТИ НОВУ РОБОТУ:
   1. Покладіть фото у теку  images/works/
   2. Скопіюйте один блок { ... } нижче разом з комою
   3. Впишіть свої дані — і все, сайт її покаже.

   Є помічник, який зробить крок 2 за вас: покладіть усі фото в теку і
   запустіть з теки сайту
        node _build\зібрати-блоки-з-фото.js

   Нові роботи додавайте НАГОРУ списку — вони з'являться першими.

   Поле "series" має збігатися з одним із ключів у SERIES (нижче).
   Поле "status" — одне з: "available", "reserved", "sold", "private"
   або "" (нічого не показувати).
   Поле "image" — шлях до фото. Якщо залишити "" — покажеться заглушка.

   ------------------------------------------------------------
   ⚠  ЗВІДКИ ЦІ РОБОТИ І ЩО В НИХ ТРЕБА ПЕРЕВІРИТИ

   Усі 45 фото зняті 19.08.2026 з відкритої (не захованої за логіном)
   частини сторінки художника у Facebook — «Ihor Filyk. Watercolor art.»,
   з альбомів «Завантаження з мобільного», «Світлини», «Аквапленер»,
   «Пленери)» і «Китай, олія». Розмір — до 1400 пікселів по довшій
   стороні. Для сайту цього досить, але авторські фото будуть кращі:
   на них не буде відблиску скла й перекосу кадру.

   ✔ НАЗВИ. Тринадцять робіт мають АВТОРСЬКУ назву — художник сам
     підписав їх під фото у Facebook («Вулицями Рівного», «Рибалка»,
     «Холодна вода», «Акварельна Бона. Кременець» тощо). Решта 32 назв
     НАШІ, РОБОЧІ: під тими фото підпису не було взагалі, і ми назвали
     роботи описово, за тим, що на них видно. У кожному такому блоці
     в описі стоїть слово «Назва робоча». ПЕРЕД ПУБЛІКАЦІЄЮ дайте
     художникові переглянути і замініть на авторські.

   ✔ РОЗМІР. «30 × 40 см» стоїть лише там, де художник написав його сам
     під фото. Це його звичайний формат, тож найпевніше він і в решти
     робіт — але ми не вгадуємо, і поле лишилося порожнім.

   ✔ РІК. Facebook показує дату публікації, а не дату написання. Рік
     проставлено тільки там, де це майже напевно одне й те саме:
     • 2026 — свіжа серія, викладена протягом 2026 року; на аркуші
       «Міський мотив» видно авторський підпис «Filyk'26»;
     • 2018 — альбоми «Аквапленер» і «Пленери)», викладені відразу
       після пленерів (на фото з тих самих пленерів стоїть дата
       камери 2018-11-04 і 2018-11-11).
     У решти робіт рік порожній, а дату публікації названо в описі.
     Художник поправить це за хвилину.

   ✔ СТАТУС. «Приватна колекція» і «Зарезервована» стоять лише там, де
     він написав це сам («Їде в приватну колекцію», «зарезервована»).
     У решти статусу немає — ми не знаємо, що продано.

   ⚠ АЛЬБОМ «КИТАЙ, ОЛІЯ» — сім робіт унизу списку. Це олія, а не
     акварель, і стоїть вона окремою серією. Альбом лежить на його
     власній сторінці й підписаний українською, тож авторство майже
     певне, але ПРЯМО він цього ніде не пише. Обов'язково перепитати:
     якщо роботи не його — просто зітріть сім останніх блоків.

   Крім робіт, у теці лежать два фото з тієї ж сторінки:
   • ihor-filyk-na-pleneri.jpg — художник сидить із пензлем перед
     аркушем. Це фото стоїть у розділі «Про автора».
   • etiudnyk-na-pleneri.jpg — він же біля мольберта, поруч готова
     акварель. У галереї його немає; знадобиться, якщо колись
     робитимемо окремий розділ про пленери.
   Профільне фото зі сторінки не брали — воно замале (301 × 302).
   ============================================================ */

window.WORKS = [

  {
    image:  "images/works/vulytsiamy-rivnoho.jpg",
    title:  { uk: "Вулицями Рівного", en: "Through the Streets of Rivne" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "30 × 40 см",
    series: "cityscape",
    status: "",
    description: {
      uk: "Мокрий асфальт і ряд старих фасадів, що йдуть удалину. У коментарях читачі впізнали Дубенську вулицю — автор місця не називав.",
      en: "Wet asphalt and a row of old façades receding into the distance. Readers in the comments recognised Dubenska Street; the artist did not name the place."
    }
  },

  {
    image:  "images/works/akvarelna-bona-kremenets.jpg",
    title:  { uk: "Акварельна Бона. Кременець", en: "Watercolour Bona. Kremenets" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "30 × 40 см",
    series: "cityscape",
    status: "",
    description: {
      uk: "Гора Бона з руїнами замку підіймається просто над дахами рідного міста художника.",
      en: "Bona Hill with the ruins of its castle rises straight above the roofs of the artist's home town."
    }
  },

  {
    image:  "images/works/kostel-u-rivnomu.jpg",
    title:  { uk: "Костел у Рівному", en: "The Church in Rivne" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "30 × 40 см",
    series: "cityscape",
    status: "",
    description: {
      uk: "Світла вежа костелу за деревами, порожня вулиця й довгі тіні впоперек проїзду.",
      en: "The pale church tower behind the trees, an empty street and long shadows across the roadway."
    }
  },

  {
    image:  "images/works/zatyshna-vulychka-rivne.jpg",
    title:  { uk: "Затишна вуличка. Рівне", en: "A Quiet Little Street. Rivne" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "30 × 40 см",
    series: "cityscape",
    status: "reserved",
    description: {
      uk: "Вуличка, що завертає за ріг, кольорові будиночки й густа зелень над дорогою.",
      en: "A lane turning the corner, small coloured houses and thick greenery over the road."
    }
  },

  {
    image:  "images/works/u-lvovi.jpg",
    title:  { uk: "У Львові", en: "In Lviv" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "30 × 40 см",
    series: "cityscape",
    status: "",
    description: {
      uk: "Перехрестя з костелом і кам'яницею, жовтий автобус на світлофорі. Аркуш вертикальний.",
      en: "A crossroads with a church and a tenement house, a yellow bus at the lights. A vertical sheet."
    }
  },

  {
    image:  "images/works/budynok-korabel-chernivtsi.jpg",
    title:  { uk: "Будинок-корабель у Чернівецькому морі", en: "The Ship House in the Chernivtsi Sea" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "30 × 40 см",
    series: "cityscape",
    status: "",
    description: {
      uk: "Знаменитий гострий ріг чернівецької кам'яниці, що врізається у вулицю, наче ніс корабля.",
      en: "The famous sharp corner of a Chernivtsi building, cutting into the street like the prow of a ship."
    }
  },

  {
    image:  "images/works/miskyi-motyv.jpg",
    title:  { uk: "Міський мотив", en: "A Town Motif" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "cityscape",
    status: "",
    description: {
      uk: "Назва робоча — під фото підпису не було. Класицистичний будинок із банями, голі липи, дроти й самотнє авто на бруківці. У правому куті добре видно авторський підпис «Filyk'26».",
      en: "A working title — the photograph carried no caption. A classical building with domes, bare lime trees, wires and a single car on the cobbles. The signature “Filyk '26” is clearly visible in the corner."
    }
  },

  {
    image:  "images/works/rybalka.jpg",
    title:  { uk: "Рибалка", en: "The Fisherman" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "30 × 40 см",
    series: "landscape",
    status: "",
    description: {
      uk: "Тихе плесо, руда осіння смуга берега і крихітна постать із вудкою.",
      en: "Still water, a rust-coloured autumn bank and a tiny figure with a rod."
    }
  },

  {
    image:  "images/works/vulychka-u-rivnomu.jpg",
    title:  { uk: "Вуличка у Рівному", en: "A Lane in Rivne" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "30 × 40 см",
    series: "cityscape",
    status: "private",
    description: {
      uk: "Дерева над проїздом і низка старих будинків. Художник написав під фото: «зарезервована, в приватній колекції».",
      en: "Trees above the roadway and a row of old houses. The artist noted under the photograph: reserved, in a private collection."
    }
  },

  {
    image:  "images/works/kremenets-z-horoiu-bona.jpg",
    title:  { uk: "Кременець із горою Бона", en: "Kremenets with Bona Hill" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "cityscape",
    status: "",
    description: {
      uk: "Назва робоча. Барокові бані внизу, за ними — залісений схил і замкова гора. Опубліковано 29 квітня.",
      en: "A working title. Baroque domes below, a wooded slope and the castle hill behind them. Posted on 29 April."
    }
  },

  {
    image:  "images/works/vesniani-blyzniuky.jpg",
    title:  { uk: "Весняні Близнюки", en: "The Twins in Spring" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "30 × 40 см",
    series: "landscape",
    status: "",
    description: {
      uk: "Старий будинок на схилі серед дерев, що щойно розпустилися. Що саме він називає Близнюками — варто перепитати.",
      en: "An old house on a slope among trees just coming into leaf. What exactly he calls “the Twins” is worth asking."
    }
  },

  {
    image:  "images/works/kremenetskyi-arkhitekturnyi-motyv.jpg",
    title:  { uk: "Кременецький архітектурний мотив", en: "A Kremenets Architectural Motif" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "30 × 40 см",
    series: "cityscape",
    status: "private",
    description: {
      uk: "Рожеві й вохристі фасади, балкони, кінна підвода. Під фото автор написав: «Їде в приватну колекцію».",
      en: "Pink and ochre façades, balconies, a horse and cart. The artist wrote under the photograph that the work was going into a private collection."
    }
  },

  {
    image:  "images/works/staryi-kremenets.jpg",
    title:  { uk: "Старий Кременець", en: "Old Kremenets" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "30 × 40 см",
    series: "cityscape",
    status: "",
    description: {
      uk: "З авторської серії, писаної за старими фотографіями: дерев'яні галереї, сходи, віз біля ґанку — місто, якого вже немає.",
      en: "From the artist's series painted after old photographs: wooden galleries, steps, a cart by the porch — a town that no longer exists."
    }
  },

  {
    image:  "images/works/schyl-nad-dolynoiu.jpg",
    title:  { uk: "Схил над долиною", en: "The Slope above the Valley" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Назва робоча. Голі дерева на світлому схилі, за ними синіє далеке пасмо. Опубліковано 15 березня.",
      en: "A working title. Bare trees on a pale slope, a distant blue ridge behind them. Posted on 15 March."
    }
  },

  {
    image:  "images/works/mistechko-v-dolyni.jpg",
    title:  { uk: "Містечко в долині", en: "A Small Town in the Valley" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Назва робоча. Дахи в теплій вохрі між пагорбами, поле снігу на першому плані. Опубліковано 15 березня.",
      en: "A working title. Warm ochre roofs between the hills, a field of snow in the foreground. Posted on 15 March."
    }
  },

  {
    image:  "images/works/dolyna-navesni.jpg",
    title:  { uk: "Долина навесні", en: "The Valley in Spring" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Назва робоча. Далека церква на дні долини, мокрі поля, сіро-бузкове небо. Опубліковано 15 березня.",
      en: "A working title. A distant church at the bottom of the valley, wet fields, a grey-lilac sky. Posted on 15 March."
    }
  },

  {
    image:  "images/works/tuman-nad-pahorbamy.jpg",
    title:  { uk: "Туман над пагорбами", en: "Mist over the Hills" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Назва робоча. Майже монохромний аркуш: сніг, розмита смуга лісу, туман. Опубліковано 15 березня.",
      en: "A working title. An almost monochrome sheet: snow, a blurred band of forest, mist. Posted on 15 March."
    }
  },

  {
    image:  "images/works/zymovyi-rivnenskyi-motyv.jpg",
    title:  { uk: "Зимовий рівненський мотив", en: "A Winter Rivne Motif" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "30 × 40 см",
    series: "landscape",
    status: "",
    description: {
      uk: "Художник підписав його «Ще зимовий Рівненський мотив» — отже, у цій зимовій серії є й інші аркуші.",
      en: "The artist captioned it “another winter Rivne motif” — so the winter series holds more sheets than this one."
    }
  },

  {
    image:  "images/works/misiats-nad-snihom.jpg",
    title:  { uk: "Місяць над снігом", en: "Moon over the Snow" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Назва робоча. Синій сніг, ясний місяць у денному небі, темні дерева над хатами. Опубліковано 16 лютого.",
      en: "A working title. Blue snow, a clear moon in a daytime sky, dark trees above the cottages. Posted on 16 February."
    }
  },

  {
    image:  "images/works/selo-pid-pahorbom.jpg",
    title:  { uk: "Село під пагорбом", en: "The Village below the Hill" },
    year:   "2026",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Назва робоча. Засніжене поле, самотнє дерево, темний гребінь пагорба. Опубліковано 2 січня.",
      en: "A working title. A snowy field, a single tree, the dark crest of a hill. Posted on 2 January."
    }
  },

  {
    image:  "images/works/vesniana-blakyt.jpg",
    title:  { uk: "Весняна блакить", en: "Spring Blue" },
    year:   "",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Назва робоча. Гілля проти світла, синьо-зелений схил, будиночок у глибині. Опубліковано 5 квітня 2024 року.",
      en: "A working title. Branches against the light, a blue-green slope, a small house deep in the picture. Posted on 5 April 2024."
    }
  },

  {
    image:  "images/works/misto-v-tumani.jpg",
    title:  { uk: "Місто в тумані", en: "The City in Fog" },
    year:   "",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "cityscape",
    status: "",
    description: {
      uk: "Назва робоча. Багатоповерхівки ледве проступають крізь зимову імлу — майже монохром. Опубліковано 26 грудня 2023 року.",
      en: "A working title. Tower blocks barely showing through the winter haze — almost a monochrome. Posted on 26 December 2023."
    }
  },

  {
    image:  "images/works/vesnianyi-etiud.jpg",
    title:  { uk: "Весняний етюд", en: "Spring Study" },
    year:   "",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Назва робоча. Дерево у цвіту, руда стежка, огорожа. Опубліковано 8 червня 2023 року.",
      en: "A working title. A tree in blossom, a rust-coloured path, a fence. Posted on 8 June 2023."
    }
  },

  {
    image:  "images/works/zymovyi-kremenets.jpg",
    title:  { uk: "Зимовий Кременець", en: "Kremenets in Winter" },
    year:   "",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "cityscape",
    status: "",
    description: {
      uk: "Назва робоча. Замкова гора в сірій зимовій імлі, брама й огорожа внизу. Опубліковано 9 грудня 2022 року.",
      en: "A working title. The castle hill in grey winter haze, a gate and a fence below. Posted on 9 December 2022."
    }
  },

  {
    image:  "images/works/nichni-vidobrazhennia.jpg",
    title:  { uk: "Нічні відображення", en: "Night Reflections" },
    year:   "",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "cityscape",
    status: "",
    description: {
      uk: "Назва робоча. Найяскравіший аркуш у добірці: ліхтарі й вітрини розтікаються по мокрій дорозі. Опубліковано 22 січня 2020 року.",
      en: "A working title. The most vivid sheet here: lamps and shop windows bleeding across the wet road. Posted on 22 January 2020."
    }
  },

  {
    image:  "images/works/chervone-derevo.jpg",
    title:  { uk: "Червоне дерево", en: "The Red Tree" },
    year:   "",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Назва робоча. Найабстрактніша річ у добірці — заливки по мокрому, дерево ледве вгадується. Опубліковано 10 листопада 2019 року. Фото невелике, варто перезняти.",
      en: "A working title. The most abstract piece here — wet-in-wet washes with a tree barely emerging. Posted on 10 November 2019. The photograph is small and worth retaking."
    }
  },

  {
    image:  "images/works/kholodna-voda.jpg",
    title:  { uk: "Холодна вода", en: "Cold Water" },
    year:   "2018",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Осінній берег і темне дзеркало води. Одна з небагатьох робіт, яку художник підписав назвою сам.",
      en: "An autumn bank and the dark mirror of the water. One of the few works the artist titled himself."
    }
  },

  {
    image:  "images/works/osin-nad-vodoiu.jpg",
    title:  { uk: "Осінь над водою", en: "Autumn above the Water" },
    year:   "2018",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Назва робоча. Жовтогаряча смуга дерев і хати, що відбиваються у нерухомій воді.",
      en: "A working title. A band of orange trees and cottages reflected in still water."
    }
  },

  {
    image:  "images/works/tserkva-nad-vodoiu.jpg",
    title:  { uk: "Церква над водою", en: "The Church above the Water" },
    year:   "2018",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "cityscape",
    status: "",
    description: {
      uk: "Назва робоча. Блакитна церква із золотою банею серед осінніх дерев, унизу — кам'яна огорожа й вода.",
      en: "A working title. A pale-blue church with a golden dome among autumn trees, a stone wall and water below."
    }
  },

  {
    image:  "images/works/derevo-bilia-khaty.jpg",
    title:  { uk: "Дерево біля хати", en: "The Tree by the Cottage" },
    year:   "2018",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Назва робоча. Стара хата з блакитними дверима і розлоге дерево, ще з листям.",
      en: "A working title. An old cottage with blue doors and a spreading tree still in leaf."
    }
  },

  {
    image:  "images/works/sadyba-sered-derev.jpg",
    title:  { uk: "Садиба серед дерев", en: "The Manor among the Trees" },
    year:   "2018",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "cityscape",
    status: "",
    description: {
      uk: "Назва робоча. Будинок із вежкою й флюгером за жовтою кроною, зелений схил перед ним.",
      en: "A working title. A house with a turret and weathervane behind a yellow crown of leaves, a green slope in front."
    }
  },

  {
    image:  "images/works/osinnii-zhar.jpg",
    title:  { uk: "Осінній жар", en: "Autumn Heat" },
    year:   "2018",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Назва робоча. Найгарячіший за кольором аркуш серії — вогняна крона над стежкою.",
      en: "A working title. The hottest sheet in the series — a burning crown of leaves above a path."
    }
  },

  {
    image:  "images/works/nad-yarom.jpg",
    title:  { uk: "Над яром", en: "Above the Ravine" },
    year:   "2018",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Назва робоча. Вертикальний аркуш: темна ялина, руді кущі, повалена жердина огорожі.",
      en: "A working title. A vertical sheet: a dark spruce, rust-coloured bushes, a fallen fence rail."
    }
  },

  {
    image:  "images/works/derevo-nad-plesom.jpg",
    title:  { uk: "Дерево над плесом", en: "The Tree above the Water" },
    year:   "2018",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Назва робоча. Велике зелене дерево, піщана коса й червона парасолька на березі.",
      en: "A working title. A big green tree, a sandy spit and a red parasol on the shore."
    }
  },

  {
    image:  "images/works/rybalky-na-berezi.jpg",
    title:  { uk: "Рибалки на березі", en: "Anglers on the Bank" },
    year:   "2018",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "landscape",
    status: "",
    description: {
      uk: "Назва робоча. Рудий осінній ліс, дві постаті з вудками біля самої води.",
      en: "A working title. Rust-coloured autumn woods and two figures with rods right at the water's edge."
    }
  },

  {
    image:  "images/works/misto-v-zolotomu-svitli.jpg",
    title:  { uk: "Місто в золотому світлі", en: "The City in Golden Light" },
    year:   "",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "cityscape",
    status: "",
    description: {
      uk: "Назва робоча. Вулиця, залита теплим світлом, вежа з годинником у глибині, червоне авто. Опубліковано 20 червня 2018 року.",
      en: "A working title. A street flooded with warm light, a clock tower in the distance, a red car. Posted on 20 June 2018."
    }
  },

  {
    image:  "images/works/kostel-u-buzkovomu.jpg",
    title:  { uk: "Костел у бузковому", en: "Church in Lilac" },
    year:   "",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "cityscape",
    status: "",
    description: {
      uk: "Назва робоча. Костел майже розчиняється у бузковій імлі — усе побудовано на одному холодному тоні. Опубліковано 20 червня 2018 року.",
      en: "A working title. The church all but dissolves into a lilac haze — the whole sheet built on one cool tone. Posted on 20 June 2018."
    }
  },

  {
    image:  "images/works/kvity-u-vazoni.jpg",
    title:  { uk: "Квіти у вазоні", en: "Flowers in a Pot" },
    year:   "",
    medium: { uk: "Папір, акварель", en: "Watercolour on paper" },
    size:   "",
    series: "still-life",
    status: "",
    description: {
      uk: "Назва робоча. Єдиний натюрморт у відкритій частині сторінки: червоні квіти на строкатому тлі. Опубліковано 5 жовтня 2018 року. Фото маленьке — варто перезняти.",
      en: "A working title. The only still life in the public part of the page: red flowers against a patterned ground. Posted on 5 October 2018. The photograph is small and worth retaking."
    }
  },

  /* ---------- Китай, олія. Сім робіт з однойменного альбому.
       Авторство не підтверджене прямо — обов'язково перепитати. ---------- */

  {
    image:  "images/works/kytai-hirske-selo.jpg",
    title:  { uk: "Гірське село", en: "A Mountain Village" },
    year:   "",
    medium: { uk: "Полотно, олія", en: "Oil on canvas" },
    size:   "",
    series: "oil",
    status: "",
    description: {
      uk: "Назва робоча. Дерев'яні будинки на схилі, червоні ліхтарики, синя стіна гір. З альбому «Китай, олія», опублікованого 19 жовтня 2018 року.",
      en: "A working title. Wooden houses on a slope, red lanterns, a blue wall of mountains. From the album “China, oil”, posted on 19 October 2018."
    }
  },

  {
    image:  "images/works/kytai-pahoda-nad-ozerom.jpg",
    title:  { uk: "Пагода над озером", en: "Pagoda above the Lake" },
    year:   "",
    medium: { uk: "Полотно, олія", en: "Oil on canvas" },
    size:   "",
    series: "oil",
    status: "",
    description: {
      uk: "Назва робоча. Дах пагоди над густою зеленню, місток і нерухома вода.",
      en: "A working title. A pagoda roof above dense greenery, a small bridge and still water."
    }
  },

  {
    image:  "images/works/kytai-lotos.jpg",
    title:  { uk: "Лотос", en: "Lotus" },
    year:   "",
    medium: { uk: "Полотно, олія", en: "Oil on canvas" },
    size:   "",
    series: "oil",
    status: "",
    description: {
      uk: "Назва робоча. Розкрита квітка й пружне листя великим планом, майже впритул.",
      en: "A working title. An open flower and taut leaves seen close up, almost at arm's length."
    }
  },

  {
    image:  "images/works/kytai-ozero-v-horakh.jpg",
    title:  { uk: "Озеро в горах", en: "A Lake in the Mountains" },
    year:   "",
    medium: { uk: "Полотно, олія", en: "Oil on canvas" },
    size:   "",
    series: "oil",
    status: "",
    description: {
      uk: "Назва робоча. Бірюзова вода, скелястий мис із альтанкою, сині гори вдалині.",
      en: "A working title. Turquoise water, a rocky headland with a pavilion, blue mountains beyond."
    }
  },

  {
    image:  "images/works/kytai-lotosy-na-svitanku.jpg",
    title:  { uk: "Лотоси на світанку", en: "Lotuses at Dawn" },
    year:   "",
    medium: { uk: "Полотно, олія", en: "Oil on canvas" },
    size:   "",
    series: "oil",
    status: "",
    description: {
      uk: "Назва робоча. Рожеве й золоте небо над заростями лотоса, темні дерева на протилежному березі.",
      en: "A working title. A pink and golden sky over lotus thickets, dark trees on the far bank."
    }
  },

  {
    image:  "images/works/kytai-nichna-vulytsia.jpg",
    title:  { uk: "Нічна вулиця", en: "Night Street" },
    year:   "",
    medium: { uk: "Полотно, олія", en: "Oil on canvas" },
    size:   "",
    series: "oil",
    status: "",
    description: {
      uk: "Назва робоча. Потік мотоциклів на перехресті, вітрини й ліхтарі, розтягнуті у смуги світла.",
      en: "A working title. A stream of motorbikes at a crossing, shopfronts and lamps drawn out into streaks of light."
    }
  },

  {
    image:  "images/works/kytai-vulychka.jpg",
    title:  { uk: "Вуличка", en: "The Lane" },
    year:   "",
    medium: { uk: "Полотно, олія", en: "Oil on canvas" },
    size:   "",
    series: "oil",
    status: "",
    description: {
      uk: "Назва робоча. Вузький прохід між старими будинками у синій тіні, мотоцикли попід стінами.",
      en: "A working title. A narrow passage between old houses in blue shadow, motorbikes along the walls."
    }
  }

];


/* ============================================================
   СЕРІЇ (кнопки-фільтри над галереєю)
   ------------------------------------------------------------
   "key" — коротке слово латинкою, яке ви пишете в полі "series" у роботі.
   Кнопка з'являється лише тоді, коли в списку вище є хоч одна така
   робота, тому зайві серії тут нікому не заважають — вони чекають
   своїх аркушів.
   ============================================================ */

window.SERIES = [
  { key: "all",        label: { uk: "Усі роботи", en: "All works" } },
  { key: "cityscape",  label: { uk: "Місто",      en: "Cityscape" } },
  { key: "landscape",  label: { uk: "Пейзаж",     en: "Landscape" } },
  { key: "still-life", label: { uk: "Натюрморт",  en: "Still life" } },
  { key: "oil",        label: { uk: "Олія",       en: "Oil" } },
  { key: "portrait",   label: { uk: "Портрет",    en: "Portrait" } },
  { key: "graphics",   label: { uk: "Графіка",    en: "Drawing" } }
];


/* ============================================================
   ГОЛОВНЕ ФОТО НА ПЕРШОМУ ЕКРАНІ
   ============================================================ */

window.HERO_IMAGE = "images/works/vulytsiamy-rivnoho.jpg";

/* Фото художника для розділу «Про автора» — з його ж сторінки у Facebook. */
window.PORTRAIT_IMAGE = "images/works/ihor-filyk-na-pleneri.jpg";
