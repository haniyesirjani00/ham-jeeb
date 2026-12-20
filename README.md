# هم‌جیب (Ham-jeeb): shared expenses for Haniye & Kaveh

A web app you install on Android. It's free and has no server. Both phones sync through a private repo in Haniye's GitHub. It works offline and catches up when the internet comes back. It starts empty.

## Setup (about 10 minutes)

**1. Data repo (private, Haniye's account)**
github.com → New repository → name it `ham-jeeb-data` → **Private** → tick *Add a README file* → Create.

**2. App repo (public) and Pages**
New repository → name it `ham-jeeb` → **Public** → *uploading an existing file* → drag in everything in this folder (including the `fonts` folder) → Commit.
Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)` → Save.
After a minute or two the app is live at `https://<username>.github.io/ham-jeeb/`.
Only code goes here; the money data stays in the private `ham-jeeb-data` repo.

**3. One token per phone (Haniye's account)**
Profile → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token:
- Name: `ham-jeeb-haniye` (then again for `ham-jeeb-kaveh`)
- Expiration: the longest offered
- Repository access: **Only select repositories** → `ham-jeeb-data`
- Repository permissions → **Contents: Read and write**
Copy each token right away. Treat it like a password. If a phone is lost, delete its token.

**4. On each phone**
Open the app link in Chrome → ⋮ → **Install app** → open هم‌جیب → pick who the phone belongs to → repo `<haniye-username>/ham-jeeb-data` → paste that phone's token → «وصل شو و شروع کن».

**5. Settings (once)**
Monthly rent, pocket money %, savings %, categories, theme and main colour.

## Daily use
- «خرج» / «درآمد» buttons add entries. An expense is paid by Haniye, by Kaveh, or personal (only visible on your own phone, in the «شخصی» tab).
- Bank SMS: long-press the SMS → Share → هم‌جیب, or use «از پیامک بانک پر کن» in the add panel. Rials are converted to toman.
- «این ماه»: rent share for each person, pocket money, savings, shared budget. «آمار»: categories, trend vs last month, daily spending, biggest expenses.

## Updates and data
Updating the app replaces only these files. Data lives on the phones and in `ham-jeeb-data/data.json`, whose full history GitHub keeps. Keep the app at the same address once they start using it.

## Credits
- Font: IRANSansX (FaNum) in `fonts/`, fallback Vazirmatn (OFL, see FONT-LICENSE.txt). IRANSansX is licensed: on a public Pages site the files can be downloaded, so make sure the license covers web use.
- Icons: Hugeicons free set (MIT). Colours: Atlassian design tokens.
