// Matnlar uch tilda: [o'zbekcha, ruscha, inglizcha]
const LANGS = ["uz", "ru", "en"];
const texts = {
  navHome: ["Kirish", "Главная", "Home"],
  navPlaces: ["Joylar", "Места", "Places"],
  navTop: ["Top 4", "Топ 4", "Top 4"],
  navContact: ["Bog'lanish", "Контакты", "Contact"],
  title: ["Surxondaryoni biz bilan kashf eting", "Откройте Сурхандарью вместе с нами", "Discover Surxondaryo with us"],
  intro: ["Qadimiy shaharlar, ibodatxonalar, tog'lar va sharsharalar. Gidimiz bilan 8 ta ajoyib manzil.", "Древние города, святыни, горы и водопады. 8 удивительных мест с нашим гидом.", "Ancient cities, shrines, mountains and waterfalls. Eight remarkable places with our guide."],
  see: ["Joylarni ko'rish", "Смотреть места", "See the places"],
  placesTitle: ["8 ta ajoyib manzil", "8 удивительных мест", "8 remarkable places"],
  placesNote: ["Tur davomiyligi va narxini tanlang", "Выберите тур по длительности и цене", "Choose a tour by duration and price"],
  topTitle: ["Voha durdonalari: Top 4", "Жемчужины оазиса: Топ 4", "Gems of the oasis: Top 4"],
  topNote: ["Vaqtingiz kam bo'lsa, shulardan boshlang", "Если времени мало, начните с них", "Short on time? Start here"],
  contactTitle: ["Biz bilan bog'laning", "Свяжитесь с нами", "Contact us"],
  phone: ["Telefon", "Телефон", "Phone"],
  fName: ["Ismingiz", "Ваше имя", "Your name"],
  fContact: ["Telefon yoki email", "Телефон или email", "Phone or email"],
  fMessage: ["Savolingiz yoki fikringiz", "Ваш вопрос или отзыв", "Your question or feedback"],
  send: ["Yuborish", "Отправить", "Send"],
  ok: ["Xabaringiz yuborildi!", "Сообщение отправлено!", "Your message has been sent!"],
  error: ["Yuborilmadi. Telefon orqali bog'laning.", "Не отправлено. Позвоните нам.", "Not sent. Please call us."],
  hours: ["Davomiyligi", "Длительность", "Duration"],
  hour: ["soat", "ч", "h"],
  price: ["Narxi", "Цена", "Price"],
  money: ["so'm", "сум", "UZS"],
  deal: ["kelishiladi", "договорная", "on request"],
  order: ["Turni tanlash", "Выбрать тур", "Choose tour"],
  aiOpen: ["🤖 AI gid", "🤖 AI-гид", "🤖 AI guide"],
  aiTitle: ["AI gid", "AI-гид", "AI guide"],
  aiNote: ["AI xato qilishi mumkin. Shaxsiy ma'lumot yozmang.", "ИИ может ошибаться. Не пишите личные данные.", "AI can make mistakes. Do not share personal data."],
  aiAsk: ["Savolingizni yozing...", "Напишите вопрос...", "Ask a question..."],
  aiError: ["Hozir javob bera olmayman. +998 93 406 81 76", "Сейчас не могу ответить. +998 93 406 81 76", "I cannot answer right now. +998 93 406 81 76"],
  want: ["Men shu turga qiziqyapman: ", "Меня интересует тур: ", "I am interested in this tour: "]
};

// Tartib raqami Telegram botdagi raqam bilan bir xil (server.py dagi ro'yxat)
const places = [
  { id: "sangardak", icon: "💧", top: true,
    name: ["Sangardak sharsharasi", "Водопад Сангардак", "Sangardak Waterfall"],
    text: ["Sariosiyo tumanidagi tog' bag'rida joylashgan sharshara. Salqin havo va toza tabiat.", "Водопад в горах Сариасийского района. Прохлада и чистая природа.", "A waterfall in the mountains of Sariosiyo district, with cool air and unspoiled nature."] },
  { id: "boysun", icon: "⛰️", top: true,
    name: ["Boysun tog'lari", "Горы Байсуна", "Boysun Mountains"],
    text: ["Tog' manzaralari va qadimiy an'analar. Boysun madaniy muhiti YUNESKO tomonidan e'tirof etilgan (2001).", "Горные пейзажи и древние традиции. Культурное пространство Байсуна признано ЮНЕСКО (2001).", "Mountain scenery and old traditions. The cultural space of Boysun was recognised by UNESCO in 2001."] },
  { id: "fayoztepa", icon: "🛕", top: true,
    name: ["Fayoztepa", "Фаязтепа", "Fayaz Tepe"],
    text: ["Termiz yaqinidagi Kushonlar davriga oid buddaviylik ibodatxonasi (milodiy I–III asrlar).", "Буддийский монастырь кушанской эпохи близ Термеза (I–III вв.).", "A Buddhist monastery of the Kushan era near Termez (1st–3rd centuries AD)."] },
  { id: "qirqqiz", icon: "🏰",
    name: ["Qirqqiz qal'asi", "Крепость Кырк-Кыз", "Kyrk-Kyz Fortress"],
    text: ["Termiz atrofidagi ilk o'rta asrlar me'moriy yodgorligi. Qirq qiz haqidagi afsona bilan mashhur.", "Раннесредневековый памятник близ Термеза, связанный с легендой о сорока девушках.", "An early medieval building near Termez, known for the legend of the forty girls."] },
  { id: "sulton", icon: "🕌", top: true,
    name: ["Sulton Saodat majmuasi", "Комплекс Султан Саодат", "Sultan Saodat Ensemble"],
    text: ["Termiz sayyidlari maqbaralari majmuasi. Asrlar davomida (taxminan XI–XVII) shakllangan.", "Комплекс мавзолеев термезских сайидов, складывавшийся веками (примерно XI–XVII вв.).", "Mausoleums of the Termez Sayyids, built up over centuries (about the 11th–17th)."] },
  { id: "minora", icon: "🗼",
    name: ["Jarqo'rg'on minorasi", "Джаркурганский минарет", "Jarkurgan Minaret"],
    text: ["XII asr boshida qurilgan, g'ishtdan ishlangan qovurg'asimon shakli bilan noyob minora.", "Минарет начала XII века с необычным гофрированным кирпичным стволом.", "An early 12th-century minaret with a rare ribbed brick shaft."] },
  { id: "zarautsoy", icon: "🏹",
    name: ["Zarautsoy qoyatosh rasmlari", "Петроглифы Зараутсая", "Zarautsoy Rock Paintings"],
    text: ["Ko'hitang tog'laridagi ibtidoiy davr rasmlari: ov manzaralari va hayvonlar.", "Первобытные рисунки в горах Кугитанг: сцены охоты и животные.", "Prehistoric paintings in the Kugitang mountains showing hunting scenes and animals."] },
  { id: "kampirtepa", icon: "🏺",
    name: ["Kampirtepa qadimiy shahri", "Древний город Кампыртепа", "Ancient city of Kampir Tepe"],
    text: ["Amudaryo bo'yidagi qadimiy qal'a-shahar. Yunon-Baqtriya va Kushon davri izlari.", "Древний город-крепость на Амударье: следы греко-бактрийской и кушанской эпох.", "An ancient fortress town on the Amu Darya with Greco-Bactrian and Kushan layers."] }
];

let lang = "uz";
let tours = {};
const t = key => texts[key][LANGS.indexOf(lang)];
const pick = list => list[LANGS.indexOf(lang)];
const picture = p => `<div class="pic">${p.icon}<img src="rasmlar/${p.id}.jpg" alt="" onerror="this.remove()"></div>`;

function tourInfo(id) {
  const tour = tours[id] || {};
  const hours = tour.soat ? `${tour.soat} ${t("hour")}` : t("deal");
  const price = tour.narx ? `${Number(tour.narx).toLocaleString("ru-RU")} ${t("money")}` : t("deal");
  return `⏱ ${t("hours")}: ${hours}<br>💰 ${t("price")}: ${price}`;
}

const observer = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) e.target.classList.add("show");
}), { threshold: 0.1 });

function render() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll("[data-ph]").forEach(el => el.placeholder = t(el.dataset.ph));
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  document.getElementById("chips").innerHTML = places.map(p => `<a href="#p-${p.id}">${p.icon} ${pick(p.name)}</a>`).join("");
  document.getElementById("cards").innerHTML = places.map(p => `
    <article class="card place reveal" id="p-${p.id}">${picture(p)}
      <div class="body"><h3>${pick(p.name)}</h3><p>${pick(p.text)}</p>
      <p class="info">${tourInfo(p.id)}</p>
      <a class="btn" href="#contact" data-order="${p.id}">${t("order")}</a></div>
    </article>`).join("");
  document.getElementById("topList").innerHTML = places.filter(p => p.top).map((p, i) => `
    <article class="top reveal">${picture(p)}
      <div><strong>0${i + 1}</strong><h3>${pick(p.name)}</h3><p>${pick(p.text)}</p></div>
    </article>`).join("");
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

document.documentElement.classList.add("js");
document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; render(); }));

// "Turni tanlash" bosilganda formaga matn yoziladi
document.getElementById("cards").addEventListener("click", e => {
  const id = e.target.dataset.order;
  if (id) document.querySelector("textarea").value = t("want") + pick(places.find(p => p.id === id).name);
});

const form = document.getElementById("form");
form.addEventListener("submit", async event => {
  event.preventDefault();
  const button = form.querySelector("button");
  const status = document.getElementById("status");
  button.disabled = true;
  status.textContent = "...";
  let ok = false;
  try {
    const response = await fetch("/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    ok = response.ok;
  } catch (error) {}
  status.textContent = t(ok ? "ok" : "error");
  if (ok) form.reset();
  button.disabled = false;
});

render();
// Narx va soatlarni serverdan olamiz (admin ularni Telegram botdan o'zgartiradi)
fetch("/tours").then(r => r.json()).then(data => { tours = data; render(); }).catch(() => {});

// AI gid chati: savol server.py ga boradi, API kalit brauzerga chiqmaydi
const aiBox = document.getElementById("aiBox");
const aiLog = document.getElementById("aiLog");
const aiInput = document.getElementById("aiInput");
document.getElementById("aiOpen").addEventListener("click", () => { aiBox.hidden = !aiBox.hidden; });
document.getElementById("aiClose").addEventListener("click", () => { aiBox.hidden = true; });

function addMessage(text, who) {
  const p = document.createElement("p");
  p.className = who;
  p.textContent = text;
  aiLog.append(p);
  aiLog.scrollTop = aiLog.scrollHeight;
  return p;
}

document.getElementById("aiForm").addEventListener("submit", async event => {
  event.preventDefault();
  const question = aiInput.value.trim();
  const button = event.target.querySelector("button");
  if (!question || button.disabled) return;
  addMessage(question, "me");
  aiInput.value = "";
  button.disabled = true;
  const answer = addMessage("...", "ai");
  try {
    const response = await fetch("/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question }) });
    if (!response.ok) throw new Error();
    answer.textContent = (await response.json()).answer;
  } catch (error) {
    answer.textContent = t("aiError");
  }
  button.disabled = false;
  aiLog.scrollTop = aiLog.scrollHeight;
});
