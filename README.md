# Rohan Networks — Landing Page
### Lead Capture + Brochure Download · Firebase Firestore + Cloudflare R2

---

## 📁 Files
```
rohannetworks-landing/
├── index.html   ← Landing page (Hello World hero + form)
├── style.css    ← Brand styles (dark purple / neon)
├── app.js       ← Firebase Firestore logic
└── README.md    ← This file
```

---

## 🔥 STEP 1 — Create Firebase Project

1. Go to https://console.firebase.google.com
2. Click **"Add project"** → name it (e.g. `rohannetworks`)
3. Disable Google Analytics (optional) → **Create project**
4. Click **"Web" icon** (`</>`) → Register app → copy the `firebaseConfig` object
5. Paste it into **`app.js`** replacing the placeholder values

---

## 🗄️ STEP 2 — Enable Firestore

1. In Firebase Console → **Build → Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (allows all reads/writes for 30 days)
4. Select your region (e.g. `asia-south1` for India) → Done

> ⚠️ Before going live, update Firestore Rules to restrict writes:
> ```
> rules_version = '2';
> service cloud.firestore {
>   match /databases/{database}/documents {
>     match /leads/{doc} {
>       allow create: if true;
>       allow read, update, delete: if false;
>     }
>   }
> }
> ```

---

## ☁️ STEP 3 — Upload Files to Cloudflare R2

### Create R2 Bucket
1. Cloudflare Dashboard → **R2 Object Storage** → **Create bucket**
2. Name it: `rohannetworks` → Create
3. Go to bucket → **Settings** → enable **"Public access"** (R2.dev subdomain)

### Upload your assets
Upload these files to your R2 bucket:
| File | Used for |
|------|----------|
| `logo.png` | Navbar logo (your R.Net logo) |
| `thumbnail.png` | Hero section image |
| `brochure.pdf` | The PDF users download |

### Get your public URL
After enabling public access, you'll get a URL like:
```
https://pub-xxxxxxxxxxxx.r2.dev
```

### Update the code
Replace `YOUR_R2_PUBLIC_URL` in these 3 places:

**`index.html`** line ~21:
```html
<img src="https://pub-xxxx.r2.dev/logo.png" .../>
```

**`index.html`** line ~39:
```html
<img src="https://pub-xxxx.r2.dev/thumbnail.png" .../>
```

**`app.js`** line ~18:
```js
const BROCHURE_URL = "https://pub-xxxx.r2.dev/brochure.pdf";
```

---

## 🚀 STEP 4 — Host the Landing Page on R2

Upload all 3 files (`index.html`, `style.css`, `app.js`) to the **same R2 bucket**.

### Enable Static Website Hosting
1. R2 bucket → **Settings** → **Static website hosting** → Enable
2. Set **Index document**: `index.html`

### Your live URL will be:
```
https://pub-xxxxxxxxxxxx.r2.dev/index.html
```
or just:
```
https://pub-xxxxxxxxxxxx.r2.dev
```

---

## 🌐 STEP 5 — Custom Domain (Later)

When ready:
1. Cloudflare Dashboard → R2 bucket → **Settings → Custom domains**
2. Add your domain (e.g. `rohannetworks.com`)
3. DNS is auto-configured since it's already on Cloudflare

---

## 📊 View Leads in Firebase

1. Firebase Console → **Firestore Database**
2. You'll see a `leads` collection with each submission:
   - `firstName`, `lastName`, `email`, `phone`
   - `submittedAt` (timestamp)
   - `source: "rohannetworks-landing"`

---

## 🛠️ Checklist

- [ ] Firebase project created
- [ ] `firebaseConfig` pasted into `app.js`
- [ ] Firestore database enabled (test mode)
- [ ] R2 bucket created with public access
- [ ] `logo.png` uploaded to R2
- [ ] `thumbnail.png` uploaded to R2
- [ ] `brochure.pdf` uploaded to R2
- [ ] R2 URLs updated in `index.html` and `app.js`
- [ ] All 3 files (`index.html`, `style.css`, `app.js`) uploaded to R2
- [ ] Static website hosting enabled on R2 bucket
- [ ] Page tested live ✅

---

**Rohan Ambike · Rohan Networks**
hello@rohannetworks.com · Pune, Maharashtra
