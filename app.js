// ============================================================
//  app.js — Rohan Networks Lead Capture + Brochure Download
//  Firebase Firestore + App Check (reCAPTCHA v3)
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { initializeAppCheck, ReCaptchaV3Provider }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check.js";

// ────────────────────────────────────────────────
//  🔑 RECAPTCHA v3 SITE KEY
//  Get from: google.com/recaptcha/admin/create
//  Type: Score based (v3), Domain: rohannetworks.com
// ────────────────────────────────────────────────
const RECAPTCHA_SITE_KEY = "6Ld_zxUtAAAAAPOIzn1IJ_76GEtdt1thnT6QVYLD";

// ────────────────────────────────────────────────
//  🔥 Firebase Config
// ────────────────────────────────────────────────
const firebaseConfig = {
  // apiKey:            "YOUR_API_KEY",
  // authDomain:        "YOUR_PROJECT_ID.firebaseapp.com",
  // projectId:         "YOUR_PROJECT_ID",
  // storageBucket:     "YOUR_PROJECT_ID.appspot.com",
  // messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  // appId:             "YOUR_APP_ID"

  apiKey: "AIzaSyDnIwmC2NJD36EfAPSdZ6c6dnYB_ZuULrE",
  authDomain: "rohannetworks-b54e9.firebaseapp.com",
  projectId: "rohannetworks-b54e9",
  storageBucket: "rohannetworks-b54e9.firebasestorage.app",
  messagingSenderId: "572657691351",
  appId: "1:572657691351:web:0cc6e4139a8202b3ac5e92"
};

// ────────────────────────────────────────────────
//  🗂️ Brochure PDF on Cloudflare R2
// ────────────────────────────────────────────────
const BROCHURE_URL = "https://hub.rohannetworks.com/landing-page/content/Rohan_Networks_Brochure_Phone-Number-9730538200.pdf";

// ────────────────────────────────────────────────
//  Init Firebase
// ────────────────────────────────────────────────
const app = initializeApp(firebaseConfig);

// ────────────────────────────────────────────────
//  Init App Check (must be before Firestore)
// ────────────────────────────────────────────────
initializeAppCheck(app, {
  provider: new ReCaptchaV3Provider(RECAPTCHA_SITE_KEY),
  isTokenAutoRefreshEnabled: true
});

const db = getFirestore(app);

// ────────────────────────────────────────────────
//  Expose submitLead() globally (called from HTML)
// ────────────────────────────────────────────────
window.submitLead = async function () {
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const btn = document.getElementById("submit-btn");
  const btnText = document.getElementById("btn-text");
  const spinner = document.getElementById("btn-spinner");

  // ── Validation ──
  if (!firstName || !lastName || !email || !phone) {
    showAlert("error", "Please fill in all fields.");
    return;
  }
  if (!isValidEmail(email)) {
    showAlert("error", "Please enter a valid email address.");
    return;
  }
  if (!isValidPhone(phone)) {
    showAlert("error", "Please enter a valid phone number.");
    return;
  }

  // ── Loading state ──
  btn.disabled = true;
  btnText.textContent = "Submitting…";
  spinner.classList.remove("hidden");
  hideAlert();

  try {
    // ── Save lead to Firestore ──
    await addDoc(collection(db, "leads"), {
      firstName,
      lastName,
      email,
      phone,
      submittedAt: serverTimestamp(),
      source: "rohannetworks-landing"
    });

    // ── Success ──
    showAlert("success", "✅ Thank you! Your brochure is downloading now.");
    resetForm();
    downloadBrochure();

  } catch (err) {
    console.error("Firestore error:", err);
    showAlert("error", "Something went wrong. Please try again.");
  } finally {
    btn.disabled = false;
    btnText.textContent = "Download Now";
    spinner.classList.add("hidden");
  }
};

// ── Download brochure PDF ──
function downloadBrochure() {
  const link = document.createElement("a");
  link.href = BROCHURE_URL;
  link.download = "Rohan-Networks-Brochure.pdf";
  link.target = "_blank";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ── Helpers ──
function showAlert(type, message) {
  const el = document.getElementById("form-alert");
  el.textContent = message;
  el.className = `form-alert ${type}`;
}

function hideAlert() {
  const el = document.getElementById("form-alert");
  el.className = "form-alert hidden";
}

function resetForm() {
  ["firstName", "lastName", "email", "phone"].forEach(id => {
    document.getElementById(id).value = "";
  });
}

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

function isValidPhone(val) {
  return /^[\d\s\+\-\(\)]{7,15}$/.test(val);
}