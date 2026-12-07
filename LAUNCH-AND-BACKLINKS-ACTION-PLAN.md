# 🚀 Plan de Securizare Live, Backlinks & Trafic Pagina 1 Google — IA Code Studio (2026)

Acest ghid conține **exact pașii de 2 minute pentru activarea plății Stripe pe server** + planul complet de **backlink-uri, directoare AI, Reddit, Dev.to și scripturi virale TikTok/Reels** pentru a duce **https://ia-codestudio.com** pe prima pagină în Google.

---

## 🔐 PASUL 0 (CRITIC — 2 MINUTE): Activarea Verificării Reale Stripe pe Server (Netlify)

Codul serverului este deja implementat în `netlify/functions/verify-pro.js` și `netlify/functions/stripe-webhook.js`, iar toate cele 8 studiouri folosesc `js/pro-guard.js` (anti-bypass `?pro_unlocked=true`, anti-spoofing `localStorage`, scut Copy/Save). Contul tău Admin prin **Google Sign-In** (`andart1174@gmail.com`) este deblocat automat.

Pentru ca **plățile Stripe reale ale clienților** să emită tokenuri criptografice HMAC-SHA256 pe server, fă acești 3 pași simpli:

### 1. Adaugă variabilele în Netlify Dashboard
Intră pe **Netlify → Site Configuration → Environment Variables → Add a variable** și adaugă:
- `STRIPE_SECRET_KEY` = cheia ta din Stripe Dashboard → **Developers → API keys → Secret key** (`sk_live_...` sau `sk_test_...`).
- `PRO_TOKEN_SECRET` = un text secret lung generat de tine (ex. 48+ caractere aleatorii, folosit la semnarea HMAC-SHA256 a licențelor `IA1.*`).
- `STRIPE_WEBHOOK_SECRET` = secretul webhook (`whsec_...`) generat la pasul 3 de mai jos.
- *(Opțional)* `PRO_GRANTED_EMAILS` = listă de emailuri VIP separate prin virgulă cărora le oferi acces Pro gratuit (ex. `partener@firma.com,client@test.com`).

> După salvarea variabilelor în Netlify, apasă **Deploys → Trigger deploy → Deploy site** pentru a le activa instant în funcțiile serverless!

### 2. Setează Success URL în Stripe Payment Link
Intră pe **Stripe Dashboard → Payment Links** → editează linkul tău de **\$10/lună** (`aFa8wPbZ8fU0fU5e5Q8so00`):
- La **After payment → Don't show confirmation page → Redirect customers to your website**, pune EXACT acest URL:
  ```text
  https://ia-codestudio.com/?session_id={CHECKOUT_SESSION_ID}
  ```
- **Ce face asta:** Când clientul plătește, Stripe îl trimite înapoi cu un ID unic `cs_live_...`. `js/pro-guard.js` îl trimite imediat la `/.netlify/functions/verify-pro`, serverul întreabă direct API-ul Stripe dacă factura e plătită (`payment_status === 'paid'`), emite un token semnat criptografic și deblochează toate cele 8 studiouri instant (fără niciun mod de a falsifica URL-ul!).

### 3. Conectează Webhook-ul Stripe (opțional dar recomandat pentru abonamente)
Intră pe **Stripe Dashboard → Developers → Webhooks → Add endpoint**:
- **Endpoint URL:** `https://ia-codestudio.com/.netlify/functions/stripe-webhook`
- **Events to listen to:**
  - `checkout.session.completed`
  - `invoice.paid`
  - `customer.subscription.deleted`
  - `customer.subscription.updated`
- Copiază **Signing secret (`whsec_...`)** și pune-l în Netlify la `STRIPE_WEBHOOK_SECRET`.

---

## 📅 Calendar de Execuție în 7 Zile pentru Prima Pagină Google

| Ziua | Acțiune Cheie | Obiectiv |
|---|---|---|
| **Ziua 1** | Google Search Console + IndexNow pentru `sitemap.xml` & cele 6 pagini noi de nișă | Indexare rapidă Google + Bing + AI Search (Perplexity/ChatGPT) |
| **Ziua 2** | Înscrierea pe primele 5 Directoare AI de Top (Toolify, TAAFT, Futurepedia, FutureTools, TopAI) | Primele 5 backlink-uri autoritare (DA 70–90) |
| **Ziua 3** | Înscrierea pe AlternativeTo, SaaSHub, Product Hunt, AITools.fyi, Insidr AI | Trafic de pe căutări tip „free alternative to Spline / Bolt / Canva” |
| **Ziua 4** | Postare tehnică pe Reddit (`r/threejs`, `r/webdev`, `r/SideProject`) | 500 – 2.000 vizitatori reali + backlink-uri naturale |
| **Ziua 5** | Articol tehnic pe Dev.to & Hashnode cu exemple de cod și 6 pagini de nișă | Backlink-uri Dofollow DA 90+ |
| **Ziua 6** | Lansare Product Hunt (marți–joi, ora 00:01 PST / 10:01 România) | Vârf global 2.000 – 5.000 vizitatori |
| **Ziua 7** | Publicarea celor 5 clipuri scurte pe TikTok, Instagram Reels & YouTube Shorts | Trafic viral continuu pe UGC Ads, Beat Maker, QR Menu & Arcade |

---

## 🌐 Pasul 1: Google Search Console + IndexNow (Imediat după Deploy)

1. Intră pe [Google Search Console](https://search.google.com/search-console) → **Sitemaps** → trimite: `https://ia-codestudio.com/sitemap.xml`.
2. Folosește **Inspect any URL → Request Indexing** pentru cele **6 pagini noi de nișă (intenție comercială mare)**:
   - `https://ia-codestudio.com/restaurant-qr-menu-maker.html`
   - `https://ia-codestudio.com/fake-imessage-ugc-ad-maker.html`
   - `https://ia-codestudio.com/hormozi-captions-video-maker.html`
   - `https://ia-codestudio.com/whatsapp-chat-widget-generator.html`
   - `https://ia-codestudio.com/before-after-slider-widget.html`
   - `https://ia-codestudio.com/online-beat-maker-vocal-studio.html`
3. Din **Admin Panel** (pe site, tab-ul SEO/IndexNow) sau local, apasă **Ping IndexNow** ca Bing, Yandex și motoarele AI să le indexeze în câteva ore.

---

## 🏆 Pasul 2: Kit Copy-Paste Actualizat pentru Directoare AI & Product Hunt (2026)

* **Product Name:** `IA Code Studio`
* **Website URL:** `https://ia-codestudio.com`
* **Tagline (sub 60 caractere):** `AI Web IDE, 44 Ad Studios, 3D WebGL & Browser Beat Maker`
* **One-Sentence Description:** `All-in-one browser creative & coding suite: IA Architecte Studio Pro v4.0 (323 modules), Studio ULTRA v3.0 (78+ live apps), 44 Commercial Ad & UGC Video Studios, 6 Three.js 3D Studios, and an online Beat & Vocal Studio.`
* **Pricing:** `Freemium ($0 Free Starter + $10/mo Pro Creator — White-Label unlimited exports)`
* **Tags / Categories:** `AI Code Generator`, `Web IDE`, `Three.js`, `WebGL`, `Marketing Tools`, `UGC Video Ad Maker`, `Developer Tools`, `Online Beat Maker`
* **Alternative la (pentru AlternativeTo & SaaSHub):** `Bolt.new`, `Lovable`, `Spline 3D`, `CodePen`, `Canva Ads`, `Elfsight Widgets`

### 🔗 Top 10 Directoare unde să adaugi situl acum:
1. **Toolify.ai** → [https://www.toolify.ai/submit](https://www.toolify.ai/submit)
2. **There's An AI For That (TAAFT)** → [https://theresanaiforthat.com/submit/](https://theresanaiforthat.com/submit/)
3. **AlternativeTo** → [https://alternativeto.net/software/create/](https://alternativeto.net/software/create/) *(adaugă-l ca alternativă la Bolt.new, Spline 3D, CodePen și Elfsight!)*
4. **Futurepedia** → [https://www.futurepedia.io/submit-tool](https://www.futurepedia.io/submit-tool)
5. **FutureTools.io** → [https://www.futuretools.io/submit-a-tool](https://www.futuretools.io/submit-a-tool)
6. **TopAI.tools** → [https://topai.tools/submit](https://topai.tools/submit)
7. **SaaSHub** → [https://www.saashub.com/submit](https://www.saashub.com/submit)
8. **Product Hunt** → [https://www.producthunt.com/posts/new](https://www.producthunt.com/posts/new)
9. **AI Valley** → [https://aivalley.ai/submit/](https://aivalley.ai/submit/)
10. **Insidr AI** → [https://www.insidr.ai/submit-ai-tool/](https://www.insidr.ai/submit-ai-tool/)

---

## 💬 Pasul 3: Postări pe Reddit, Hacker News & Dev.to

### 1. Reddit `r/threejs` & `r/webdev` (Showoff Saturday)
* **Titlu:** `[Showoff Saturday] Built a zero-setup browser AI Web IDE (323 modules), 34 interactive ad studios & 6 WebGL 3D engines in vanilla JS`
* **Text:**
```markdown
Hey everyone!

Over the last months I built **IA Code Studio** (https://ia-codestudio.com) — a bilingual (EN/FR) browser creative & engineering suite with zero build tools or installs:

- **IA Architecte Studio Pro v4.0**: Monaco AI Web IDE with 323 modules organized in 10 compartments + Essential Mode
- **IA Architecte Studio ULTRA v3.0**: Multi-screen visual builder with 78+ live working app templates
- **6 Three.js / WebGL 3D Studios**: Liquid Chrome 4D shaders, SVG/DXF-to-3D extruder, 72+ React/Vue 3D UI components, Hologram HUDs & Clock Ultra 3D
- **44 Commercial Ad & Widget Studios**: 3D FOOH Times Square Billboards, Us vs. Them Battle Ads, 1-Star Review Podcast UGC, 3D Page-Peel, Video Bubble (VideoAsk alt), Tiered Bundles, QR Menus, Fake iMessage UGC 9:16 video ads, Hormozi captions, WhatsApp lead bubbles, Before/After sliders
- **100% Client-Side Free Dev Tools**: OmniConvert, SVG optimizer, Regex/JWT Swiss Kit (zero uploads)

Try live without signup (and 1 free starter ZIP/day): https://ia-codestudio.com
Brutal feedback on UX, speed & WebGL frame rates is super welcome!
```

### 2. Articol Dev.to / Hashnode (Backlink DA 90+)
* **Titlu:** `How I Built a Browser AI Web IDE, 34 Embeddable Ad Widgets & 6 Three.js Studios with Zero Backend Bloat`
* **Linkuri interne de inclus în articol:** link către `https://ia-codestudio.com/`, `https://ia-codestudio.com/restaurant-qr-menu-maker.html`, `https://ia-codestudio.com/before-after-slider-widget.html`, `https://ia-codestudio.com/online-beat-maker-vocal-studio.html`.

---

## 🎬 Pasul 4: 5 Scripturi Virale TikTok / Instagram Reels / YouTube Shorts

> **Secretul algoritmului:** Clipurile de 12–20 secunde care arată o **unealtă neașteptată direct pe ecran** (fără vorbărie lungă) au rată enormă de „Save” și „Share” — exact ce declanșează valul viral!

### 1. 📱 Fake iMessage UGC Ad Maker (`fake-imessage-ugc-ad-maker.html`)
* **0–3 sec (Hook):** *"How big brands make viral iMessage TikTok ads in 30 seconds without CapCut..."*
* **3–12 sec:** Filmezi cum scrii 4 replici în studio, se animă punctele de typing + sunetul „pop”, și apare exportul 9:16.
* **12–16 sec (CTA):** *"Link in bio or Google `ia-codestudio.com` → Fake Chat UGC."*

### 2. 🔥 Hormozi Split-Screen Captions (`hormozi-captions-video-maker.html`)
* **0–3 sec:** *"Stop editing Hormozi captions manually for 2 hours..."*
* **3–12 sec:** Arăți ecranul Split-Screen Problem vs Solution cu subtitrările galbene animate cuvânt cu cuvânt.
* **12–16 sec:** *"Runs right in Chrome on `ia-codestudio.com`."*

### 3. 🍽️ Meniu QR + TV 3D Happy Hour pentru Restaurante (`restaurant-qr-menu-maker.html`)
* **0–3 sec:** *"Restaurants pay \$70/month for QR menus... you can build one + a 3D Happy Hour TV screen in 60 seconds."*
* **3–13 sec:** Arăți scanarea codului QR pe telefon + `Clock Ultra 3D` rulând pe ecran mare cu oferta de Happy Hour.
* **13–17 sec:** *"Try it free at `ia-codestudio.com`."*

### 4. 🎵 Beat Maker + Vocal FX + 3D Music Visualizer (`online-beat-maker-vocal-studio.html`)
* **0–3 sec:** *"No FL Studio? Watch me make a Trap beat + 3D neon music video inside Chrome..."*
* **3–14 sec:** Apeși 808 + hi-hats în `Cyber Creative Studio`, 3D-ul explodează pe bass în timp real!
* **14–18 sec:** *"Free to play on `ia-codestudio.com`."*

### 5. 🚀 21 Jocuri 3D direct în browser (`cyber-arcade/`)
* **0–3 sec:** *"Console-level 3D games in your phone browser with zero App Store download..."*
* **3–12 sec:** Filmezi telefonul pe birou jucând Cyber Racer / Cosmic Odyssey la 60 FPS.
* **12–16 sec:** *"`ia-codestudio.com/arcade/` — save this for later!"*

---

## 📈 Monitorizare Live (GA4 Activ + Google Search Console)

1. **Google Analytics 4 (`G-YVNWE5Q6KB`)** este acum activat oficial în `index.html` și `fr/index.html` (cu `anonymize_ip: true`). Verifică tab-ul **Realtime** imediat după fiecare postare.
2. **Viral Backlink Loop:** Fiecare arhivă ZIP descărcată de un utilizator Free din App Hub conține acum un badge discret **`⚡ Built with IA Code Studio`** cu link către `https://ia-codestudio.com/?ref=starter-badge` (utilizatorii Pro primesc export 100% White-Label fără badge!).
