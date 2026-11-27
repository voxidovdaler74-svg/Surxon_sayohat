let lang = startLang();
let tours = {};
const t = key => texts[key][LANGS.indexOf(lang)];
const pick = list => list[LANGS.indexOf(lang)];
const picture = p => `<div class="pic">${p.icon}<img src="rasmlar/${p.id}.jpg" alt="" onerror="this.remove()"></div>`;

function tourInfo(id) {
  const tour = tours[id] || {};
  return ["yarim", "kun"].map(k => `${t(k)}: ${money(tour[k])}`).join("<br>");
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
      <a class="btn" href="tour.html?id=${p.id}&lang=${lang}" target="_blank">${t("order")}</a></div>
    </article>`).join("");
  document.getElementById("topList").innerHTML = places.filter(p => p.top).map((p, i) => `
    <article class="top reveal">${picture(p)}
      <div><strong>0${i + 1}</strong><h3>${pick(p.name)}</h3><p>${pick(p.text)}</p></div>
    </article>`).join("");
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

document.documentElement.classList.add("js");
document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; render(); }));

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
