# Surxon Sayohat: sayt + Telegram admin bot. Qo'shimcha kutubxona kerak emas.
import json
import os
import threading
import time
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

FOLDER = Path(__file__).parent
# Tartib raqami bot buyruqlarida ishlatiladi. script.js dagi tartib bilan bir xil.
PLACES = [
    ("sangardak", "Sangardak sharsharasi"), ("boysun", "Boysun tog'lari"),
    ("fayoztepa", "Fayoztepa"), ("qirqqiz", "Qirqqiz qal'asi"),
    ("sulton", "Sulton Saodat"), ("minora", "Jarqo'rg'on minorasi"),
    ("zarautsoy", "Zarautsoy"), ("kampirtepa", "Kampirtepa"),
]
MARK = "SURXON_DATA "  # Telegramda qadalgan zaxira xabar belgisi
HELP = ("Buyruqlar:\n/turlar - ro'yxat\n/narx 1 200000 - 1-tur narxi (so'm)\n"
        "/soat 1 5 - 1-tur davomiyligi (soat)\n0 yozilsa: kelishiladi")


def read_env():
    values = {}
    path = FOLDER.parent / "maxfiy.env"  # sayt papkasidan tashqarida
    if path.is_file():
        for line in path.read_text(encoding="utf-8-sig").splitlines():
            if "=" in line and not line.startswith("#"):
                key, value = line.split("=", 1)
                values[key.strip()] = value.strip().strip("\"'")
    return values


env = {**read_env(), **os.environ}
TOKEN = env.get("TOKEN", "")
CHAT_ID = env.get("CHAT_ID", "")
GEMINI_KEY = env.get("GEMINI_API_KEY", "")
GEMINI_MODEL = env.get("GEMINI_MODEL", "gemini-3.1-flash-lite")
ai_times = []
ABOUT = """Sen Surxon Sayohat gidlik xizmatining yordamchisisan.
Faqat Surxondaryo bo'ylab sayohat haqidagi savollarga qisqa (6 gapgacha), oddiy matnda javob ber.
Foydalanuvchi qaysi tilda yozsa (o'zbek, rus, ingliz), o'sha tilda javob ber.
Narx va davomiylikni faqat quyidagi ro'yxatdan ol; ko'rsatilmagan bo'lsa "kelishiladi" de.
Bilmagan narsangni o'ylab topma. Ish vaqti, yo'l holati, chegara hududi ruxsatnomasi va buyurtma uchun
+998 93 406 81 76 raqamiga yo'naltir.
Joylar: Sangardak sharsharasi (Sariosiyo tumani), Boysun tog'lari, Fayoztepa (Termiz yaqinidagi
buddaviy ibodatxona), Qirqqiz qal'asi (Termiz atrofi), Sulton Saodat majmuasi (Termiz),
Jarqo'rg'on minorasi, Zarautsoy qoyatosh rasmlari (Sherobod tomondagi Ko'hitang tog'lari),
Kampirtepa qadimiy shahri (Amudaryo bo'yi)."""
tours = {}  # {"sangardak": {"narx": 200000, "soat": 5}}
sent_times = []

FILES = {"/": "index.html", "/index.html": "index.html", "/style.css": "style.css", "/script.js": "script.js"}
for name in ["umumiy"] + [p[0] for p in PLACES]:
    FILES[f"/rasmlar/{name}.jpg"] = f"rasmlar/{name}.jpg"
TYPES = {"html": "text/html; charset=utf-8", "css": "text/css; charset=utf-8",
         "js": "text/javascript; charset=utf-8", "jpg": "image/jpeg"}


def telegram(method, data=None, timeout=15):
    request = urllib.request.Request(
        f"https://api.telegram.org/bot{TOKEN}/{method}",
        data=json.dumps(data or {}).encode(),
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(request, timeout=timeout) as response:
        return json.load(response)


def say(chat_id, text):
    return telegram("sendMessage", {"chat_id": chat_id, "text": text})


def ask_ai(question):
    """Model band bo'lsa qayta urinadi va zaxira modelga o'tadi."""
    models = [GEMINI_MODEL, "gemini-3.5-flash", GEMINI_MODEL]
    for attempt, model in enumerate(models):
        try:
            return ask_model(model, question)
        except urllib.error.HTTPError as error:
            if error.code not in (429, 500, 503) or attempt == len(models) - 1:
                raise
            time.sleep(2)


def ask_model(model, question):
    body = {
        "systemInstruction": {"parts": [{"text": ABOUT + "\nNarxlar:\n" + tour_list()}]},
        "contents": [{"role": "user", "parts": [{"text": question}]}],
    }
    request = urllib.request.Request(
        f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "x-goog-api-key": GEMINI_KEY},
    )
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            result = json.load(response)
    except urllib.error.HTTPError as error:
        # Sababi terminalda ko'rinadi (kalit chiqarilmaydi)
        print("AI xatosi:", model, error.code, error.read().decode(errors="replace")[:500], flush=True)
        raise
    parts = result["candidates"][0]["content"]["parts"]
    return "".join(part.get("text", "") for part in parts).strip()


def load_tours():
    """Server qayta yonganda narxlarni qadalgan xabardan tiklaydi."""
    pinned = telegram("getChat", {"chat_id": CHAT_ID})["result"].get("pinned_message", {})
    text = pinned.get("text", "")
    if text.startswith(MARK):
        tours.update(json.loads(text[len(MARK):]))


def save_tours():
    message = say(CHAT_ID, MARK + json.dumps(tours))["result"]
    telegram("pinChatMessage", {"chat_id": CHAT_ID, "message_id": message["message_id"],
                                "disable_notification": True})


def tour_list():
    lines = []
    for number, (key, title) in enumerate(PLACES, 1):
        tour = tours.get(key, {})
        lines.append(f"{number}. {title}: {tour.get('soat') or '-'} soat, {tour.get('narx') or '-'} so'm")
    return "\n".join(lines)


def handle_message(message):
    chat_id = str(message["chat"]["id"])
    parts = message.get("text", "").split()
    if not parts:
        return
    if not CHAT_ID:
        say(chat_id, f"CHAT_ID: {chat_id}\nShu raqamni sozlamaga yozib, serverni qayta ishga tushiring.")
        return
    if chat_id != CHAT_ID:  # faqat admin boshqaradi
        say(chat_id, "Assalomu alaykum! Surxon Sayohat: +998 93 406 81 76")
        return
    command = parts[0].lower()
    if command == "/turlar":
        say(chat_id, tour_list())
    elif command in ("/narx", "/soat") and len(parts) >= 3:
        try:
            number = int(parts[1])
            value = int("".join(parts[2:]))  # "200 000" ham qabul qilinadi
            if not 1 <= number <= len(PLACES) or value < 0 or value > 10**9:
                raise ValueError
        except ValueError:
            say(chat_id, "Raqam noto'g'ri.\n" + HELP)
            return
        key, title = PLACES[number - 1]
        tours.setdefault(key, {})[command[1:]] = value
        save_tours()
        say(chat_id, f"Saqlandi: {title}\n{tour_list()}")
    else:
        say(chat_id, HELP)


def run_bot():
    offset = 0
    loaded = not CHAT_ID
    while True:
        try:
            if not loaded:
                try:
                    load_tours()
                except urllib.error.HTTPError as error:
                    print("CHAT_ID yoki TOKEN ni tekshiring:", error, flush=True)
                loaded = True
            updates = telegram("getUpdates", {"offset": offset, "timeout": 25}, timeout=35)["result"]
            for update in updates:
                offset = update["update_id"] + 1
                if "message" in update:
                    handle_message(update["message"])
        except Exception as error:
            print("Bot xatosi:", error, flush=True)
            time.sleep(5)


class Site(BaseHTTPRequestHandler):
    def reply(self, code, body=b"", content_type="text/plain"):
        self.send_response(code)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/tours":
            self.reply(200, json.dumps(tours).encode(), "application/json")
            return
        name = FILES.get(path)
        if not name or not (FOLDER / name).is_file():
            self.reply(404)
            return
        self.reply(200, (FOLDER / name).read_bytes(), TYPES[name.rsplit(".", 1)[1]])

    do_HEAD = do_GET

    def answer(self):
        now = time.time()
        ai_times[:] = [t for t in ai_times if now - t < 60]
        if len(ai_times) >= 8:  # bepul limit tez tugamasin
            print("AI: 1 daqiqada 8 tadan ko'p savol, biroz kuting", flush=True)
            self.reply(429)
            return
        ai_times.append(now)
        try:
            length = int(self.headers.get("Content-Length", 0))
            if not 0 < length <= 3000:
                raise ValueError("Hajm noto'g'ri")
            question = str(json.loads(self.rfile.read(length))["question"]).strip()[:500]
            if not question or not GEMINI_KEY:
                raise ValueError("Savol yoki GEMINI_API_KEY yo'q")
            text = ask_ai(question)
        except Exception as error:
            print("AI xatosi:", error, flush=True)
            self.reply(500)
            return
        self.reply(200, json.dumps({"answer": text}).encode(), "application/json")

    def do_POST(self):
        if self.path == "/ask" and self.headers.get("Content-Type") == "application/json":
            self.answer()
            return
        if self.path != "/send" or self.headers.get("Content-Type") != "application/json":
            self.reply(404)
            return
        now = time.time()
        sent_times[:] = [t for t in sent_times if now - t < 60]
        if len(sent_times) >= 10:  # spamdan oddiy himoya
            self.reply(429)
            return
        sent_times.append(now)
        try:
            length = int(self.headers.get("Content-Length", 0))
            if not 0 < length <= 10000:
                raise ValueError("Hajm noto'g'ri")
            data = json.loads(self.rfile.read(length))
            name, contact, text = (str(data[k]).strip() for k in ("name", "contact", "message"))
            if not (name and contact and text):
                raise ValueError("Maydon bo'sh")
            say(CHAT_ID, f"Surxon Sayohat: yangi xabar\nIsm: {name}\nAloqa: {contact}\n\n{text}"[:4000])
        except Exception as error:
            print("Xato:", error, flush=True)
            self.reply(500)
            return
        self.reply(200)


def main():
    if TOKEN:
        threading.Thread(target=run_bot, daemon=True).start()
    else:
        print("DIQQAT: TOKEN yo'q. Sayt ochiladi, lekin bot ishlamaydi.", flush=True)
    if not GEMINI_KEY:
        print("DIQQAT: GEMINI_API_KEY yo'q, AI chat ishlamaydi.", flush=True)
    port = int(os.environ.get("PORT", 8000))
    host = "0.0.0.0" if "PORT" in os.environ else "127.0.0.1"
    print(f"Sayt tayyor: http://localhost:{port}", flush=True)
    ThreadingHTTPServer((host, port), Site).serve_forever()


if __name__ == "__main__":
    main()
