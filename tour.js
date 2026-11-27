Object.assign(texts, {
  back: ["← Barcha joylar", "← Все места", "← All places"],
  packages: ["Paketlar", "Пакеты", "Packages"],
  yarimText: ["Bitta manzilga gid hamrohligida qisqa sayohat.", "Короткая поездка в одно место с гидом.", "A short guided trip to one place."],
  kunText: ["Kun davomida gid hamrohligida shoshilmay sayohat.", "Неспешная поездка с гидом на весь день.", "A relaxed guided trip for the whole day."],
  details: ["Transport, ovqat va chiptalar narxga kirishini bog'lanib aniqlang.", "Уточните, входят ли транспорт, питание и билеты.", "Please ask whether transport, meals and tickets are included."],
  buy: ["Sotib olish", "Купить", "Buy"],
  ask: ["Narxni bilish uchun qo'ng'iroq qiling", "Позвоните, чтобы узнать цену", "Call us for the price"],
  payHow: ["Quyidagi hisob raqamga to'lov qiling, so'ng chekni yuklang:", "Оплатите на этот счёт и загрузите чек:", "Pay to this account, then upload the receipt:"],
  copy: ["Nusxalash", "Копировать", "Copy"],
  date: ["Sayohat sanasi", "Дата поездки", "Trip date"],
  receipt: ["To'lov cheki (JPG, PNG yoki PDF, 5 MB gacha)", "Чек (JPG, PNG или PDF, до 5 МБ)", "Receipt (JPG, PNG or PDF, up to 5 MB)"],
  upload: ["Chekni yuklash", "Загрузить чек", "Upload receipt"],
  big: ["Fayl 5 MB dan katta.", "Файл больше 5 МБ.", "The file is larger than 5 MB."],
  done: ["Chek qabul qilindi. To'lov tekshirilgach, siz bilan bog'lanamiz. Buyurtma raqami: ", "Чек получен. После проверки оплаты мы свяжемся с вами. Номер заказа: ", "Receipt received. We will contact you after checking the payment. Order number: "],
  fail: ["Yuborilmadi. Qayta to'lamang, +998 93 406 81 76 ga qo'ng'iroq qiling.", "Не отправлено. Не платите повторно, позвоните +998 93 406 81 76.", "Not sent. Do not pay again, call +998 93 406 81 76."]
});

// Har bir joy uchun qo'shimcha ma'lumot
const facts = {
  sangardak: [["Tog' tabiati va sharshara", "Горная природа и водопад", "Mountain scenery and a waterfall"], ["Qulay oyoq kiyim oling", "Возьмите удобную обувь", "Wear comfortable shoes"]],
  boysun: [["Tog' qishloqlari va hunarmandchilik an'analari", "Горные кишлаки и ремесленные традиции", "Mountain villages and craft traditions"], ["Issiq kiyim ham oling", "Возьмите тёплую одежду", "Bring a warm layer"]],
  fayoztepa: [["Buddaviylik davri yodgorligi", "Памятник буддийской эпохи", "A monument of the Buddhist era"], ["Bosh kiyim va suv oling", "Возьмите головной убор и воду", "Bring a hat and water"]],
  qirqqiz: [["Xom g'ishtli qadimiy me'morchilik", "Древняя архитектура из сырцового кирпича", "Old mud-brick architecture"], ["Qirq qiz afsonasi", "Легенда о сорока девушках", "The legend of the forty girls"]],
  sulton: [["Maqbaralar majmuasi", "Комплекс мавзолеев", "A complex of mausoleums"], ["Ziyoratga mos kiyining", "Одевайтесь подобающе святому месту", "Dress modestly"]],
  minora: [["Noyob g'isht bezaklari", "Редкая кирпичная кладка", "Rare decorative brickwork"], ["Suratga olish uchun qulay manzil", "Удачное место для фото", "A good spot for photos"]],
  zarautsoy: [["Qoyalardagi qadimiy tasvirlar", "Древние рисунки на скалах", "Ancient images on the rocks"], ["Tog' yo'li: ruxsat va yo'lni oldindan aniqlang", "Горная дорога: уточните доступ заранее", "Mountain route: check access in advance"]],
  kampirtepa: [["Qadimiy shahar qoldiqlari", "Руины древнего города", "Ruins of an ancient town"], ["Ruxsatnoma kerakligini oldindan aniqlang", "Заранее уточните, нужен ли пропуск", "Check in advance whether a permit is needed"]]
};

const place = places.find(p => p.id === new URLSearchParams(location.search).get("id")) || places[0];
let lang = startLang();
let tours = {};
let payment = {};
let chosen = null;
const t = key => texts[key][LANGS.indexOf(lang)];
const pick = list => list[LANGS.indexOf(lang)];
const $ = id => document.getElementById(id);

function render() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll("[data-ph]").forEach(el => el.placeholder = t(el.dataset.ph));
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  $("back").href = `index.html?lang=${lang}#places`;
  $("name").textContent = pick(place.name);
  $("text").textContent = pick(place.text);
  $("facts").innerHTML = facts[place.id].map(f => `<li>${pick(f)}</li>`).join("");
  $("packs").innerHTML = ["yarim", "kun"].map(k => {
    const price = (tours[place.id] || {})[k];
    const action = price && payment.card
      ? `<button class="btn" data-pack="${k}">${t("buy")}</button>`
      : `<a class="btn" href="tel:+998934068176">${t("ask")}</a>`;
    return `<article class="card"><h3>${t(k)}</h3><p>${t(k + "Text")}</p><p><small>${t("details")}</small></p><p class="info">${money(price)}</p>${action}</article>`;
  }).join("");
  if (chosen) $("chosen").textContent = `${pick(place.name)} · ${t(chosen)} · ${money(tours[place.id][chosen])}`;
}

// Rasmlar: asosiy rasm va 1-5 raqamli qo'shimchalar. Yo'q rasm ko'rsatilmaydi.
["", "-1", "-2", "-3", "-4", "-5"].forEach(n => {
  const img = document.createElement("img");
  img.alt = pick(place.name);
  img.onerror = () => img.remove();
  img.src = `rasmlar/${place.id}${n}.jpg`;
  $("gallery").append(img);
});

document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; render(); }));

$("packs").addEventListener("click", event => {
  const pack = event.target.dataset.pack;
  if (!pack) return;
  chosen = pack;
  $("orderForm").hidden = false;
  $("status").textContent = "";
  $("card").textContent = payment.card;
  $("owner").textContent = payment.owner;
  render();
  $("orderForm").scrollIntoView();
});

$("copy").addEventListener("click", () => navigator.clipboard.writeText(payment.card));
$("orderForm").elements.date.min = new Date().toLocaleDateString("en-CA");

const readFile = file => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result.split(",")[1]);
  reader.onerror = reject;
  reader.readAsDataURL(file);
});

$("orderForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.target;
  const button = form.querySelector("[type=submit]");
  const file = form.elements.receipt.files[0];
  if (file.size > 5000000) { $("status").textContent = t("big"); return; }
  button.disabled = true;
  $("status").textContent = "...";
  try {
    const body = { place: place.id, package: chosen, name: form.elements.name.value, phone: form.elements.phone.value, date: form.elements.date.value, file: await readFile(file) };
    const response = await fetch("/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!response.ok) throw new Error();
    const number = (await response.json()).number;
    form.reset();
    $("status").textContent = t("done") + number;
  } catch (error) {
    $("status").textContent = t("fail");
  }
  button.disabled = false;
});

render();
Promise.all(["/tours", "/payment"].map(url => fetch(url).then(r => r.json())))
  .then(([a, b]) => { tours = a; payment = b; render(); })
  .catch(() => {});
