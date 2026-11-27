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
  placesNote: ["Joyni tanlang va paket buyurtma qiling", "Выберите место и закажите пакет", "Pick a place and book a package"],
  topTitle: ["Voha durdonalari: Top 4", "Жемчужины оазиса: Топ 4", "Gems of the oasis: Top 4"],
  topNote: ["Vaqtingiz kam bo'lsa, shulardan boshlang", "Если времени мало, начните с них", "Short on time? Start here"],
  contactTitle: ["Shikoyat va takliflar", "Жалобы и предложения", "Complaints and suggestions"],
  phone: ["Telefon", "Телефон", "Phone"],
  fName: ["Ismingiz", "Ваше имя", "Your name"],
  fContact: ["Telefon yoki email", "Телефон или email", "Phone or email"],
  fMessage: ["Shikoyat, taklif yoki savolingiz", "Жалоба, предложение или вопрос", "Complaint, suggestion or question"],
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


Object.assign(texts, {
  yarim: ["Yarim kunlik", "Полдня", "Half day"],
  kun: ["1 kunlik", "1 день", "Full day"]
});
const money = sum => sum ? `${Number(sum).toLocaleString("ru-RU")} ${t("money")}` : t("deal");
function startLang() {
  const code = new URLSearchParams(location.search).get("lang");
  return LANGS.includes(code) ? code : "uz";
}
