# CSNWEBS — Multi-Client Static Websites

This single GitHub repository hosts **multiple independent client websites** on GitHub Pages.
Each client gets its own folder and a unique, shareable URL — scalable to 50+ clients
with no build step.

## 🌐 Live URLs
| Page | URL |
|------|-----|
| Portfolio hub | https://mrswagatrathod.github.io/CSNWEBS/ |
| Client 1 — Kumar Karwa & Associates | https://mrswagatrathod.github.io/CSNWEBS/1/ |
| Client 2 — SPS Tax Consultants (एसपीएस टैक्स कंसल्टेंट्स) 5.0★ 46 reviews | https://mrswagatrathod.github.io/CSNWEBS/2/ |
| Client 3 — S.M. Puj & Co. | https://mrswagatrathod.github.io/CSNWEBS/3/ |
| Client 4 — SPS Tax Consultants – Premium Luxury (NEW) | https://mrswagatrathod.github.io/CSNWEBS/4/ |
| Client 5 — Truelixir Life Science – Natural Immunity Booster – 4.9★ (214) – Shendra MIDC (NEW) | https://mrswagatrathod.github.io/CSNWEBS/5/ |

## 📁 Folder structure
```
CSNWEBS/
├─ index.html          # Portfolio hub (auto-lists clients from clients.json)
├─ clients.json        # Manifest of all clients — source of truth for the hub
├─ README.md           # This file
├─ .nojekyll           # Disables Jekyll so every folder is served as static
├─ 1/                  # Client 1 — Kumar Karwa & Associates
│   └─ index.html      # (standalone site + its own assets if any)
├─ 2/                  # Client 2 — SPS Tax Consultants (premium single-file)
│   └─ index.html      # Luxury agency-grade static site
├─ 3/                  # Client 3 — S.M. Puj & Co.
├─ 4/                  # Client 4 — SPS Tax Consultants – Dadar West (5.0★) ← premium site accessible at /4/
│   └─ index.html      # Same luxury site with canonical /4/
├─ 5/                  # Client 5 — Truelixir Life Science – Natural Immunity Booster (NEW) – Shendra MIDC, Aurangabad
│   └─ index.html      # Premium Ayurvedic wellness single-file + SEO + 4.9★
├─ template/           # Starter kit — copy to create a new client
│   ├─ index.html
│   └─ assets/css/style.css
│   └─ assets/js/script.js
└─ 5/ … 6/ … 50+/      # Add as needed
```

## ➕ Add a new client (e.g. client N)
1. Create a folder at the repo root: `N/`.
2. Drop in a **complete standalone site**: `N/index.html` + `N/assets/…`.
   (Fastest: copy `template/` → `N/` and edit.)
3. Add an entry to **`clients.json`**:
   ```json
   {
     "id": "N",
     "name": "Business Name",
     "nameHi": "बिजनेस नाव",
     "tagline": "One-line description",
     "folder": "N",
     "phone": "098765 43210",
     "city": "City, State",
     "rating": "5.0",
     "reviews": 120
   }
   ```
4. Commit & push. The hub updates automatically — no rebuild config needed.

> Tip: `rating`/`reviews` are optional. Leave `rating` empty (`""`) and `reviews` `0`
> if unknown; the hub simply hides them.

## 🔄 Update an existing client
Edit the files inside that client's folder (e.g. `1/index.html`) and push.
GitHub Pages republishes on every push (usually within ~1 minute).

## 🛠 How the hub works
`index.html` fetches `clients.json` and renders a card per client with a direct
link to `N/`. If the JSON can't be fetched (e.g. opened from disk), it falls back
to a built-in list so the page never breaks.

## 📌 Notes
- `.nojekyll` ensures folders like `1/`, `2/` and `template/` are served exactly
  as written (Jekyll would otherwise ignore files/folders starting with `_`).
- Keep each client folder **fully self-contained** (all assets referenced
  relatively) so sites work no matter where they're served from.
