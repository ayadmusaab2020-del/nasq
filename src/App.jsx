import { useState, useMemo, useEffect } from "react";

/* ============== أيقونات مرسومة يدويًا (بدون أي مكتبة خارجية) ============== */
function Icon({ size = 18, color = "currentColor", fill = "none", strokeWidth = 2, style, children }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={style}>
      {children}
    </svg>
  );
}
function Plane(props) { return <Icon {...props} fill={props.color || "currentColor"} stroke="none"><path transform="translate(12 12) rotate(45) scale(0.3) translate(-50 -50)" d="M50 18 C53 18 55 24 55 30 L55 44 L82 60 L82 66 L55 58 L55 72 L64 79 L64 83 L50 79 L36 83 L36 79 L45 72 L45 58 L18 66 L18 60 L45 44 L45 30 C45 24 47 18 50 18 Z" /></Icon>; }
function Building2(props) { return <Icon {...props}><rect x="5" y="3" width="14" height="18" rx="1.5" /><path d="M9 8h1M14 8h1M9 12h1M14 12h1M9 16h1M14 16h1" /><path d="M9 21v-3h6v3" /></Icon>; }
function Globe(props) { return <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z" /></Icon>; }
function User(props) { return <Icon {...props}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4.5 5-6 8-6s6.5 1.5 8 6" /></Icon>; }
function Mail(props) { return <Icon {...props}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M4 6.5 12 13l8-6.5" /></Icon>; }
function Phone(props) { return <Icon {...props}><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></Icon>; }
function ChevronRight(props) { return <Icon {...props}><path d="M9 4l8 8-8 8" /></Icon>; }
function ChevronLeft(props) { return <Icon {...props}><path d="M15 4 7 12l8 8" /></Icon>; }
function Search(props) { return <Icon {...props}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></Icon>; }
function Minus(props) { return <Icon {...props}><path d="M5 12h14" /></Icon>; }
function Plus(props) { return <Icon {...props}><path d="M12 5v14M5 12h14" /></Icon>; }
function ArrowLeftRight(props) { return <Icon {...props}><path d="M3 8h13M12 4l4 4-4 4" /><path d="M21 16H8m5 4-4-4 4-4" /></Icon>; }
function Calendar(props) { return <Icon {...props}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></Icon>; }
function Star(props) { return <Icon {...props} fill={props.fill || "none"}><path d="M12 3l2.6 5.9 6.4.6-4.8 4.3 1.4 6.2L12 16.9 6.4 20l1.4-6.2-4.8-4.3 6.4-.6L12 3Z" /></Icon>; }
function CreditCard(props) { return <Icon {...props}><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M2.5 10h19" /><path d="M6 15h4" /></Icon>; }
function Wallet(props) { return <Icon {...props}><path d="M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v3" /><rect x="3" y="7" width="18" height="12" rx="2" /><circle cx="16" cy="13" r="1.4" /></Icon>; }
function CheckCircle2(props) { return <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.5 2.5L16 9.5" /></Icon>; }
function X(props) { return <Icon {...props}><path d="M5 5l14 14M19 5 5 19" /></Icon>; }
function MapPin(props) { return <Icon {...props}><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.3" /></Icon>; }
function HomeIcon(props) { return <Icon {...props}><path d="M4 11 12 4l8 7" /><path d="M6 10v10h12V10" /><path d="M10 20v-6h4v6" /></Icon>; }
function Briefcase(props) { return <Icon {...props}><rect x="3" y="8" width="18" height="12" rx="2" /><path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M3 13h18" /></Icon>; }
function Users(props) { return <Icon {...props}><circle cx="9" cy="8" r="3.2" /><path d="M3 20c.8-3.4 3.2-5 6-5s5.2 1.6 6 5" /><circle cx="17.5" cy="9" r="2.4" /><path d="M15.7 15.2c2.2.3 3.9 1.7 4.5 4.3" /></Icon>; }
function Clock(props) { return <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></Icon>; }
function Heart(props) { return <Icon {...props} fill={props.fill || "none"}><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></Icon>; }

import { initializeApp } from "firebase/app";
import {
  getAuth, RecaptchaVerifier, signInWithPhoneNumber,
  sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink,
} from "firebase/auth";

/* =========================================================================
   NASQ — الاتصال الحقيقي بـ Firebase (بريد Magic Link + جوال SMS OTP)
   شغّالة فقط بعد النشر على استضافة فعلية — لا تعمل داخل معاينة Claude
   لأن Firebase يحتاج تخزين المتصفح (localStorage/IndexedDB) وحزمة firebase
   غير متاحة داخل بيئة المعاينة هنا.
   ========================================================================= */
const firebaseConfig = {
  apiKey: "AIzaSyALUPQNgEv_xxSOSzmjVpkynph8I4-LKVo",
  authDomain: "nasq-cb21d.firebaseapp.com",
  projectId: "nasq-cb21d",
  storageBucket: "nasq-cb21d.firebasestorage.app",
  messagingSenderId: "137487163064",
  appId: "1:137487163064:web:1053d8b447762e37631e4d",
};
const firebaseApp = initializeApp(firebaseConfig);
const auth = getAuth(firebaseApp);

async function sendEmailOtpLink(email) {
  const redirectUrl = window.location.origin + window.location.pathname;
  await sendSignInLinkToEmail(auth, email, { url: redirectUrl, handleCodeInApp: true });
  window.localStorage.setItem("nasq_email_for_signin", email);
}
async function completeEmailSignInIfNeeded() {
  if (!isSignInWithEmailLink(auth, window.location.href)) return null;
  let email = window.localStorage.getItem("nasq_email_for_signin");
  if (!email) email = window.prompt("أدخل بريدك الإلكتروني لإكمال تسجيل الدخول");
  const result = await signInWithEmailLink(auth, email, window.location.href);
  window.localStorage.removeItem("nasq_email_for_signin");
  window.history.replaceState(null, "", redirectSafeUrl());
  return result.user;
}
function redirectSafeUrl() { return window.location.origin + window.location.pathname; }

let recaptchaVerifier = null;
let confirmationResult = null;
function setupRecaptcha(containerId) {
  if (recaptchaVerifier) return recaptchaVerifier;
  recaptchaVerifier = new RecaptchaVerifier(auth, containerId, { size: "invisible" });
  return recaptchaVerifier;
}
async function sendPhoneOtp(phoneNumberE164) {
  const verifier = setupRecaptcha("recaptcha-container");
  confirmationResult = await signInWithPhoneNumber(auth, phoneNumberE164, verifier);
}
async function confirmPhoneOtp(code) {
  if (!confirmationResult) throw new Error("لم يتم إرسال رمز بعد");
  const result = await confirmationResult.confirm(code);
  return result.user;
}

/* =========================================================================
   NASQ — بيانات الدول والمدن (تغطي كل دول العالم تقريبًا مع أبرز مدنها)
   ========================================================================= */
const COUNTRIES = [
  { a: "السعودية", e: "Saudi Arabia", ct: [{ a: "الرياض", e: "Riyadh", k: "RUH" }, { a: "جدة", e: "Jeddah", k: "JED" }, { a: "الدمام", e: "Dammam", k: "DMM" }, { a: "المدينة المنورة", e: "Madinah", k: "MED" }, { a: "مكة المكرمة", e: "Makkah", k: "MAK" }, { a: "أبها", e: "Abha", k: "AHB" }] },
  { a: "الإمارات العربية المتحدة", e: "United Arab Emirates", ct: [{ a: "دبي", e: "Dubai", k: "DXB" }, { a: "أبوظبي", e: "Abu Dhabi", k: "AUH" }, { a: "الشارقة", e: "Sharjah", k: "SHJ" }] },
  { a: "قطر", e: "Qatar", ct: [{ a: "الدوحة", e: "Doha", k: "DOH" }] },
  { a: "الكويت", e: "Kuwait", ct: [{ a: "مدينة الكويت", e: "Kuwait City", k: "KWI" }] },
  { a: "البحرين", e: "Bahrain", ct: [{ a: "المنامة", e: "Manama", k: "BAH" }] },
  { a: "عُمان", e: "Oman", ct: [{ a: "مسقط", e: "Muscat", k: "MCT" }, { a: "صلالة", e: "Salalah", k: "SLL" }] },
  { a: "اليمن", e: "Yemen", ct: [{ a: "صنعاء", e: "Sanaa", k: "SAH" }] },
  { a: "الأردن", e: "Jordan", ct: [{ a: "عمّان", e: "Amman", k: "AMM" }, { a: "العقبة", e: "Aqaba", k: "AQJ" }] },
  { a: "لبنان", e: "Lebanon", ct: [{ a: "بيروت", e: "Beirut", k: "BEY" }] },
  { a: "سوريا", e: "Syria", ct: [{ a: "دمشق", e: "Damascus", k: "DAM" }] },
  { a: "العراق", e: "Iraq", ct: [{ a: "بغداد", e: "Baghdad", k: "BGW" }, { a: "البصرة", e: "Basra", k: "BSR" }, { a: "أربيل", e: "Erbil", k: "EBL" }] },
  { a: "فلسطين", e: "Palestine", ct: [{ a: "القدس", e: "Jerusalem", k: "JRS" }] },
  { a: "تركيا", e: "Turkey", ct: [{ a: "إسطنبول", e: "Istanbul", k: "IST" }, { a: "أنقرة", e: "Ankara", k: "ESB" }, { a: "أنطاليا", e: "Antalya", k: "AYT" }] },
  { a: "إيران", e: "Iran", ct: [{ a: "طهران", e: "Tehran", k: "THR" }] },
  { a: "مصر", e: "Egypt", ct: [{ a: "القاهرة", e: "Cairo", k: "CAI" }, { a: "الإسكندرية", e: "Alexandria", k: "HBE" }, { a: "شرم الشيخ", e: "Sharm El Sheikh", k: "SSH" }, { a: "الغردقة", e: "Hurghada", k: "HRG" }, { a: "الأقصر", e: "Luxor", k: "LXR" }] },
  { a: "المغرب", e: "Morocco", ct: [{ a: "الدار البيضاء", e: "Casablanca", k: "CMN" }, { a: "مراكش", e: "Marrakesh", k: "RAK" }, { a: "الرباط", e: "Rabat", k: "RBA" }, { a: "طنجة", e: "Tangier", k: "TNG" }] },
  { a: "الجزائر", e: "Algeria", ct: [{ a: "الجزائر العاصمة", e: "Algiers", k: "ALG" }] },
  { a: "تونس", e: "Tunisia", ct: [{ a: "تونس العاصمة", e: "Tunis", k: "TUN" }] },
  { a: "ليبيا", e: "Libya", ct: [{ a: "طرابلس", e: "Tripoli", k: "TIP" }] },
  { a: "السودان", e: "Sudan", ct: [{ a: "الخرطوم", e: "Khartoum", k: "KRT" }] },
  { a: "الصومال", e: "Somalia", ct: [{ a: "مقديشو", e: "Mogadishu", k: "MGQ" }] },
  { a: "جيبوتي", e: "Djibouti", ct: [{ a: "جيبوتي", e: "Djibouti", k: "JIB" }] },
  { a: "موريتانيا", e: "Mauritania", ct: [{ a: "نواكشوط", e: "Nouakchott", k: "NKC" }] },
  { a: "الصين", e: "China", ct: [{ a: "بكين", e: "Beijing", k: "PEK" }, { a: "شنغهاي", e: "Shanghai", k: "PVG" }, { a: "قوانغتشو", e: "Guangzhou", k: "CAN" }, { a: "هونغ كونغ", e: "Hong Kong", k: "HKG" }, { a: "تشنغدو", e: "Chengdu", k: "CTU" }] },
  { a: "اليابان", e: "Japan", ct: [{ a: "طوكيو", e: "Tokyo", k: "HND" }, { a: "أوساكا", e: "Osaka", k: "KIX" }, { a: "سابورو", e: "Sapporo", k: "CTS" }] },
  { a: "كوريا الجنوبية", e: "South Korea", ct: [{ a: "سيول", e: "Seoul", k: "ICN" }, { a: "بوسان", e: "Busan", k: "PUS" }] },
  { a: "كوريا الشمالية", e: "North Korea", ct: [{ a: "بيونغ يانغ", e: "Pyongyang", k: "FNJ" }] },
  { a: "الهند", e: "India", ct: [{ a: "نيودلهي", e: "New Delhi", k: "DEL" }, { a: "مومباي", e: "Mumbai", k: "BOM" }, { a: "بنغالورو", e: "Bengaluru", k: "BLR" }, { a: "تشيناي", e: "Chennai", k: "MAA" }, { a: "حيدر آباد", e: "Hyderabad", k: "HYD" }, { a: "غوا", e: "Goa", k: "GOI" }] },
  { a: "باكستان", e: "Pakistan", ct: [{ a: "إسلام آباد", e: "Islamabad", k: "ISB" }, { a: "كراتشي", e: "Karachi", k: "KHI" }, { a: "لاهور", e: "Lahore", k: "LHE" }] },
  { a: "بنغلاديش", e: "Bangladesh", ct: [{ a: "دكا", e: "Dhaka", k: "DAC" }] },
  { a: "سريلانكا", e: "Sri Lanka", ct: [{ a: "كولومبو", e: "Colombo", k: "CMB" }] },
  { a: "نيبال", e: "Nepal", ct: [{ a: "كاتماندو", e: "Kathmandu", k: "KTM" }] },
  { a: "بوتان", e: "Bhutan", ct: [{ a: "بارو", e: "Paro", k: "PBH" }] },
  { a: "المالديف", e: "Maldives", ct: [{ a: "ماليه", e: "Malé", k: "MLE" }] },
  { a: "أفغانستان", e: "Afghanistan", ct: [{ a: "كابول", e: "Kabul", k: "KBL" }] },
  { a: "تايلاند", e: "Thailand", ct: [{ a: "بانكوك", e: "Bangkok", k: "BKK" }, { a: "بوكيت", e: "Phuket", k: "HKT" }, { a: "تشيانغ ماي", e: "Chiang Mai", k: "CNX" }] },
  { a: "فيتنام", e: "Vietnam", ct: [{ a: "هانوي", e: "Hanoi", k: "HAN" }, { a: "هو تشي منه", e: "Ho Chi Minh City", k: "SGN" }] },
  { a: "كمبوديا", e: "Cambodia", ct: [{ a: "بنوم بنه", e: "Phnom Penh", k: "PNH" }, { a: "سيام ريب", e: "Siem Reap", k: "REP" }] },
  { a: "لاوس", e: "Laos", ct: [{ a: "فيينتيان", e: "Vientiane", k: "VTE" }] },
  { a: "ميانمار", e: "Myanmar", ct: [{ a: "يانغون", e: "Yangon", k: "RGN" }] },
  { a: "ماليزيا", e: "Malaysia", ct: [{ a: "كوالالمبور", e: "Kuala Lumpur", k: "KUL" }, { a: "بينانغ", e: "Penang", k: "PEN" }, { a: "لنكاوي", e: "Langkawi", k: "LGK" }] },
  { a: "سنغافورة", e: "Singapore", ct: [{ a: "سنغافورة", e: "Singapore", k: "SIN" }] },
  { a: "إندونيسيا", e: "Indonesia", ct: [{ a: "جاكرتا", e: "Jakarta", k: "CGK" }, { a: "بالي", e: "Bali", k: "DPS" }, { a: "سورابايا", e: "Surabaya", k: "SUB" }] },
  { a: "الفلبين", e: "Philippines", ct: [{ a: "مانيلا", e: "Manila", k: "MNL" }, { a: "سيبو", e: "Cebu", k: "CEB" }] },
  { a: "بروناي", e: "Brunei", ct: [{ a: "بندر سري بكاوان", e: "Bandar Seri Begawan", k: "BWN" }] },
  { a: "تيمور الشرقية", e: "East Timor", ct: [{ a: "ديلي", e: "Dili", k: "DIL" }] },
  { a: "منغوليا", e: "Mongolia", ct: [{ a: "أولانباتار", e: "Ulaanbaatar", k: "ULN" }] },
  { a: "كازاخستان", e: "Kazakhstan", ct: [{ a: "ألماتي", e: "Almaty", k: "ALA" }, { a: "أستانا", e: "Astana", k: "NQZ" }] },
  { a: "أوزبكستان", e: "Uzbekistan", ct: [{ a: "طشقند", e: "Tashkent", k: "TAS" }, { a: "سمرقند", e: "Samarkand", k: "SKD" }] },
  { a: "تركمانستان", e: "Turkmenistan", ct: [{ a: "عشق آباد", e: "Ashgabat", k: "ASB" }] },
  { a: "طاجيكستان", e: "Tajikistan", ct: [{ a: "دوشنبي", e: "Dushanbe", k: "DYU" }] },
  { a: "قيرغيزستان", e: "Kyrgyzstan", ct: [{ a: "بيشكيك", e: "Bishkek", k: "FRU" }] },
  { a: "أذربيجان", e: "Azerbaijan", ct: [{ a: "باكو", e: "Baku", k: "GYD" }] },
  { a: "أرمينيا", e: "Armenia", ct: [{ a: "يريفان", e: "Yerevan", k: "EVN" }] },
  { a: "جورجيا", e: "Georgia", ct: [{ a: "تبليسي", e: "Tbilisi", k: "TBS" }, { a: "باتومي", e: "Batumi", k: "BUS" }] },
  { a: "المملكة المتحدة", e: "United Kingdom", ct: [{ a: "لندن", e: "London", k: "LHR" }, { a: "مانشستر", e: "Manchester", k: "MAN" }, { a: "إدنبرة", e: "Edinburgh", k: "EDI" }] },
  { a: "أيرلندا", e: "Ireland", ct: [{ a: "دبلن", e: "Dublin", k: "DUB" }] },
  { a: "فرنسا", e: "France", ct: [{ a: "باريس", e: "Paris", k: "CDG" }, { a: "نيس", e: "Nice", k: "NCE" }, { a: "ليون", e: "Lyon", k: "LYS" }, { a: "مرسيليا", e: "Marseille", k: "MRS" }] },
  { a: "ألمانيا", e: "Germany", ct: [{ a: "برلين", e: "Berlin", k: "BER" }, { a: "ميونخ", e: "Munich", k: "MUC" }, { a: "فرانكفورت", e: "Frankfurt", k: "FRA" }, { a: "هامبورغ", e: "Hamburg", k: "HAM" }] },
  { a: "هولندا", e: "Netherlands", ct: [{ a: "أمستردام", e: "Amsterdam", k: "AMS" }] },
  { a: "بلجيكا", e: "Belgium", ct: [{ a: "بروكسل", e: "Brussels", k: "BRU" }] },
  { a: "لوكسمبورغ", e: "Luxembourg", ct: [{ a: "لوكسمبورغ", e: "Luxembourg", k: "LUX" }] },
  { a: "سويسرا", e: "Switzerland", ct: [{ a: "زيورخ", e: "Zurich", k: "ZRH" }, { a: "جنيف", e: "Geneva", k: "GVA" }] },
  { a: "النمسا", e: "Austria", ct: [{ a: "فيينا", e: "Vienna", k: "VIE" }, { a: "سالزبورغ", e: "Salzburg", k: "SZG" }] },
  { a: "إسبانيا", e: "Spain", ct: [{ a: "مدريد", e: "Madrid", k: "MAD" }, { a: "برشلونة", e: "Barcelona", k: "BCN" }, { a: "إشبيلية", e: "Seville", k: "SVQ" }, { a: "مالقة", e: "Málaga", k: "AGP" }] },
  { a: "البرتغال", e: "Portugal", ct: [{ a: "لشبونة", e: "Lisbon", k: "LIS" }, { a: "بورتو", e: "Porto", k: "OPO" }] },
  { a: "إيطاليا", e: "Italy", ct: [{ a: "روما", e: "Rome", k: "FCO" }, { a: "ميلانو", e: "Milan", k: "MXP" }, { a: "البندقية", e: "Venice", k: "VCE" }, { a: "فلورنسا", e: "Florence", k: "FLR" }] },
  { a: "الفاتيكان", e: "Vatican City", ct: [{ a: "الفاتيكان", e: "Vatican City", k: "FCO" }] },
  { a: "سان مارينو", e: "San Marino", ct: [{ a: "سان مارينو", e: "San Marino", k: "RMI" }] },
  { a: "اليونان", e: "Greece", ct: [{ a: "أثينا", e: "Athens", k: "ATH" }, { a: "سانتوريني", e: "Santorini", k: "JTR" }, { a: "ميكونوس", e: "Mykonos", k: "JMK" }] },
  { a: "قبرص", e: "Cyprus", ct: [{ a: "لارنكا", e: "Larnaca", k: "LCA" }] },
  { a: "مالطا", e: "Malta", ct: [{ a: "فاليتا", e: "Valletta", k: "MLA" }] },
  { a: "بولندا", e: "Poland", ct: [{ a: "وارسو", e: "Warsaw", k: "WAW" }, { a: "كراكوف", e: "Krakow", k: "KRK" }] },
  { a: "التشيك", e: "Czech Republic", ct: [{ a: "براغ", e: "Prague", k: "PRG" }] },
  { a: "سلوفاكيا", e: "Slovakia", ct: [{ a: "براتيسلافا", e: "Bratislava", k: "BTS" }] },
  { a: "المجر", e: "Hungary", ct: [{ a: "بودابست", e: "Budapest", k: "BUD" }] },
  { a: "رومانيا", e: "Romania", ct: [{ a: "بوخارست", e: "Bucharest", k: "OTP" }] },
  { a: "بلغاريا", e: "Bulgaria", ct: [{ a: "صوفيا", e: "Sofia", k: "SOF" }] },
  { a: "كرواتيا", e: "Croatia", ct: [{ a: "زغرب", e: "Zagreb", k: "ZAG" }, { a: "دوبروفنيك", e: "Dubrovnik", k: "DBV" }, { a: "سبليت", e: "Split", k: "SPU" }] },
  { a: "سلوفينيا", e: "Slovenia", ct: [{ a: "ليوبليانا", e: "Ljubljana", k: "LJU" }] },
  { a: "البوسنة والهرسك", e: "Bosnia and Herzegovina", ct: [{ a: "سراييفو", e: "Sarajevo", k: "SJJ" }] },
  { a: "صربيا", e: "Serbia", ct: [{ a: "بلغراد", e: "Belgrade", k: "BEG" }] },
  { a: "الجبل الأسود", e: "Montenegro", ct: [{ a: "بودغوريتسا", e: "Podgorica", k: "TGD" }] },
  { a: "مقدونيا الشمالية", e: "North Macedonia", ct: [{ a: "سكوبيه", e: "Skopje", k: "SKP" }] },
  { a: "ألبانيا", e: "Albania", ct: [{ a: "تيرانا", e: "Tirana", k: "TIA" }] },
  { a: "كوسوفو", e: "Kosovo", ct: [{ a: "بريشتينا", e: "Pristina", k: "PRN" }] },
  { a: "مولدوفا", e: "Moldova", ct: [{ a: "كيشيناو", e: "Chișinău", k: "KIV" }] },
  { a: "أوكرانيا", e: "Ukraine", ct: [{ a: "كييف", e: "Kyiv", k: "KBP" }] },
  { a: "بيلاروسيا", e: "Belarus", ct: [{ a: "مينسك", e: "Minsk", k: "MSQ" }] },
  { a: "روسيا", e: "Russia", ct: [{ a: "موسكو", e: "Moscow", k: "SVO" }, { a: "سان بطرسبرغ", e: "Saint Petersburg", k: "LED" }] },
  { a: "ليتوانيا", e: "Lithuania", ct: [{ a: "فيلنيوس", e: "Vilnius", k: "VNO" }] },
  { a: "لاتفيا", e: "Latvia", ct: [{ a: "ريغا", e: "Riga", k: "RIX" }] },
  { a: "إستونيا", e: "Estonia", ct: [{ a: "تالين", e: "Tallinn", k: "TLL" }] },
  { a: "فنلندا", e: "Finland", ct: [{ a: "هلسنكي", e: "Helsinki", k: "HEL" }] },
  { a: "السويد", e: "Sweden", ct: [{ a: "ستوكهولم", e: "Stockholm", k: "ARN" }] },
  { a: "النرويج", e: "Norway", ct: [{ a: "أوسلو", e: "Oslo", k: "OSL" }] },
  { a: "الدنمارك", e: "Denmark", ct: [{ a: "كوبنهاغن", e: "Copenhagen", k: "CPH" }] },
  { a: "آيسلندا", e: "Iceland", ct: [{ a: "ريكيافيك", e: "Reykjavík", k: "KEF" }] },
  { a: "أندورا", e: "Andorra", ct: [{ a: "أندورا لا فيلا", e: "Andorra la Vella", k: "BCN" }] },
  { a: "موناكو", e: "Monaco", ct: [{ a: "موناكو", e: "Monaco", k: "NCE" }] },
  { a: "ليختنشتاين", e: "Liechtenstein", ct: [{ a: "فادوز", e: "Vaduz", k: "ZRH" }] },
  { a: "نيجيريا", e: "Nigeria", ct: [{ a: "لاغوس", e: "Lagos", k: "LOS" }, { a: "أبوجا", e: "Abuja", k: "ABV" }] },
  { a: "غانا", e: "Ghana", ct: [{ a: "أكرا", e: "Accra", k: "ACC" }] },
  { a: "ساحل العاج", e: "Ivory Coast", ct: [{ a: "أبيدجان", e: "Abidjan", k: "ABJ" }] },
  { a: "السنغال", e: "Senegal", ct: [{ a: "داكار", e: "Dakar", k: "DSS" }] },
  { a: "مالي", e: "Mali", ct: [{ a: "باماكو", e: "Bamako", k: "BKO" }] },
  { a: "النيجر", e: "Niger", ct: [{ a: "نيامي", e: "Niamey", k: "NIM" }] },
  { a: "تشاد", e: "Chad", ct: [{ a: "إنجامينا", e: "N'Djamena", k: "NDJ" }] },
  { a: "الكاميرون", e: "Cameroon", ct: [{ a: "ياوندي", e: "Yaoundé", k: "NSI" }, { a: "دوالا", e: "Douala", k: "DLA" }] },
  { a: "جمهورية أفريقيا الوسطى", e: "Central African Republic", ct: [{ a: "بانغي", e: "Bangui", k: "BGF" }] },
  { a: "الغابون", e: "Gabon", ct: [{ a: "ليبرفيل", e: "Libreville", k: "LBV" }] },
  { a: "الكونغو", e: "Congo", ct: [{ a: "برازافيل", e: "Brazzaville", k: "BZV" }] },
  { a: "جمهورية الكونغو الديمقراطية", e: "DR Congo", ct: [{ a: "كينشاسا", e: "Kinshasa", k: "FIH" }] },
  { a: "أنغولا", e: "Angola", ct: [{ a: "لواندا", e: "Luanda", k: "LAD" }] },
  { a: "زامبيا", e: "Zambia", ct: [{ a: "لوساكا", e: "Lusaka", k: "LUN" }] },
  { a: "زيمبابوي", e: "Zimbabwe", ct: [{ a: "هراري", e: "Harare", k: "HRE" }, { a: "فيكتوريا فولز", e: "Victoria Falls", k: "VFA" }] },
  { a: "موزمبيق", e: "Mozambique", ct: [{ a: "مابوتو", e: "Maputo", k: "MPM" }] },
  { a: "مالاوي", e: "Malawi", ct: [{ a: "ليلونغوي", e: "Lilongwe", k: "LLW" }] },
  { a: "تنزانيا", e: "Tanzania", ct: [{ a: "دار السلام", e: "Dar es Salaam", k: "DAR" }, { a: "زنجبار", e: "Zanzibar", k: "ZNZ" }] },
  { a: "كينيا", e: "Kenya", ct: [{ a: "نيروبي", e: "Nairobi", k: "NBO" }, { a: "مومباسا", e: "Mombasa", k: "MBA" }] },
  { a: "أوغندا", e: "Uganda", ct: [{ a: "كمبالا", e: "Kampala", k: "EBB" }] },
  { a: "رواندا", e: "Rwanda", ct: [{ a: "كيغالي", e: "Kigali", k: "KGL" }] },
  { a: "بوروندي", e: "Burundi", ct: [{ a: "بوجومبورا", e: "Bujumbura", k: "BJM" }] },
  { a: "إثيوبيا", e: "Ethiopia", ct: [{ a: "أديس أبابا", e: "Addis Ababa", k: "ADD" }] },
  { a: "إريتريا", e: "Eritrea", ct: [{ a: "أسمرا", e: "Asmara", k: "ASM" }] },
  { a: "جنوب أفريقيا", e: "South Africa", ct: [{ a: "جوهانسبرغ", e: "Johannesburg", k: "JNB" }, { a: "كيب تاون", e: "Cape Town", k: "CPT" }, { a: "ديربان", e: "Durban", k: "DUR" }] },
  { a: "ناميبيا", e: "Namibia", ct: [{ a: "ويندهوك", e: "Windhoek", k: "WDH" }] },
  { a: "بوتسوانا", e: "Botswana", ct: [{ a: "غابورون", e: "Gaborone", k: "GBE" }] },
  { a: "ليسوتو", e: "Lesotho", ct: [{ a: "ماسيرو", e: "Maseru", k: "MSU" }] },
  { a: "إسواتيني", e: "Eswatini", ct: [{ a: "مبابان", e: "Mbabane", k: "SHO" }] },
  { a: "مدغشقر", e: "Madagascar", ct: [{ a: "أنتاناناريفو", e: "Antananarivo", k: "TNR" }] },
  { a: "موريشيوس", e: "Mauritius", ct: [{ a: "بورت لويس", e: "Port Louis", k: "MRU" }] },
  { a: "سيشل", e: "Seychelles", ct: [{ a: "فيكتوريا", e: "Victoria", k: "SEZ" }] },
  { a: "جزر القمر", e: "Comoros", ct: [{ a: "موروني", e: "Moroni", k: "HAH" }] },
  { a: "الرأس الأخضر", e: "Cape Verde", ct: [{ a: "برايا", e: "Praia", k: "RAI" }] },
  { a: "غينيا", e: "Guinea", ct: [{ a: "كوناكري", e: "Conakry", k: "CKY" }] },
  { a: "غينيا بيساو", e: "Guinea-Bissau", ct: [{ a: "بيساو", e: "Bissau", k: "OXB" }] },
  { a: "سيراليون", e: "Sierra Leone", ct: [{ a: "فريتاون", e: "Freetown", k: "FNA" }] },
  { a: "ليبيريا", e: "Liberia", ct: [{ a: "مونروفيا", e: "Monrovia", k: "ROB" }] },
  { a: "توغو", e: "Togo", ct: [{ a: "لومي", e: "Lomé", k: "LFW" }] },
  { a: "بنين", e: "Benin", ct: [{ a: "كوتونو", e: "Cotonou", k: "COO" }] },
  { a: "بوركينا فاسو", e: "Burkina Faso", ct: [{ a: "واغادوغو", e: "Ouagadougou", k: "OUA" }] },
  { a: "غامبيا", e: "Gambia", ct: [{ a: "بانجول", e: "Banjul", k: "BJL" }] },
  { a: "غينيا الاستوائية", e: "Equatorial Guinea", ct: [{ a: "مالابو", e: "Malabo", k: "SSG" }] },
  { a: "ساو تومي وبرينسيبي", e: "São Tomé and Príncipe", ct: [{ a: "ساو تومي", e: "São Tomé", k: "TMS" }] },
  { a: "جنوب السودان", e: "South Sudan", ct: [{ a: "جوبا", e: "Juba", k: "JUB" }] },
  { a: "الولايات المتحدة", e: "United States", ct: [{ a: "نيويورك", e: "New York", k: "JFK" }, { a: "لوس أنجلوس", e: "Los Angeles", k: "LAX" }, { a: "شيكاغو", e: "Chicago", k: "ORD" }, { a: "ميامي", e: "Miami", k: "MIA" }, { a: "سان فرانسيسكو", e: "San Francisco", k: "SFO" }, { a: "لاس فيغاس", e: "Las Vegas", k: "LAS" }, { a: "واشنطن", e: "Washington DC", k: "IAD" }, { a: "أورلاندو", e: "Orlando", k: "MCO" }, { a: "بوسطن", e: "Boston", k: "BOS" }, { a: "سياتل", e: "Seattle", k: "SEA" }] },
  { a: "كندا", e: "Canada", ct: [{ a: "تورونتو", e: "Toronto", k: "YYZ" }, { a: "فانكوفر", e: "Vancouver", k: "YVR" }, { a: "مونتريال", e: "Montreal", k: "YUL" }] },
  { a: "المكسيك", e: "Mexico", ct: [{ a: "مكسيكو سيتي", e: "Mexico City", k: "MEX" }, { a: "كانكون", e: "Cancún", k: "CUN" }, { a: "غوادالاخارا", e: "Guadalajara", k: "GDL" }] },
  { a: "غواتيمالا", e: "Guatemala", ct: [{ a: "مدينة غواتيمالا", e: "Guatemala City", k: "GUA" }] },
  { a: "بليز", e: "Belize", ct: [{ a: "مدينة بليز", e: "Belize City", k: "BZE" }] },
  { a: "هندوراس", e: "Honduras", ct: [{ a: "تيغوسيغالبا", e: "Tegucigalpa", k: "TGU" }] },
  { a: "السلفادور", e: "El Salvador", ct: [{ a: "سان سلفادور", e: "San Salvador", k: "SAL" }] },
  { a: "نيكاراغوا", e: "Nicaragua", ct: [{ a: "ماناغوا", e: "Managua", k: "MGA" }] },
  { a: "كوستاريكا", e: "Costa Rica", ct: [{ a: "سان خوسيه", e: "San José", k: "SJO" }] },
  { a: "بنما", e: "Panama", ct: [{ a: "مدينة بنما", e: "Panama City", k: "PTY" }] },
  { a: "كوبا", e: "Cuba", ct: [{ a: "هافانا", e: "Havana", k: "HAV" }] },
  { a: "جامايكا", e: "Jamaica", ct: [{ a: "كينغستون", e: "Kingston", k: "KIN" }, { a: "مونتيغو باي", e: "Montego Bay", k: "MBJ" }] },
  { a: "هايتي", e: "Haiti", ct: [{ a: "بورت أو برنس", e: "Port-au-Prince", k: "PAP" }] },
  { a: "جمهورية الدومينيكان", e: "Dominican Republic", ct: [{ a: "سانتو دومينغو", e: "Santo Domingo", k: "SDQ" }, { a: "بونتا كانا", e: "Punta Cana", k: "PUJ" }] },
  { a: "الباهاما", e: "Bahamas", ct: [{ a: "ناسو", e: "Nassau", k: "NAS" }] },
  { a: "بربادوس", e: "Barbados", ct: [{ a: "بريدجتاون", e: "Bridgetown", k: "BGI" }] },
  { a: "ترينيداد وتوباغو", e: "Trinidad and Tobago", ct: [{ a: "بورت أوف سبين", e: "Port of Spain", k: "POS" }] },
  { a: "كولومبيا", e: "Colombia", ct: [{ a: "بوغوتا", e: "Bogotá", k: "BOG" }, { a: "كارتاخينا", e: "Cartagena", k: "CTG" }, { a: "ميديلين", e: "Medellín", k: "MDE" }] },
  { a: "فنزويلا", e: "Venezuela", ct: [{ a: "كاراكاس", e: "Caracas", k: "CCS" }] },
  { a: "غيانا", e: "Guyana", ct: [{ a: "جورجتاون", e: "Georgetown", k: "GEO" }] },
  { a: "سورينام", e: "Suriname", ct: [{ a: "باراماريبو", e: "Paramaribo", k: "PBM" }] },
  { a: "الإكوادور", e: "Ecuador", ct: [{ a: "كيتو", e: "Quito", k: "UIO" }, { a: "غواياكيل", e: "Guayaquil", k: "GYE" }] },
  { a: "بيرو", e: "Peru", ct: [{ a: "ليما", e: "Lima", k: "LIM" }, { a: "كوسكو", e: "Cusco", k: "CUZ" }] },
  { a: "بوليفيا", e: "Bolivia", ct: [{ a: "لاباز", e: "La Paz", k: "LPB" }] },
  { a: "البرازيل", e: "Brazil", ct: [{ a: "ساو باولو", e: "São Paulo", k: "GRU" }, { a: "ريو دي جانيرو", e: "Rio de Janeiro", k: "GIG" }, { a: "برازيليا", e: "Brasília", k: "BSB" }] },
  { a: "باراغواي", e: "Paraguay", ct: [{ a: "أسونسيون", e: "Asunción", k: "ASU" }] },
  { a: "الأوروغواي", e: "Uruguay", ct: [{ a: "مونتيفيديو", e: "Montevideo", k: "MVD" }] },
  { a: "تشيلي", e: "Chile", ct: [{ a: "سانتياغو", e: "Santiago", k: "SCL" }] },
  { a: "الأرجنتين", e: "Argentina", ct: [{ a: "بوينس آيرس", e: "Buenos Aires", k: "EZE" }] },
  { a: "أستراليا", e: "Australia", ct: [{ a: "سيدني", e: "Sydney", k: "SYD" }, { a: "ملبورن", e: "Melbourne", k: "MEL" }, { a: "بريزبن", e: "Brisbane", k: "BNE" }, { a: "بيرث", e: "Perth", k: "PER" }] },
  { a: "نيوزيلندا", e: "New Zealand", ct: [{ a: "أوكلاند", e: "Auckland", k: "AKL" }, { a: "كوينزتاون", e: "Queenstown", k: "ZQN" }] },
  { a: "فيجي", e: "Fiji", ct: [{ a: "نادي", e: "Nadi", k: "NAN" }] },
  { a: "بابوا غينيا الجديدة", e: "Papua New Guinea", ct: [{ a: "بورت مورسبي", e: "Port Moresby", k: "POM" }] },
  { a: "جزر سليمان", e: "Solomon Islands", ct: [{ a: "هونيارا", e: "Honiara", k: "HIR" }] },
  { a: "فانواتو", e: "Vanuatu", ct: [{ a: "بورت فيلا", e: "Port Vila", k: "VLI" }] },
  { a: "ساموا", e: "Samoa", ct: [{ a: "آبيا", e: "Apia", k: "APW" }] },
  { a: "تونغا", e: "Tonga", ct: [{ a: "نوكوألوفا", e: "Nukuʻalofa", k: "TBU" }] },
  { a: "كيريباتي", e: "Kiribati", ct: [{ a: "تاراوا", e: "Tarawa", k: "TRW" }] },
  { a: "بالاو", e: "Palau", ct: [{ a: "كورور", e: "Koror", k: "ROR" }] },
  { a: "ميكرونيسيا", e: "Micronesia", ct: [{ a: "باليكير", e: "Palikir", k: "PNI" }] },
  { a: "جزر مارشال", e: "Marshall Islands", ct: [{ a: "ماجورو", e: "Majuro", k: "MAJ" }] },
  { a: "ناورو", e: "Nauru", ct: [{ a: "يارن", e: "Yaren", k: "INU" }] },
  { a: "توفالو", e: "Tuvalu", ct: [{ a: "فونافوتي", e: "Funafuti", k: "FUN" }] },
];
const FLAT_CITIES = COUNTRIES.flatMap((c) => c.ct.map((city) => ({ ...city, country: c.a, countryEn: c.e })));

const LANGUAGES = [
  { code: "ar", a: "العربية", e: "Arabic", full: true }, { code: "en", a: "الإنجليزية", e: "English", full: true },
  { code: "fr", a: "الفرنسية", e: "French" }, { code: "es", a: "الإسبانية", e: "Spanish" }, { code: "de", a: "الألمانية", e: "German" },
  { code: "it", a: "الإيطالية", e: "Italian" }, { code: "pt", a: "البرتغالية", e: "Portuguese" }, { code: "ru", a: "الروسية", e: "Russian" },
  { code: "tr", a: "التركية", e: "Turkish" }, { code: "fa", a: "الفارسية", e: "Persian" }, { code: "ur", a: "الأردية", e: "Urdu" },
  { code: "hi", a: "الهندية", e: "Hindi" }, { code: "bn", a: "البنغالية", e: "Bengali" }, { code: "zh", a: "الصينية", e: "Chinese" },
  { code: "ja", a: "اليابانية", e: "Japanese" }, { code: "ko", a: "الكورية", e: "Korean" }, { code: "vi", a: "الفيتنامية", e: "Vietnamese" },
  { code: "th", a: "التايلاندية", e: "Thai" }, { code: "id", a: "الإندونيسية", e: "Indonesian" }, { code: "ms", a: "الملايو", e: "Malay" },
  { code: "tl", a: "الفلبينية", e: "Filipino" }, { code: "sw", a: "السواحيلية", e: "Swahili" }, { code: "ha", a: "الهوسا", e: "Hausa" },
  { code: "am", a: "الأمهرية", e: "Amharic" }, { code: "so", a: "الصومالية", e: "Somali" }, { code: "he", a: "العبرية", e: "Hebrew" },
  { code: "el", a: "اليونانية", e: "Greek" }, { code: "pl", a: "البولندية", e: "Polish" }, { code: "cs", a: "التشيكية", e: "Czech" },
  { code: "sk", a: "السلوفاكية", e: "Slovak" }, { code: "hu", a: "المجرية", e: "Hungarian" }, { code: "ro", a: "الرومانية", e: "Romanian" },
  { code: "bg", a: "البلغارية", e: "Bulgarian" }, { code: "uk", a: "الأوكرانية", e: "Ukrainian" }, { code: "nl", a: "الهولندية", e: "Dutch" },
  { code: "sv", a: "السويدية", e: "Swedish" }, { code: "no", a: "النرويجية", e: "Norwegian" }, { code: "da", a: "الدنماركية", e: "Danish" },
  { code: "fi", a: "الفنلندية", e: "Finnish" }, { code: "is", a: "الآيسلندية", e: "Icelandic" }, { code: "sr", a: "الصربية", e: "Serbian" },
  { code: "hr", a: "الكرواتية", e: "Croatian" }, { code: "bs", a: "البوسنية", e: "Bosnian" }, { code: "sq", a: "الألبانية", e: "Albanian" },
  { code: "ka", a: "الجورجية", e: "Georgian" }, { code: "hy", a: "الأرمنية", e: "Armenian" }, { code: "az", a: "الأذربيجانية", e: "Azerbaijani" },
  { code: "kk", a: "الكازاخية", e: "Kazakh" }, { code: "uz", a: "الأوزبكية", e: "Uzbek" }, { code: "ps", a: "البشتو", e: "Pashto" },
  { code: "ku", a: "الكردية", e: "Kurdish" }, { code: "pa", a: "البنجابية", e: "Punjabi" }, { code: "ta", a: "التاميلية", e: "Tamil" },
  { code: "te", a: "التيلوغوية", e: "Telugu" }, { code: "mr", a: "الماراثية", e: "Marathi" }, { code: "gu", a: "الغوجراتية", e: "Gujarati" },
  { code: "ne", a: "النيبالية", e: "Nepali" }, { code: "si", a: "السنهالية", e: "Sinhala" }, { code: "my", a: "البورمية", e: "Burmese" },
  { code: "km", a: "الخميرية", e: "Khmer" }, { code: "lo", a: "اللاوية", e: "Lao" }, { code: "mn", a: "المنغولية", e: "Mongolian" },
  { code: "zu", a: "الزولو", e: "Zulu" }, { code: "yo", a: "اليوروبا", e: "Yoruba" }, { code: "ig", a: "الإيغبو", e: "Igbo" },
  { code: "af", a: "الأفريكانية", e: "Afrikaans" }, { code: "ca", a: "الكتالانية", e: "Catalan" }, { code: "eu", a: "الباسكية", e: "Basque" },
];

/* =========================================================================
   الترجمات
   ========================================================================= */
const T = {
  ar: {
    tagline: "احجز رحلتك، بلا تعقيد", getStarted: "ابدأ الآن",
    loginTitle: "تسجيل الدخول", loginSub: "سجّل الدخول لمتابعة حجزك",
    emailTab: "البريد الإلكتروني", phoneTab: "رقم الجوال",
    emailPlaceholder: "name@example.com", phonePlaceholder: "5XXXXXXXX",
    continueBtn: "متابعة", otpTitle: "أدخل رمز التحقق", otpSub: "أرسلنا رمزًا مكوّنًا من 6 أرقام إلى",
    verifyBtn: "تأكيد", resend: "إعادة إرسال الرمز",
    flightsTab: "طيران", hotelsTab: "فنادق",
    oneWay: "ذهاب فقط", roundTrip: "ذهاب وعودة",
    from: "من", to: "إلى", swap: "تبديل",
    departDate: "تاريخ المغادرة", returnDate: "تاريخ العودة",
    checkIn: "تاريخ الوصول", checkOut: "تاريخ المغادرة",
    passengers: "المسافرون", travelers: "المسافرون",
    adults: "بالغون", children: "أطفال", infants: "رضّع",
    adultsSub: "١٢ سنة فأكثر", childrenSub: "من ٢ إلى ١١ سنة", infantsSub: "أقل من سنتين",
    rooms: "الغرف",
    searchFlights: "ابحث عن رحلات", searchHotels: "ابحث عن فنادق",
    selectCity: "اختر المدينة", searchCityPlaceholder: "ابحث عن مدينة أو دولة",
    noResults: "لا توجد نتائج مطابقة",
    done: "تم", apply: "تطبيق",
    selectLanguage: "اختر اللغة", languageNote: "الترجمة الكاملة متاحة حاليًا بالعربية والإنجليزية، وبقية اللغات قادمة قريبًا",
    resultsTitleFlights: "الرحلات المتاحة", resultsTitleHotels: "الفنادق المتاحة",
    perNight: "لليلة الواحدة", direct: "رحلة مباشرة", choose: "اختيار", book: "احجز",
    paymentTitle: "الدفع", cardNumber: "رقم البطاقة", expiry: "الانتهاء", cvv: "CVV",
    nameOnCard: "الاسم على البطاقة", payWith: "الدفع باستخدام بطاقة", orPayWith: "أو ادفع باستخدام",
    payNow: "ادفع الآن", applePay: "Apple Pay", googlePay: "Google Pay",
    bookingConfirmed: "تم تأكيد الحجز!", confirmationSub: "أرسلنا تفاصيل حجزك إلى بريدك الإلكتروني",
    bookingRef: "رقم الحجز", backHome: "العودة للرئيسية",
    home: "الرئيسية", myTrips: "رحلاتي", profile: "حسابي",
    summary: "ملخص الحجز", total: "الإجمالي", guest: "نزيل", night: "ليلة",
    priceFrom: "يبدأ من",
  },
  en: {
    tagline: "Book your trip, without the hassle", getStarted: "Get started",
    loginTitle: "Log in", loginSub: "Log in to continue your booking",
    emailTab: "Email", phoneTab: "Phone number",
    emailPlaceholder: "name@example.com", phonePlaceholder: "5XXXXXXXX",
    continueBtn: "Continue", otpTitle: "Enter verification code", otpSub: "We sent a 6-digit code to",
    verifyBtn: "Verify", resend: "Resend code",
    flightsTab: "Flights", hotelsTab: "Hotels",
    oneWay: "One way", roundTrip: "Round trip",
    from: "From", to: "To", swap: "Swap",
    departDate: "Departure date", returnDate: "Return date",
    checkIn: "Check-in", checkOut: "Check-out",
    passengers: "Passengers", travelers: "Travelers",
    adults: "Adults", children: "Children", infants: "Infants",
    adultsSub: "Age 12+", childrenSub: "Age 2–11", infantsSub: "Under 2",
    rooms: "Rooms",
    searchFlights: "Search flights", searchHotels: "Search hotels",
    selectCity: "Select city", searchCityPlaceholder: "Search city or country",
    noResults: "No matching results",
    done: "Done", apply: "Apply",
    selectLanguage: "Select language", languageNote: "Full translation is currently available in Arabic and English — more languages are coming soon",
    resultsTitleFlights: "Available flights", resultsTitleHotels: "Available hotels",
    perNight: "per night", direct: "Direct flight", choose: "Select", book: "Book",
    paymentTitle: "Payment", cardNumber: "Card number", expiry: "Expiry", cvv: "CVV",
    nameOnCard: "Name on card", payWith: "Pay with card", orPayWith: "Or pay with",
    payNow: "Pay now", applePay: "Apple Pay", googlePay: "Google Pay",
    bookingConfirmed: "Booking confirmed!", confirmationSub: "We sent your booking details to your email",
    bookingRef: "Booking reference", backHome: "Back to home",
    home: "Home", myTrips: "My trips", profile: "Profile",
    summary: "Booking summary", total: "Total", guest: "guest", night: "night",
    priceFrom: "From",
  },
};

const COLORS = { ink: "#17140F", inkSoft: "#4A4433", parchment: "#EFE6D0", parchmentDeep: "#E2D3AC", tan: "#C7B78E", white: "#FFFFFF" };

/* =========================================================================
   شعار NASQ
   ========================================================================= */
const SPLASH_SRC = "data:image/webp;base64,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";
const LOGO_SRC = "data:image/webp;base64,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";
const FAVICON_SRC = "data:image/webp;base64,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";
function Logo({ size = 56 }) {
  return <img src={LOGO_SRC} alt="NASQ" width={size} height={size} style={{ display: "block", flexShrink: 0, borderRadius: size * 0.215 }} />;
}
const HOTEL_TYPES = [["all", "الكل"], ["hotel", "فنادق"], ["apt", "شقق"], ["villa", "فلل"], ["resort", "منتجعات"], ["chalet", "شاليهات"]];
const TYPE_AR = { hotel: "فندق", apt: "شقة فندقية", villa: "فيلا", resort: "منتجع", chalet: "شاليه" };
const OFFERS = [["NASQ10", "خصم ١٠٪ للمستخدمين الجدد"], ["WEEKEND15", "عروض نهاية الأسبوع ١٥٪"], ["HOLIDAY20", "عروض الإجازات ٢٠٪"]];
const COUPONS = { NASQ10: 0.1, WEEKEND15: 0.15, HOLIDAY20: 0.2 };
const PAY_LABEL = { mada: "mada", visa: "VISA", mc: "MASTERCARD", stc: "stc pay", split: "تقسيط" };
const PAY_METHODS = [["mada", "مدى"], ["visa", "Visa"], ["mc", "Mastercard"], ["stc", "STC Pay"], ["split", "تقسيط"]];
const FAQ = [["كيف ألغي حجزي؟", "من حجوزاتي اختر الحجز واضغط طلب إلغاء، وتتابع حالة الاسترداد من نفس الصفحة."], ["متى يصلني التأكيد؟", "يصلك تأكيد الحجز فور اكتمال الدفع."], ["هل بياناتي محفوظة؟", "بيانات الدخول محفوظة عبر Firebase، وبيانات البطاقة لا تُحفظ."]];
function Chips({ items, value, onChange }) {
  return (
    <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 2 }}>
      {items.map(([k, label]) => (
        <button key={k} onClick={() => onChange(k)} style={{ flexShrink: 0, border: `1px solid ${value === k ? COLORS.ink : COLORS.tan}`, background: value === k ? COLORS.ink : COLORS.white, color: value === k ? COLORS.parchment : COLORS.ink, borderRadius: 999, padding: "7px 14px", fontSize: 12.5, fontWeight: 600, cursor: "pointer" }}>{label}</button>
      ))}
    </div>
  );
}
function HeartBtn({ on, onClick }) {
  return <button onClick={onClick} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, color: COLORS.ink }}><Heart size={20} fill={on ? COLORS.ink : "none"} /></button>;
}
function SectionTitle({ children }) { return <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.ink, margin: "22px 20px 10px" }}>{children}</div>; }
function HomeExtras({ coupon, onOffer, dests, onDest, recent }) {
  return (
    <div>
      <SectionTitle>عروض وخصومات اليوم</SectionTitle>
      <div style={{ display: "flex", gap: 10, overflowX: "auto", padding: "0 20px" }}>
        {OFFERS.map(([code, text]) => (
          <button key={code} onClick={() => onOffer(code)} style={{ flexShrink: 0, width: 190, textAlign: "start", background: COLORS.ink, color: COLORS.parchment, border: "none", borderRadius: 16, padding: 14, cursor: "pointer" }}>
            <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.5 }}>{text}</div>
            <div className="nasq-mono" style={{ marginTop: 10, fontSize: 12, color: COLORS.tan }}>{coupon === code ? "تم تطبيق الكوبون ✓" : code}</div>
          </button>
        ))}
      </div>
      <SectionTitle>الوجهات الأكثر زيارة</SectionTitle>
      <div style={{ padding: "0 20px" }}><Chips items={dests.map((c) => [c.k, c.a])} value="" onChange={(k) => onDest(dests.find((c) => c.k === k))} /></div>
      {recent.length > 0 && (<>
        <SectionTitle>آخر عمليات البحث</SectionTitle>
        <div style={{ padding: "0 20px", display: "flex", flexDirection: "column", gap: 8 }}>
          {recent.map((r, i) => <div key={i} style={{ background: COLORS.white, border: `1px solid ${COLORS.parchmentDeep}`, borderRadius: 12, padding: "11px 14px", fontSize: 13.5, color: COLORS.ink }}>{r}</div>)}
        </div>
      </>)}
    </div>
  );
}
function NavBar({ tab, setTab }) {
  const items = [["home", "الرئيسية", <HomeIcon size={19} />], ["bookings", "حجوزاتي", <Briefcase size={19} />], ["favs", "المفضلة", <Heart size={19} />], ["account", "حسابي", <User size={19} />]];
  return (
    <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 440, background: COLORS.white, borderTop: `1px solid ${COLORS.parchmentDeep}`, display: "flex", padding: "10px 16px calc(10px + env(safe-area-inset-bottom))", zIndex: 5 }}>
      {items.map(([k, label, icon]) => (
        <button key={k} onClick={() => setTab(k)} style={{ flex: 1, background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, color: tab === k ? COLORS.ink : COLORS.inkSoft, opacity: tab === k ? 1 : 0.55 }}>
          {icon}<span style={{ fontSize: 10.5, fontWeight: 600 }}>{label}</span>
        </button>
      ))}
    </div>
  );
}
function BookingsTab({ bookings, money, setStatus }) {
  return (
    <div>
      <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.ink, marginBottom: 14 }}>حجوزاتي</div>
      {bookings.length === 0 && <div style={{ color: COLORS.inkSoft, fontSize: 14, textAlign: "center", padding: "40px 0" }}>لا توجد حجوزات بعد. أكمل أي حجز وسيظهر هنا.</div>}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {bookings.map((b) => (
          <TicketCard key={b.ref}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 700, fontSize: 14.5 }}>{b.kind === "flights" ? "حجز طيران" : "حجز فندق"}</div>
              <div style={{ fontSize: 11.5, background: COLORS.parchmentDeep, borderRadius: 999, padding: "3px 10px", fontWeight: 600 }}>{b.status}</div>
            </div>
            <div style={{ fontSize: 13.5, marginTop: 8, color: COLORS.ink }}>{b.title}</div>
            <div style={{ fontSize: 12, marginTop: 2, color: COLORS.inkSoft }}>{b.sub}</div>
            <Perforation />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5 }}>
              <span className="nasq-mono" dir="ltr">{b.ref}</span><span className="nasq-mono" style={{ fontWeight: 700 }}>{money(b.total)}</span>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button onClick={() => setStatus(b.ref, "طلب تعديل قيد المراجعة")} style={{ flex: 1, padding: 10, borderRadius: 10, border: `1px solid ${COLORS.tan}`, background: COLORS.white, fontSize: 12.5, fontWeight: 600, cursor: "pointer" }}>طلب تعديل</button>
              <button onClick={() => setStatus(b.ref, "طلب إلغاء قيد المعالجة")} style={{ flex: 1, padding: 10, borderRadius: 10, border: "none", background: COLORS.ink, color: COLORS.parchment, fontSize: 12.5, fontWeight: 600, cursor: "pointer" }}>طلب إلغاء</button>
            </div>
          </TicketCard>
        ))}
      </div>
    </div>
  );
}
function FavsTab({ favs, toggle, money }) {
  return (
    <div>
      <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.ink, marginBottom: 14 }}>المفضلة</div>
      {favs.length === 0 && <div style={{ color: COLORS.inkSoft, fontSize: 14, textAlign: "center", padding: "40px 0" }}>اضغط على القلب في أي رحلة أو فندق لحفظه هنا.</div>}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {favs.map((f) => (
          <div key={f.id} style={{ background: COLORS.white, border: `1px solid ${COLORS.parchmentDeep}`, borderRadius: 14, padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div><div style={{ fontWeight: 700, fontSize: 14 }}>{f.title}</div><div style={{ fontSize: 12, color: COLORS.inkSoft }}>{f.sub} · {money(f.price)}</div></div>
            <HeartBtn on onClick={() => toggle(f)} />
          </div>
        ))}
      </div>
    </div>
  );
}
function printDoc(b, title) {
  const w = window.open("", "_blank");
  if (!w) return;
  w.document.write(`<html dir="rtl"><body style="font-family:sans-serif;padding:24px"><h2>NASQ - ${title}</h2><p>رقم الحجز: ${b.ref}</p><p>${b.title}</p><p>${b.sub}</p><p>الإجمالي: ${Math.round(b.total * 3.75)} ر.س</p><p>الحالة: ${b.status}</p><script>window.print()<\/script></body></html>`);
  w.document.close();
}
const CITY_WEATHER = { دبي: "حار ٣٥° وأجواء مشمسة", إسطنبول: "معتدل ١٨° مع غيوم متفرقة", القاهرة: "دافئ ٢٧° وصافي", لندن: "بارد ١٠° مع أمطار خفيفة", باريس: "معتدل ١٤° وغائم جزئياً", ماليه: "حار رطب ٣٠° مع نسيم بحري" };
function botReply(q) {
  const city = Object.keys(CITY_WEATHER).find((c) => q.includes(c));
  if (q.includes("طقس")) return city ? `الطقس في ${city}: ${CITY_WEATHER[city]} (معلومة تقريبية للعرض).` : "اكتب اسم المدينة مع كلمة طقس، مثل: طقس دبي.";
  if (q.includes("تأشيرة") || q.includes("فيزا")) return "شروط التأشيرة تختلف حسب جنسيتك والوجهة. راجع موقع سفارة الدولة أو وزارة خارجيتها قبل الحجز.";
  if (q.includes("جدول") || q.includes("خطة")) return "اقتراح ليوم سياحي: الصباح زيارة معلم رئيسي، الظهر غداء محلي، العصر سوق أو متحف، المساء عشاء وجولة حرة.";
  if (q.includes("ترجم") || q.includes("عبارة")) return "عبارات مفيدة: شكراً = Thank you، كم السعر؟ = How much is it؟، أين الفندق؟ = Where is the hotel؟";
  if (q.includes("فندق")) return "جرّب البحث في تبويب الفنادق، وفلتر حسب النوع (فندق، شقة، فيلا، منتجع، شاليه) وقارن التقييم والسعر.";
  return "أقترح عليك: دبي للتسوق، إسطنبول للتاريخ، المالديف للاسترخاء، ولندن للثقافة. اسألني عن الطقس أو التأشيرة أو جدول الرحلة.";
}
function ChatBox({ intro, reply, note, hints }) {
  const [msgs, setMsgs] = useState([["bot", intro]]);
  const [txt, setTxt] = useState("");
  const send = (m) => { if (!m.trim()) return; setMsgs((x) => [...x, ["me", m], ["bot", reply(m)]]); setTxt(""); };
  return (
    <div>
      <div style={{ fontSize: 11.5, color: COLORS.inkSoft, marginBottom: 8 }}>{note}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 10 }}>
        {msgs.map(([w, m], i) => <div key={i} style={{ alignSelf: w === "me" ? "flex-end" : "flex-start", maxWidth: "85%", background: w === "me" ? COLORS.ink : COLORS.white, color: w === "me" ? COLORS.parchment : COLORS.ink, border: `1px solid ${COLORS.parchmentDeep}`, borderRadius: 14, padding: "9px 12px", fontSize: 13, lineHeight: 1.7 }}>{m}</div>)}
      </div>
      <Chips items={hints.map((h) => [h, h])} value="" onChange={send} />
      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <input value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(txt)} placeholder="اكتب رسالتك" style={{ flex: 1, border: `1px solid ${COLORS.tan}`, borderRadius: 12, padding: "11px 12px", fontSize: 13.5, outline: "none" }} />
        <button onClick={() => send(txt)} style={{ border: "none", background: COLORS.ink, color: COLORS.parchment, borderRadius: 12, padding: "0 16px", fontWeight: 700, cursor: "pointer" }}>إرسال</button>
      </div>
    </div>
  );
}
function AccountTab({ points, cur, setCur, onLang, onLogout, bookings, favs, alerts, toggleAlert, dark, setDark, money, onDelete }) {
  const [open, setOpen] = useState(-1);
  const [view, setView] = useState(null);
  const [sure, setSure] = useState(false);
  const [complaint, setComplaint] = useState("");
  const [sent, setSent] = useState("");
  const level = points >= 500 ? "ذهبي" : points >= 200 ? "فضي" : "برونزي";
  const row = { background: COLORS.white, border: `1px solid ${COLORS.parchmentDeep}`, borderRadius: 14, padding: "13px 14px", marginBottom: 10 };
  const MENU = [["notif", "الإشعارات"], ["wallet", "محفظة السفر"], ["assistant", "مساعد السفر الذكي"], ["support", "خدمة العملاء"], ["alerts", "تنبيهات انخفاض الأسعار"]];
  if (view) {
    const title = MENU.find((m) => m[0] === view)[1];
    const notifs = [...bookings.map((b) => `تم تأكيد الدفع والحجز ${b.ref} · ${b.status}`), ...favs.filter((f) => alerts.includes(f.id)).map((f) => `سنخبرك عند انخفاض سعر ${f.title}`), "وصل عرض جديد: خصم ١٠٪ بكود NASQ10", "تذكير: أضف مسافريك قبل الحجز لتوفير الوقت"];
    return (
      <div>
        <button onClick={() => setView(null)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, color: COLORS.inkSoft, marginBottom: 8 }}>← رجوع</button>
        <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 14 }}>{title}</div>
        {view === "notif" && notifs.map((n, i) => <div key={i} style={{ ...row, fontSize: 13.5 }}>{n}</div>)}
        {view === "wallet" && (<>
          {bookings.length === 0 && <div style={{ color: COLORS.inkSoft, textAlign: "center", padding: 30 }}>تذاكرك وفواتيرك تظهر هنا بعد أول حجز.</div>}
          {bookings.map((b) => (
            <TicketCard key={b.ref} style={{ marginBottom: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{b.title}</div><div style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 2 }}>{b.sub}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <button onClick={() => printDoc(b, "تذكرة")} style={{ flex: 1, padding: 10, borderRadius: 10, border: "none", background: COLORS.ink, color: COLORS.parchment, fontSize: 12.5, fontWeight: 600, cursor: "pointer" }}>تحميل التذكرة PDF</button>
                <button onClick={() => printDoc(b, "فاتورة")} style={{ flex: 1, padding: 10, borderRadius: 10, border: `1px solid ${COLORS.tan}`, background: COLORS.white, fontSize: 12.5, fontWeight: 600, cursor: "pointer" }}>تحميل الفاتورة</button>
              </div>
            </TicketCard>
          ))}
        </>)}
        {view === "assistant" && <ChatBox intro="أهلاً، أنا مساعد السفر. اسألني عن الوجهات أو الطقس أو التأشيرة أو جدول الرحلة." note="نسخة تجريبية بردود جاهزة. المساعد الذكي الحقيقي يحتاج ربطه بخادم." reply={botReply} hints={["اقترح لي وجهة", "طقس دبي", "معلومات التأشيرة", "جدول يومي", "ترجم عبارات"]} />}
        {view === "support" && (<>
          <ChatBox intro="مرحباً بك في خدمة عملاء NASQ، كيف نخدمك؟" note="محادثة تجريبية. المحادثة المباشرة مع موظفين تحتاج نظام دعم حقيقي." reply={() => "استلمنا رسالتك، وسيرد عليك أحد الموظفين قريباً."} hints={["أريد تعديل حجزي", "أريد استرداد مبلغ"]} />
          <div style={{ fontSize: 15, fontWeight: 700, margin: "20px 0 8px" }}>تقديم شكوى</div>
          <textarea value={complaint} onChange={(e) => setComplaint(e.target.value)} rows={3} placeholder="اكتب شكواك" style={{ width: "100%", border: `1px solid ${COLORS.tan}`, borderRadius: 12, padding: 12, fontSize: 13.5, outline: "none" }} />
          <PrimaryButton disabled={!complaint} onClick={() => { setSent("C" + Math.random().toString(36).slice(2, 7).toUpperCase()); setComplaint(""); }} style={{ marginTop: 8 }}>إرسال الشكوى</PrimaryButton>
          {sent && <div style={{ fontSize: 12.5, marginTop: 8 }}>تم استلام شكواك برقم <span className="nasq-mono">{sent}</span></div>}
        </>)}
        {view === "alerts" && (<>
          {favs.length === 0 && <div style={{ color: COLORS.inkSoft, textAlign: "center", padding: 30 }}>احفظ رحلات أو فنادق في المفضلة ثم فعّل التنبيه لها.</div>}
          {favs.map((f) => (
            <div key={f.id} style={{ ...row, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div><div style={{ fontWeight: 700, fontSize: 14 }}>{f.title}</div><div style={{ fontSize: 12, color: COLORS.inkSoft }}>{f.sub} · {money(f.price)}</div></div>
              <button onClick={() => toggleAlert(f.id)} style={{ border: "none", borderRadius: 999, padding: "7px 14px", fontWeight: 600, fontSize: 12, cursor: "pointer", background: alerts.includes(f.id) ? COLORS.ink : COLORS.parchmentDeep, color: alerts.includes(f.id) ? COLORS.parchment : COLORS.ink }}>{alerts.includes(f.id) ? "مفعّل" : "تفعيل"}</button>
            </div>
          ))}
        </>)}
      </div>
    );
  }
  return (
    <div>
      <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.ink, marginBottom: 14 }}>حسابي</div>
      <div style={{ background: COLORS.ink, color: COLORS.parchment, borderRadius: 18, padding: 18, marginBottom: 14 }}>
        <div style={{ fontSize: 12, color: COLORS.tan }}>برنامج المكافآت · مستوى {level}</div>
        <div className="nasq-mono" style={{ fontSize: 30, fontWeight: 700, marginTop: 6 }}>{points} <span style={{ fontSize: 13 }}>نقطة</span></div>
        <div style={{ fontSize: 12, marginTop: 4 }}>تجمع نقطة لكل ١٠ ر.س من حجوزاتك، وتستبدلها بخصومات.</div>
      </div>
      {MENU.map(([k, label]) => <button key={k} onClick={() => setView(k)} style={{ ...row, width: "100%", textAlign: "start", fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}>{label}</button>)}
      <div style={row}><div style={{ fontSize: 12.5, marginBottom: 8, fontWeight: 600 }}>العملة</div><Chips items={[["SAR", "ريال سعودي"], ["USD", "دولار"]]} value={cur} onChange={setCur} /></div>
      <div style={row}><div style={{ fontSize: 12.5, marginBottom: 8, fontWeight: 600 }}>المظهر</div><Chips items={[["day", "الوضع النهاري"], ["night", "الوضع الليلي"]]} value={dark ? "night" : "day"} onChange={(v) => setDark(v === "night")} /></div>
      <button onClick={onLang} style={{ ...row, width: "100%", textAlign: "start", fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}>تغيير اللغة</button>
      <div style={{ fontSize: 15, fontWeight: 700, margin: "18px 0 10px" }}>الأسئلة الشائعة</div>
      {FAQ.map(([q, a], i) => (
        <button key={i} onClick={() => setOpen(open === i ? -1 : i)} style={{ ...row, width: "100%", textAlign: "start", cursor: "pointer" }}>
          <div style={{ fontSize: 13.5, fontWeight: 600 }}>{q}</div>{open === i && <div style={{ fontSize: 12.5, color: COLORS.inkSoft, marginTop: 6, lineHeight: 1.7 }}>{a}</div>}
        </button>
      ))}
      <button onClick={onLogout} style={{ width: "100%", padding: 14, borderRadius: 14, border: `1.4px solid ${COLORS.ink}`, background: "none", fontWeight: 700, cursor: "pointer", marginTop: 6 }}>تسجيل الخروج</button>
      {!sure ? <button onClick={() => setSure(true)} style={{ width: "100%", padding: 12, background: "none", border: "none", color: COLORS.inkSoft, fontSize: 12.5, textDecoration: "underline", cursor: "pointer", marginTop: 6 }}>حذف الحساب</button>
        : <div style={{ ...row, marginTop: 8, fontSize: 13 }}>سيتم حذف بياناتك من هذا الجهاز. هل أنت متأكد؟
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}><button onClick={onDelete} style={{ flex: 1, padding: 10, border: "none", borderRadius: 10, background: COLORS.ink, color: COLORS.parchment, fontWeight: 600, cursor: "pointer" }}>نعم، احذف</button><button onClick={() => setSure(false)} style={{ flex: 1, padding: 10, borderRadius: 10, border: `1px solid ${COLORS.tan}`, background: COLORS.white, cursor: "pointer" }}>إلغاء</button></div></div>}
    </div>
  );
}
function PaySummary({ method, setMethod, coupon, setCoupon, base, disc, vat, total, money, onPay }) {
  const line = (a, b, bold) => <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "4px 0", fontWeight: bold ? 700 : 400 }}><span>{a}</span><span className="nasq-mono">{b}</span></div>;
  return (
    <div style={{ marginBottom: 16 }}>
      <TicketCard style={{ marginBottom: 14 }}>
        {line("السعر الأساسي", money(base))}
        {disc > 0 && line("الخصم", "- " + money(disc))}
        {line("ضريبة القيمة المضافة ١٥٪", money(vat))}
        <Perforation />
        {line("الإجمالي النهائي", money(total), true)}
        <input value={coupon} onChange={(e) => setCoupon(e.target.value.toUpperCase())} placeholder="كود الخصم (مثال NASQ10)" dir="ltr" style={{ width: "100%", marginTop: 10, border: `1px solid ${COLORS.tan}`, borderRadius: 10, padding: "10px 12px", fontSize: 13, background: COLORS.parchment, outline: "none" }} />
      </TicketCard>
      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>طريقة الدفع</div>
      <Chips items={PAY_METHODS} value={method} onChange={setMethod} />
      {method === "split" && <div style={{ fontSize: 12.5, color: COLORS.inkSoft, marginTop: 10, lineHeight: 1.7 }}>قسّم المبلغ على ٤ دفعات بدون فوائد: {money(total / 4)} اليوم و٣ دفعات شهرية بنفس القيمة (خيار تجريبي مؤهل حسب الجهة المقدمة للتقسيط).</div>}
      {method === "stc" && (
        <div style={{ marginTop: 10 }}>
          <input placeholder="رقم STC Pay" dir="ltr" style={{ width: "100%", border: `1px solid ${COLORS.tan}`, borderRadius: 10, padding: "10px 12px", fontSize: 13, outline: "none" }} />
          <button onClick={onPay} style={{ width: "100%", marginTop: 8, padding: 13, borderRadius: 12, border: "none", background: COLORS.ink, color: COLORS.parchment, fontWeight: 700, cursor: "pointer" }}>ادفع عبر STC Pay</button>
        </div>
      )}
    </div>
  );
}

function Segmented({ options, value, onChange }) {
  return (
    <div style={{ display: "flex", background: COLORS.parchmentDeep, borderRadius: 999, padding: 4, gap: 4 }}>
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          style={{
            flex: 1, border: "none", borderRadius: 999, padding: "10px 8px", fontSize: 13.5, fontWeight: 600,
            cursor: "pointer", transition: "all .2s ease",
            background: value === opt.value ? COLORS.ink : "transparent",
            color: value === opt.value ? COLORS.parchment : COLORS.inkSoft,
          }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function Perforation() {
  return <div style={{ height: 0, borderTop: `2px dashed ${COLORS.tan}`, margin: "14px 0" }} />;
}

function TicketCard({ children, style }) {
  return (
    <div style={{ position: "relative", background: COLORS.white, borderRadius: 18, padding: 18, boxShadow: "0 1px 0 rgba(23,20,15,0.05)", border: `1px solid ${COLORS.parchmentDeep}`, ...style }}>
      <div style={{ position: "absolute", top: "50%", left: -9, width: 18, height: 18, borderRadius: "50%", background: COLORS.parchment, transform: "translateY(-50%)" }} />
      <div style={{ position: "absolute", top: "50%", right: -9, width: 18, height: 18, borderRadius: "50%", background: COLORS.parchment, transform: "translateY(-50%)" }} />
      {children}
    </div>
  );
}

function Field({ label, icon, value, placeholder, onClick, dir }) {
  return (
    <button onClick={onClick} style={{ width: "100%", textAlign: dir === "rtl" ? "right" : "left", background: COLORS.parchmentDeep, border: "none", borderRadius: 14, padding: "12px 14px", cursor: onClick ? "pointer" : "default", display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ color: COLORS.inkSoft, display: "flex" }}>{icon}</span>
      <span style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
        <span style={{ fontSize: 11.5, color: COLORS.inkSoft }}>{label}</span>
        <span style={{ fontSize: 14.5, fontWeight: 600, color: COLORS.ink, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{value || placeholder}</span>
      </span>
    </button>
  );
}

function Stepper({ value, min, max, onChange }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <button onClick={() => value > min && onChange(value - 1)} disabled={value <= min}
        style={{ width: 32, height: 32, borderRadius: "50%", border: `1.4px solid ${COLORS.tan}`, background: value <= min ? COLORS.parchment : COLORS.white, color: COLORS.ink, display: "flex", alignItems: "center", justifyContent: "center", cursor: value <= min ? "default" : "pointer", opacity: value <= min ? 0.4 : 1 }}>
        <Minus size={15} />
      </button>
      <span style={{ width: 20, textAlign: "center", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{value}</span>
      <button onClick={() => value < max && onChange(value + 1)} disabled={value >= max}
        style={{ width: 32, height: 32, borderRadius: "50%", border: `1.4px solid ${COLORS.ink}`, background: value >= max ? COLORS.parchment : COLORS.ink, color: value >= max ? COLORS.inkSoft : COLORS.parchment, display: "flex", alignItems: "center", justifyContent: "center", cursor: value >= max ? "default" : "pointer", opacity: value >= max ? 0.4 : 1 }}>
        <Plus size={15} />
      </button>
    </div>
  );
}

function Sheet({ title, onClose, children }) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(23,20,15,0.45)" }} />
      <div style={{ position: "relative", width: "100%", maxWidth: 440, maxHeight: "82vh", background: COLORS.parchment, borderRadius: "22px 22px 0 0", padding: "16px 18px 22px", overflowY: "auto", animation: "nasq-sheet-up .28s ease" }}>
        <div style={{ width: 40, height: 4, borderRadius: 4, background: COLORS.tan, margin: "0 auto 14px" }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: COLORS.ink }}>{title}</h3>
          <button onClick={onClose} style={{ background: COLORS.parchmentDeep, border: "none", borderRadius: "50%", width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: COLORS.ink }}>
            <X size={16} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function PrimaryButton({ children, onClick, disabled, style }) {
  return (
    <button onClick={onClick} disabled={disabled}
      style={{ width: "100%", padding: "15px 18px", borderRadius: 14, border: "none", background: disabled ? COLORS.tan : COLORS.ink, color: COLORS.parchment, fontSize: 15, fontWeight: 700, cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.6 : 1, ...style }}>
      {children}
    </button>
  );
}

/* =========================================================================
   التطبيق
   ========================================================================= */
export default function NasqApp() {
  const [lang, setLang] = useState("ar");
  const [langLabel, setLangLabel] = useState(null);
  const dir = lang === "ar" ? "rtl" : "ltr";
  const t = (k) => T[lang][k] ?? T.ar[k];

  const [screen, setScreen] = useState("splash");
  const [service, setService] = useState("flights");
  const [tripType, setTripType] = useState("roundtrip");

  const [from, setFrom] = useState(FLAT_CITIES.find((c) => c.k === "RUH"));
  const [to, setTo] = useState(FLAT_CITIES.find((c) => c.k === "DXB"));
  const [hotelCity, setHotelCity] = useState(FLAT_CITIES.find((c) => c.k === "IST"));
  const [pickerFor, setPickerFor] = useState(null);

  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const [pax, setPax] = useState({ adults: 1, children: 0, infants: 0 });
  const [guests, setGuests] = useState({ adults: 2, children: 0, rooms: 1 });
  const [showPax, setShowPax] = useState(false);
  const [showLang, setShowLang] = useState(false);

  const [loginMethod, setLoginMethod] = useState("email");
  const [loginValue, setLoginValue] = useState("");
  const [loginStep, setLoginStep] = useState("input");
  const [otp, setOtp] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [emailToken, setEmailToken] = useState("");
  const [authError, setAuthError] = useState("");

  const [selectedResult, setSelectedResult] = useState(null);
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "", name: "" });
  const [pnr, setPnr] = useState("");
  const [tab, setTab] = useState("home");
  const [cabin, setCabin] = useState(0);
  const [favs, setFavs] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [recent, setRecent] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [payMethod, setPayMethod] = useState("mada");
  const [onlyDirect, setOnlyDirect] = useState(false);
  const [sortBy, setSortBy] = useState("price");
  const [propType, setPropType] = useState("all");
  const [cur, setCur] = useState("SAR");
  const [alerts, setAlerts] = useState([]);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const l = document.createElement("link");
    l.rel = "icon";
    l.href = FAVICON_SRC;
    document.head.appendChild(l);
  }, []);
  const money = (n) => (cur === "SAR" ? Math.round(n * 3.75).toLocaleString("en") + " ر.س" : "$" + Math.round(n).toLocaleString("en"));
  const toggleFav = (item) => setFavs((f) => (f.some((x) => x.id === item.id) ? f.filter((x) => x.id !== item.id) : [item, ...f]));
  const setStatus = (ref, status) => setBookings((b) => b.map((x) => (x.ref === ref ? { ...x, status } : x)));

  // إن كان المستخدم قد فتح رابط الدخول القادم من البريد، يكمل الدخول تلقائيًا
  useEffect(() => {
    let cancelled = false;
    completeEmailSignInIfNeeded()
      .then((user) => { if (!cancelled && user) setScreen("home"); })
      .catch((err) => { if (!cancelled) setAuthError(err.message); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setScreen((s) => (s === "splash" ? "login" : s)), 3100);
    return () => clearTimeout(timer);
  }, []);

  async function handleLoginContinue() {
    setAuthError("");
    setAuthLoading(true);
    try {
      if (loginMethod === "email") {
        let ok = false;
        let d = {};
        try {
          const r = await fetch("/api/send-code", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: loginValue }) });
          d = await r.json().catch(() => ({}));
          ok = r.ok;
        } catch (e) {
          ok = false;
        }
        if (!ok && d.error === "invalid_email") throw new Error("البريد الإلكتروني غير صحيح");
        if (ok) {
          setEmailToken(d.token);
          setOtp("");
          setLoginStep("otp");
        } else {
          await sendEmailOtpLink(loginValue);
          setLoginStep("emailSent");
        }
      } else {
        const e164 = loginValue.startsWith("+") ? loginValue : "+966" + loginValue.replace(/\D/g, "");
        await sendPhoneOtp(e164);
        setLoginStep("otp");
      }
    } catch (err) {
      setAuthError(err.message || String(err));
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleVerifyOtp() {
    setAuthError("");
    setAuthLoading(true);
    try {
      if (loginMethod === "email") {
        const r = await fetch("/api/verify-code", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: loginValue, code: otp, token: emailToken }) });
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(d.error === "expired" ? "انتهت صلاحية الرمز، اطلب رمزًا جديدًا" : "الرمز غير صحيح");
      } else {
        await confirmPhoneOtp(otp);
      }
      setScreen("home");
    } catch (err) {
      setAuthError(err.message || String(err));
    } finally {
      setAuthLoading(false);
    }
  }

  const cityLabel = (c) => (c ? `${lang === "ar" ? c.a : c.e} · ${c.k}` : "");

  function openPicker(which) {
    setPickerFor(which);
  }
  function pickCity(city) {
    if (pickerFor === "from") setFrom(city);
    if (pickerFor === "to") setTo(city);
    if (pickerFor === "hotel") setHotelCity(city);
    setPickerFor(null);
  }
  function swapCities() {
    setFrom(to);
    setTo(from);
  }

  function paxSummary() {
    const total = pax.adults + pax.children + pax.infants;
    return lang === "ar" ? `${total} مسافر` : `${total} traveler${total > 1 ? "s" : ""}`;
  }
  function guestsSummary() {
    const total = guests.adults + guests.children;
    return lang === "ar" ? `${total} نزيل · ${guests.rooms} غرفة` : `${total} guest${total > 1 ? "s" : ""} · ${guests.rooms} room${guests.rooms > 1 ? "s" : ""}`;
  }

  function doSearch() {
    const label = service === "flights" ? `${from.a} ← ${to.a}` : hotelCity.a;
    setRecent((r) => [label, ...r.filter((x) => x !== label)].slice(0, 4));
    setScreen("results");
  }
  function choose(result) {
    setSelectedResult(result);
    setScreen("payment");
  }
  function formatCardNumber(v) {
    const digits = v.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  }
  function formatExpiry(v) {
    const digits = v.replace(/\D/g, "").slice(0, 4);
    if (digits.length <= 2) return digits;
    return digits.slice(0, 2) + "/" + digits.slice(2);
  }
  function pay() {
    const code = Math.random().toString(36).slice(2, 8).toUpperCase();
    setPnr(code);
    setBookings((b) => [{ ref: code, kind: service, status: "مؤكد", total, title: service === "flights" ? `${from.a} ← ${to.a} · ${selectedResult.airline}` : `${hotelCity.a} · ${selectedResult.name}`, sub: service === "flights" ? `${paxSummary()} · ${tripType === "roundtrip" ? "ذهاب وعودة" : "ذهاب فقط"} · ${["اقتصادية", "رجال أعمال", "أولى"][cabin]}` : `${nights} ليلة · ${guestsSummary()}` }, ...b]);
    setScreen("confirmation");
  }

  const A = (a, e) => (lang === "ar" ? a : e);
  const cabinMul = [1, 2.6, 4][cabin];
  const FLIGHTS = [
    { id: "f1", airline: A("السعودية", "Saudia"), dep: "08:20", arr: "10:45", dur: "2h 25m", mins: 145, stops: 0, bag: 23, refund: true, price: 890 },
    { id: "f2", airline: A("طيران الإمارات", "Emirates"), dep: "13:10", arr: "16:05", dur: "2h 55m", mins: 175, stops: 0, bag: 30, refund: true, price: 1120 },
    { id: "f3", airline: A("القطرية", "Qatar Airways"), dep: "19:40", arr: "23:10", dur: "3h 30m", mins: 210, stops: 1, via: A("توقف في الدوحة", "Stop in Doha"), bag: 30, refund: false, price: 760 },
    { id: "f4", airline: A("طيران ناس", "flynas"), dep: "05:55", arr: "08:15", dur: "2h 20m", mins: 140, stops: 0, bag: 20, refund: false, price: 620 },
    { id: "f5", airline: A("الخطوط التركية", "Turkish Airlines"), dep: "22:30", arr: "03:20", dur: "4h 50m", mins: 290, stops: 1, via: A("توقف في إسطنبول", "Stop in Istanbul"), bag: 30, refund: true, price: 700 },
  ];
  const FLIGHT_RESULTS = FLIGHTS.filter((f) => !onlyDirect || f.stops === 0).map((f) => ({ ...f, price: Math.round(f.price * cabinMul) })).sort((a, b) => (sortBy === "fast" ? a.mins - b.mins : a.price - b.price));
  const HOTELS = [
    { id: "h1", type: "hotel", name: A("فندق أفق المدينة", "City Horizon Hotel"), stars: 5, rating: 9.1, price: 540, km: 12, bf: true, refund: true },
    { id: "h2", type: "resort", name: A("منتجع الواحة الذهبية", "Golden Oasis Resort"), stars: 5, rating: 8.8, price: 690, km: 25, bf: true, refund: true },
    { id: "h3", type: "hotel", name: A("بوتيك دار السلام", "Dar Al Salam Boutique"), stars: 4, rating: 8.5, price: 340, km: 8, bf: false, refund: true },
    { id: "h4", type: "apt", name: A("شقق النخيل الفندقية", "Palm Serviced Apartments"), stars: 4, rating: 8.2, price: 260, km: 15, bf: false, refund: false },
    { id: "h5", type: "villa", name: A("فيلا الربيع الخاصة", "Al Rabie Private Villa"), stars: 5, rating: 9.3, price: 980, km: 30, bf: true, refund: false },
    { id: "h6", type: "chalet", name: A("شاليهات الواحة", "Oasis Chalets"), stars: 3, rating: 7.9, price: 210, km: 40, bf: false, refund: true },
  ];
  const HOTEL_RESULTS = HOTELS.filter((h) => propType === "all" || h.type === propType).sort((a, b) => (sortBy === "rating" ? b.rating - a.rating : a.price - b.price));
  const nights = checkIn && checkOut ? Math.max(1, Math.round((new Date(checkOut) - new Date(checkIn)) / 864e5)) : 1;
  const travelers = pax.adults + pax.children + pax.infants * 0.1;
  const base = selectedResult ? (service === "flights" ? selectedResult.price * (tripType === "roundtrip" ? 2 : 1) * travelers : selectedResult.price * nights * guests.rooms) : 0;
  const disc = base * (COUPONS[coupon] || 0);
  const vat = (base - disc) * 0.15;
  const total = base - disc + vat;
  const points = bookings.reduce((s, b) => s + Math.floor((b.total * 3.75) / 10), 0);
  const DEST_CITIES = ["DXB", "IST", "CAI", "LHR", "CDG", "MLE"].map((k) => FLAT_CITIES.find((c) => c.k === k));

  const fontImport = `@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&family=Cormorant+Garamond:wght@700&display=swap');`;

  return (
    <div dir={dir} style={{ fontFamily: lang === "ar" ? "'IBM Plex Sans Arabic','IBM Plex Sans',sans-serif" : "'IBM Plex Sans','IBM Plex Sans Arabic',sans-serif", background: COLORS.parchment, minHeight: "100vh", display: "flex", justifyContent: "center", filter: dark ? "invert(1) hue-rotate(180deg)" : "none" }}>
      <style>{`
        ${fontImport}
        * { box-sizing: border-box; }
        input { font-family: inherit; }
        input::placeholder { color: ${COLORS.inkSoft}; opacity: .55; }
        input[type="date"] { color-scheme: light; }
        @keyframes nasq-sheet-up { from { transform: translateY(24px); opacity:.4 } to { transform: translateY(0); opacity:1 } }
        @keyframes nasq-fade { from { opacity:0 } to { opacity:1 } }
        @keyframes nasq-logo-in { from { opacity: 0; transform: scale(1.06); } to { opacity: 1; transform: scale(1); } }
        .nasq-flyplane { color: #17140F; animation: nasq-fly 2.2s linear both; }
        .nasq-write { animation: nasq-write 1s ease-out 2s both; }
        @keyframes nasq-write { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
        @keyframes nasq-fly {
          0% { transform: translate(-100vw, 80vh); }
          12.5% { transform: translate(-91.4vw, 68.5vh); }
          25% { transform: translate(-68.8vw, 46.5vh); }
          37.5% { transform: translate(-36.8vw, 18.3vh); }
          50% { transform: translate(0, -12vh); }
          62.5% { transform: translate(36.8vw, -40.5vh); }
          75% { transform: translate(68.8vw, -63.5vh); }
          87.5% { transform: translate(91.4vw, -77.7vh); }
          100% { transform: translate(100vw, -80vh); }
        }
        @keyframes nasq-pop { 0% { opacity: 0; transform: scale(.4); } 100% { opacity: 1; transform: scale(1); } }
        @keyframes nasq-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        @keyframes nasq-splash-out { to { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
        ::-webkit-scrollbar { width: 0; height: 0; }
        .nasq-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <div style={{ width: "100%", maxWidth: 440, minHeight: "100vh", background: COLORS.parchment, position: "relative", paddingBottom: screen === "home" ? 78 : 0 }}>

        {/* ===== SPLASH ===== */}
        {screen === "splash" && (
          <div onClick={() => setScreen("login")} style={{ position: "fixed", inset: 0, zIndex: 30, background: "#100E0C", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", cursor: "pointer", animation: "nasq-splash-out .5s ease 2.6s forwards" }}>
            <img src={SPLASH_SRC} alt="NASQ" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", animation: "nasq-logo-in 1.2s ease-out both" }} />
          </div>
        )}

        {/* ===== LOGIN ===== */}
        {screen === "login" && (
          <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "28px 22px" }}>
            <div id="recaptcha-container" />

            {authError && (
              <div style={{ background: COLORS.parchmentDeep, border: `1px solid ${COLORS.tan}`, borderRadius: 12, padding: "10px 12px", marginBottom: 16, fontSize: 12.5, color: COLORS.ink }}>{authError}</div>
            )}

            {loginStep === "input" && (
              <>
                <h1 style={{ fontSize: 22, fontWeight: 700, color: COLORS.ink, margin: "0 0 4px", textAlign: "center" }}>{t("loginTitle")}</h1>
                <p style={{ fontSize: 13.5, color: COLORS.inkSoft, margin: "0 0 24px", textAlign: "center" }}>{t("loginSub")}</p>
                <Segmented
                  options={[{ value: "email", label: t("emailTab") }, { value: "phone", label: t("phoneTab") }]}
                  value={loginMethod}
                  onChange={(v) => { setLoginMethod(v); setLoginValue(""); setAuthError(""); }}
                />
                <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 10, background: COLORS.white, border: `1.4px solid ${COLORS.parchmentDeep}`, borderRadius: 14, padding: "13px 14px" }}>
                  {loginMethod === "email" ? <Mail size={18} color={COLORS.inkSoft} /> : <Phone size={18} color={COLORS.inkSoft} />}
                  {loginMethod === "phone" && <span className="nasq-mono" style={{ fontSize: 14.5, color: COLORS.ink }} dir="ltr">+966</span>}
                  <input
                    value={loginValue}
                    onChange={(e) => setLoginValue(e.target.value)}
                    placeholder={loginMethod === "email" ? t("emailPlaceholder") : t("phonePlaceholder")}
                    type={loginMethod === "email" ? "email" : "tel"}
                    style={{ border: "none", outline: "none", flex: 1, background: "transparent", fontSize: 14.5, color: COLORS.ink }}
                    dir="ltr"
                  />
                </div>
                <div style={{ marginTop: 22 }}>
                  <PrimaryButton disabled={!loginValue || authLoading} onClick={handleLoginContinue}>
                    {authLoading ? "..." : t("continueBtn")}
                  </PrimaryButton>
                  <button onClick={() => setScreen("home")} style={{ width: "100%", marginTop: 10, padding: "13px 18px", borderRadius: 14, border: `1.4px solid ${COLORS.ink}`, background: "none", color: COLORS.ink, fontSize: 14.5, fontWeight: 700, cursor: "pointer" }}>{lang === "ar" ? "الدخول كضيف" : "Continue as guest"}</button>
                </div>
              </>
            )}

            {loginStep === "emailSent" && (
              <div style={{ textAlign: "center" }}>
                <Mail size={40} color={COLORS.ink} style={{ marginBottom: 14 }} />
                <h1 style={{ fontSize: 20, fontWeight: 700, color: COLORS.ink, margin: "0 0 8px" }}>
                  {lang === "ar" ? "تحقق من بريدك" : "Check your email"}
                </h1>
                <p style={{ fontSize: 13.5, color: COLORS.inkSoft, margin: "0 0 6px", lineHeight: 1.7 }}>
                  {lang === "ar" ? "أرسلنا رابط دخول حقيقيًا إلى" : "We sent a real sign-in link to"}
                </p>
                <p className="nasq-mono" style={{ fontSize: 14, fontWeight: 700, color: COLORS.ink, marginBottom: 20 }} dir="ltr">{loginValue}</p>
                <p style={{ fontSize: 12.5, color: COLORS.inkSoft, lineHeight: 1.7 }}>
                  {lang === "ar" ? "افتح بريدك واضغط الرابط لإكمال الدخول تلقائيًا. إذا ما وصلك خلال دقيقة، شوف مجلد الرسائل غير المرغوب فيها (Spam)." : "Open your inbox and tap the link to finish signing in. If it does not arrive within a minute, check your Spam folder."}
                </p>
                <div style={{ marginTop: 18 }}><button onClick={() => setScreen("home")} style={{ width: "100%", marginTop: 10, padding: "13px 18px", borderRadius: 14, border: `1.4px solid ${COLORS.ink}`, background: "none", color: COLORS.ink, fontSize: 14.5, fontWeight: 700, cursor: "pointer" }}>{lang === "ar" ? "الدخول كضيف" : "Continue as guest"}</button></div>
                <button onClick={() => setLoginStep("input")} style={{ marginTop: 14, background: "none", border: "none", color: COLORS.inkSoft, fontSize: 13, textDecoration: "underline", cursor: "pointer" }}>
                  {lang === "ar" ? "رجوع" : "Back"}
                </button>
              </div>
            )}

            {loginStep === "otp" && (
              <>
                <h1 style={{ fontSize: 22, fontWeight: 700, color: COLORS.ink, margin: "0 0 4px", textAlign: "center" }}>{t("otpTitle")}</h1>
                <p style={{ fontSize: 13.5, color: COLORS.inkSoft, margin: "0 0 4px", textAlign: "center" }}>{t("otpSub")}</p>
                <p className="nasq-mono" style={{ fontSize: 13.5, color: COLORS.ink, margin: "0 0 22px", textAlign: "center", fontWeight: 600 }} dir="ltr">{loginMethod === "email" ? loginValue : "+966" + loginValue}</p>
                <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 22, flexWrap: "wrap" }}>
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <input key={i} maxLength={1} value={otp[i] || ""} onChange={(e) => {
                      const c = e.target.value.replace(/\D/g, "");
                      const arr = otp.split(""); arr[i] = c; setOtp(arr.join("").slice(0, 6));
                    }} className="nasq-mono" style={{ width: 42, height: 52, textAlign: "center", fontSize: 19, fontWeight: 700, border: `1.6px solid ${COLORS.tan}`, borderRadius: 12, background: COLORS.white, color: COLORS.ink, outline: "none" }} />
                  ))}
                </div>
                <PrimaryButton disabled={otp.length < 6 || authLoading} onClick={handleVerifyOtp}>
                  {authLoading ? "..." : t("verifyBtn")}
                </PrimaryButton>
                <button onClick={handleLoginContinue} style={{ marginTop: 14, background: "none", border: "none", color: COLORS.inkSoft, fontSize: 13, textDecoration: "underline", cursor: "pointer" }}>{t("resend")}</button>
              </>
            )}
          </div>
        )}

        {/* ===== HOME ===== */}
        {screen === "home" && tab === "home" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 20px 6px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Logo size={38} />
                <span className="nasq-mono" style={{ fontSize: 16, fontWeight: 700, color: COLORS.ink }}>NASQ</span>
              </div>
              <button onClick={() => setShowLang(true)} style={{ background: COLORS.white, border: `1px solid ${COLORS.parchmentDeep}`, borderRadius: 999, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: COLORS.ink }}>
                <Globe size={17} />
              </button>
            </div>

            <div style={{ padding: "10px 20px 20px" }}>
              <Segmented
                options={[{ value: "flights", label: t("flightsTab") }, { value: "hotels", label: t("hotelsTab") }]}
                value={service}
                onChange={setService}
              />
            </div>

            <TicketCard style={{ margin: "0 18px" }}>
              {service === "flights" ? (
                <>
                  <Segmented
                    options={[{ value: "oneway", label: t("oneWay") }, { value: "roundtrip", label: t("roundTrip") }]}
                    value={tripType}
                    onChange={setTripType}
                  />
                  <div style={{ position: "relative", marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                    <Field label={t("from")} icon={<Plane size={16} />} value={cityLabel(from)} onClick={() => openPicker("from")} dir={dir} />
                    <Field label={t("to")} icon={<MapPin size={16} />} value={cityLabel(to)} onClick={() => openPicker("to")} dir={dir} />
                    <button onClick={swapCities} title={t("swap")} style={{ position: "absolute", top: "50%", insetInlineEnd: 10, transform: "translateY(-50%)", width: 34, height: 34, borderRadius: "50%", background: COLORS.ink, color: COLORS.parchment, border: `3px solid ${COLORS.white}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                      <ArrowLeftRight size={15} />
                    </button>
                  </div>
                  <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
                    <div style={{ flex: 1, background: COLORS.parchmentDeep, borderRadius: 14, padding: "10px 12px" }}>
                      <div style={{ fontSize: 11.5, color: COLORS.inkSoft, marginBottom: 3, display: "flex", alignItems: "center", gap: 6 }}><Calendar size={13} />{t("departDate")}</div>
                      <input type="date" value={departDate} onChange={(e) => setDepartDate(e.target.value)} style={{ border: "none", background: "transparent", fontSize: 13.5, fontWeight: 600, color: COLORS.ink, width: "100%", outline: "none" }} />
                    </div>
                    {tripType === "roundtrip" && (
                      <div style={{ flex: 1, background: COLORS.parchmentDeep, borderRadius: 14, padding: "10px 12px" }}>
                        <div style={{ fontSize: 11.5, color: COLORS.inkSoft, marginBottom: 3, display: "flex", alignItems: "center", gap: 6 }}><Calendar size={13} />{t("returnDate")}</div>
                        <input type="date" value={returnDate} onChange={(e) => setReturnDate(e.target.value)} style={{ border: "none", background: "transparent", fontSize: 13.5, fontWeight: 600, color: COLORS.ink, width: "100%", outline: "none" }} />
                      </div>
                    )}
                  </div>
                  <div style={{ marginTop: 10 }}>
                    <Field label={t("passengers")} icon={<Users size={16} />} value={paxSummary()} onClick={() => setShowPax(true)} dir={dir} />
                  </div>
                  <div style={{ marginTop: 10 }}><Chips items={[[0, "اقتصادية"], [1, "رجال أعمال"], [2, "أولى"]]} value={cabin} onChange={setCabin} /></div>
                  <Perforation />
                  <PrimaryButton onClick={doSearch}><span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}><Search size={16} />{t("searchFlights")}</span></PrimaryButton>
                </>
              ) : (
                <>
                  <Field label={lang === "ar" ? "الوجهة" : "Destination"} icon={<Building2 size={16} />} value={cityLabel(hotelCity)} onClick={() => openPicker("hotel")} dir={dir} />
                  <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
                    <div style={{ flex: 1, background: COLORS.parchmentDeep, borderRadius: 14, padding: "10px 12px" }}>
                      <div style={{ fontSize: 11.5, color: COLORS.inkSoft, marginBottom: 3, display: "flex", alignItems: "center", gap: 6 }}><Calendar size={13} />{t("checkIn")}</div>
                      <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} style={{ border: "none", background: "transparent", fontSize: 13.5, fontWeight: 600, color: COLORS.ink, width: "100%", outline: "none" }} />
                    </div>
                    <div style={{ flex: 1, background: COLORS.parchmentDeep, borderRadius: 14, padding: "10px 12px" }}>
                      <div style={{ fontSize: 11.5, color: COLORS.inkSoft, marginBottom: 3, display: "flex", alignItems: "center", gap: 6 }}><Calendar size={13} />{t("checkOut")}</div>
                      <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} style={{ border: "none", background: "transparent", fontSize: 13.5, fontWeight: 600, color: COLORS.ink, width: "100%", outline: "none" }} />
                    </div>
                  </div>
                  <div style={{ marginTop: 10 }}>
                    <Field label={t("travelers")} icon={<Users size={16} />} value={guestsSummary()} onClick={() => setShowPax(true)} dir={dir} />
                  </div>
                  <Perforation />
                  <PrimaryButton onClick={doSearch}><span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}><Search size={16} />{t("searchHotels")}</span></PrimaryButton>
                </>
              )}
            </TicketCard>

            <HomeExtras coupon={coupon} onOffer={setCoupon} dests={DEST_CITIES} recent={recent} onDest={(c) => (service === "flights" ? setTo(c) : setHotelCity(c))} />
          </div>
        )}

        {screen === "home" && tab !== "home" && (
          <div style={{ padding: "24px 18px 0" }}>
            {tab === "bookings" && <BookingsTab bookings={bookings} money={money} setStatus={setStatus} />}
            {tab === "favs" && <FavsTab favs={favs} toggle={toggleFav} money={money} />}
            {tab === "account" && <AccountTab points={points} cur={cur} setCur={setCur} onLang={() => setShowLang(true)} onLogout={() => { setLoginStep("input"); setTab("home"); setScreen("login"); }} bookings={bookings} favs={favs} alerts={alerts} toggleAlert={(id) => setAlerts((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]))} dark={dark} setDark={setDark} money={money} onDelete={() => { setBookings([]); setFavs([]); setAlerts([]); setRecent([]); setCoupon(""); setTab("home"); setLoginStep("input"); setScreen("login"); }} />}
          </div>
        )}
        {screen === "home" && <NavBar tab={tab} setTab={setTab} />}

        {/* ===== RESULTS ===== */}
        {screen === "results" && (
          <div style={{ padding: "18px 18px 30px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <button onClick={() => setScreen("home")} style={{ background: COLORS.white, border: `1px solid ${COLORS.parchmentDeep}`, borderRadius: "50%", width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: COLORS.ink }}>
                {dir === "rtl" ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
              </button>
              <div>
                <div style={{ fontSize: 17, fontWeight: 700, color: COLORS.ink }}>{service === "flights" ? t("resultsTitleFlights") : t("resultsTitleHotels")}</div>
                <div style={{ fontSize: 12.5, color: COLORS.inkSoft }}>{service === "flights" ? `${cityLabel(from)} → ${cityLabel(to)} · ${["اقتصادية", "رجال أعمال", "أولى"][cabin]}` : cityLabel(hotelCity)}</div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
              {service === "flights" ? (<>
                <Chips items={[["all", "الكل"], ["direct", "مباشرة فقط"]]} value={onlyDirect ? "direct" : "all"} onChange={(v) => setOnlyDirect(v === "direct")} />
                <Chips items={[["price", "الأرخص"], ["fast", "الأسرع"]]} value={sortBy === "fast" ? "fast" : "price"} onChange={setSortBy} />
              </>) : (<>
                <Chips items={HOTEL_TYPES} value={propType} onChange={setPropType} />
                <Chips items={[["price", "الأرخص"], ["rating", "الأعلى تقييماً"]]} value={sortBy === "rating" ? "rating" : "price"} onChange={setSortBy} />
              </>)}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {service === "flights" ? FLIGHT_RESULTS.map((f) => (
                <TicketCard key={f.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14.5, color: COLORS.ink }}>{f.airline}</div>
                      <div style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 2, display: "flex", alignItems: "center", gap: 5 }}><Clock size={12} />{f.stops === 0 ? t("direct") : f.via}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <div className="nasq-mono" style={{ fontSize: 16, fontWeight: 700, color: COLORS.ink }}>{money(f.price)}</div>
                      <HeartBtn on={favs.some((x) => x.id === f.id)} onClick={() => toggleFav({ id: f.id, title: f.airline, sub: `${from.k} → ${to.k}`, price: f.price })} />
                    </div>
                  </div>
                  <Perforation />
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div className="nasq-mono" style={{ textAlign: "center" }}><div style={{ fontWeight: 700, fontSize: 15 }}>{f.dep}</div><div style={{ fontSize: 10.5, color: COLORS.inkSoft }}>{from.k}</div></div>
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "0 10px" }}>
                      <div style={{ fontSize: 10.5, color: COLORS.inkSoft, marginBottom: 3 }}>{f.dur}</div>
                      <div style={{ width: "100%", borderTop: `1.4px dashed ${COLORS.tan}`, position: "relative" }}><Plane size={12} style={{ position: "absolute", top: -6, insetInlineEnd: 0, color: COLORS.inkSoft, transform: dir === "rtl" ? "scaleX(-1)" : "none" }} /></div>
                    </div>
                    <div className="nasq-mono" style={{ textAlign: "center" }}><div style={{ fontWeight: 700, fontSize: 15 }}>{f.arr}</div><div style={{ fontSize: 10.5, color: COLORS.inkSoft }}>{to.k}</div></div>
                  </div>
                  <div style={{ fontSize: 11.5, color: COLORS.inkSoft, marginTop: 10 }}>حقيبة {f.bag} كجم · {f.refund ? "قابلة للتغيير والإلغاء برسوم" : "غير قابلة للاسترداد"}</div>
                  <div style={{ marginTop: 12 }}><PrimaryButton onClick={() => choose(f)}>{t("choose")}</PrimaryButton></div>
                </TicketCard>
              )) : HOTEL_RESULTS.map((h) => (
                <TicketCard key={h.id}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14.5, color: COLORS.ink }}>{h.name}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 2, marginTop: 4 }}>
                        {Array.from({ length: h.stars }).map((_, s) => <Star key={s} size={13} fill={COLORS.ink} color={COLORS.ink} />)}
                        <span style={{ fontSize: 11.5, color: COLORS.inkSoft, marginInlineStart: 6 }}>{TYPE_AR[h.type]}</span>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <div className="nasq-mono" style={{ background: COLORS.parchmentDeep, borderRadius: 10, padding: "4px 8px", fontSize: 12.5, fontWeight: 700 }}>{h.rating}</div>
                      <HeartBtn on={favs.some((x) => x.id === h.id)} onClick={() => toggleFav({ id: h.id, title: h.name, sub: TYPE_AR[h.type], price: h.price })} />
                    </div>
                  </div>
                  <div style={{ fontSize: 11.5, color: COLORS.inkSoft, marginTop: 8, lineHeight: 1.7 }}>{h.km} كم من المطار · {h.bf ? "الإفطار مجاني" : "بدون إفطار"} · {h.refund ? "إلغاء مجاني" : "غير قابل للإلغاء"}</div>
                  <Perforation />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div><div className="nasq-mono" style={{ fontSize: 18, fontWeight: 700, color: COLORS.ink }}>{money(h.price)}</div><div style={{ fontSize: 11.5, color: COLORS.inkSoft }}>{t("perNight")}</div></div>
                    <div style={{ width: 140 }}><PrimaryButton onClick={() => choose(h)}>{t("book")}</PrimaryButton></div>
                  </div>
                </TicketCard>
              ))}
              {service !== "flights" && HOTEL_RESULTS.length === 0 && <div style={{ textAlign: "center", color: COLORS.inkSoft, padding: 30 }}>لا توجد نتائج لهذا النوع</div>}
            </div>
          </div>
        )}

        {/* ===== PAYMENT ===== */}
        {screen === "payment" && (
          <div style={{ padding: "18px 18px 40px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <button onClick={() => setScreen("results")} style={{ background: COLORS.white, border: `1px solid ${COLORS.parchmentDeep}`, borderRadius: "50%", width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: COLORS.ink }}>
                {dir === "rtl" ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
              </button>
              <div style={{ fontSize: 17, fontWeight: 700, color: COLORS.ink }}>{t("paymentTitle")}</div>
            </div>

            <PaySummary method={payMethod} setMethod={setPayMethod} coupon={coupon} setCoupon={setCoupon} base={base} disc={disc} vat={vat} total={total} money={money} onPay={pay} />

            {/* بطاقة مرئية */}
            <div style={{ background: COLORS.ink, borderRadius: 18, padding: 20, color: COLORS.parchment, marginBottom: 18, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, opacity: 0.06, background: `repeating-linear-gradient(135deg, ${COLORS.parchment} 0 2px, transparent 2px 22px)` }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
                <Logo size={30} />
                <span className="nasq-mono" style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>{PAY_LABEL[payMethod]}</span>
              </div>
              <div style={{ width: 34, height: 24, borderRadius: 5, background: COLORS.tan, margin: "22px 0 14px" }} />
              <div className="nasq-mono" style={{ fontSize: 18, letterSpacing: 2, position: "relative" }} dir="ltr">
                {card.number || "•••• •••• •••• ••••"}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, position: "relative" }}>
                <span style={{ fontSize: 12.5, textTransform: "uppercase" }}>{card.name || (lang === "ar" ? "اسمك الكامل" : "YOUR NAME")}</span>
                <span className="nasq-mono" style={{ fontSize: 12.5 }} dir="ltr">{card.expiry || "MM/YY"}</span>
              </div>
            </div>

            <TicketCard>
              <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.ink, marginBottom: 10 }}>{t("payWith")}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, background: COLORS.parchmentDeep, borderRadius: 12, padding: "11px 13px" }}>
                  <CreditCard size={16} color={COLORS.inkSoft} />
                  <input dir="ltr" value={card.number} onChange={(e) => setCard({ ...card, number: formatCardNumber(e.target.value) })} placeholder={t("cardNumber")} maxLength={19} style={{ border: "none", background: "transparent", outline: "none", flex: 1, fontSize: 14 }} className="nasq-mono" />
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: COLORS.parchmentDeep, borderRadius: 12, padding: "11px 13px" }}>
                    <input dir="ltr" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })} placeholder={t("expiry")} maxLength={5} style={{ border: "none", background: "transparent", outline: "none", width: "100%", fontSize: 14 }} className="nasq-mono" />
                  </div>
                  <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: COLORS.parchmentDeep, borderRadius: 12, padding: "11px 13px" }}>
                    <input dir="ltr" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 3) })} placeholder="CVV" maxLength={3} style={{ border: "none", background: "transparent", outline: "none", width: "100%", fontSize: 14 }} className="nasq-mono" />
                  </div>
                </div>
                <div style={{ background: COLORS.parchmentDeep, borderRadius: 12, padding: "11px 13px" }}>
                  <input value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} placeholder={t("nameOnCard")} style={{ border: "none", background: "transparent", outline: "none", width: "100%", fontSize: 14 }} />
                </div>
              </div>
              <div style={{ marginTop: 16 }}>
                <PrimaryButton disabled={card.number.replace(/\s/g, "").length < 16 || card.expiry.length < 5 || card.cvv.length < 3 || !card.name} onClick={pay}>{t("payNow")}</PrimaryButton>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "18px 0" }}>
                <div style={{ flex: 1, borderTop: `1px dashed ${COLORS.tan}` }} />
                <span style={{ fontSize: 12, color: COLORS.inkSoft }}>{t("orPayWith")}</span>
                <div style={{ flex: 1, borderTop: `1px dashed ${COLORS.tan}` }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <button onClick={pay} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: COLORS.ink, color: COLORS.parchment, border: "none", borderRadius: 12, padding: "13px", fontSize: 14.5, fontWeight: 700, cursor: "pointer" }}>
                  <Wallet size={16} />{t("applePay")}
                </button>
                <button onClick={pay} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: COLORS.white, color: COLORS.ink, border: `1.4px solid ${COLORS.ink}`, borderRadius: 12, padding: "13px", fontSize: 14.5, fontWeight: 700, cursor: "pointer" }}>
                  <Wallet size={16} />{t("googlePay")}
                </button>
              </div>
            </TicketCard>
          </div>
        )}

        {/* ===== CONFIRMATION ===== */}
        {screen === "confirmation" && (
          <div style={{ padding: "40px 20px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
            <CheckCircle2 size={54} color={COLORS.ink} style={{ marginBottom: 14 }} />
            <h2 style={{ fontSize: 20, fontWeight: 700, color: COLORS.ink, margin: "0 0 6px" }}>{t("bookingConfirmed")}</h2>
            <p style={{ fontSize: 13.5, color: COLORS.inkSoft, margin: "0 0 26px" }}>{t("confirmationSub")}</p>

            <TicketCard style={{ width: "100%", textAlign: dir === "rtl" ? "right" : "left" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Logo size={36} />
                <span style={{ fontSize: 11, color: COLORS.inkSoft }}>{t("bookingRef")}</span>
              </div>
              <div className="nasq-mono" style={{ fontSize: 22, fontWeight: 700, color: COLORS.ink, letterSpacing: 2, margin: "6px 0 14px" }} dir="ltr">{pnr}</div>
              <Perforation />
              {service === "flights" ? (
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div className="nasq-mono" style={{ fontWeight: 700 }}>{from?.k}</div>
                  <Plane size={16} color={COLORS.inkSoft} style={{ transform: dir === "rtl" ? "scaleX(-1)" : "none" }} />
                  <div className="nasq-mono" style={{ fontWeight: 700 }}>{to?.k}</div>
                </div>
              ) : (
                <div style={{ fontWeight: 700, fontSize: 14 }}>{hotelCity && (lang === "ar" ? hotelCity.a : hotelCity.e)}</div>
              )}
              <div style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 8 }}>{paxSummary()}</div>
            </TicketCard>

            <div style={{ width: "100%", marginTop: 22 }}>
              <PrimaryButton onClick={() => { setScreen("home"); setSelectedResult(null); }}>{t("backHome")}</PrimaryButton>
            </div>
          </div>
        )}

        {/* ===== CITY PICKER SHEET ===== */}
        {pickerFor && <CityPickerSheet lang={lang} t={t} dir={dir} onClose={() => setPickerFor(null)} onPick={pickCity} />}

        {/* ===== PASSENGER / GUEST SHEET ===== */}
        {showPax && (
          <Sheet title={service === "flights" ? t("passengers") : t("travelers")} onClose={() => setShowPax(false)}>
            {service === "flights" ? (
              <>
                <PaxRow label={t("adults")} sub={t("adultsSub")} value={pax.adults} min={1} max={9} onChange={(v) => setPax({ ...pax, adults: v, infants: Math.min(pax.infants, v) })} />
                <PaxRow label={t("children")} sub={t("childrenSub")} value={pax.children} min={0} max={8} onChange={(v) => setPax({ ...pax, children: v })} />
                <PaxRow label={t("infants")} sub={t("infantsSub")} value={pax.infants} min={0} max={pax.adults} onChange={(v) => setPax({ ...pax, infants: v })} />
              </>
            ) : (
              <>
                <PaxRow label={t("adults")} sub={t("adultsSub")} value={guests.adults} min={1} max={12} onChange={(v) => setGuests({ ...guests, adults: v })} />
                <PaxRow label={t("children")} sub={t("childrenSub")} value={guests.children} min={0} max={8} onChange={(v) => setGuests({ ...guests, children: v })} />
                <PaxRow label={t("rooms")} sub="" value={guests.rooms} min={1} max={6} onChange={(v) => setGuests({ ...guests, rooms: v })} />
              </>
            )}
            <div style={{ marginTop: 8 }}>
              <PrimaryButton onClick={() => setShowPax(false)}>{t("done")}</PrimaryButton>
            </div>
          </Sheet>
        )}

        {/* ===== LANGUAGE SHEET ===== */}
        {showLang && (
          <Sheet title={t("selectLanguage")} onClose={() => setShowLang(false)}>
            <p style={{ fontSize: 12.5, color: COLORS.inkSoft, margin: "0 0 14px", lineHeight: 1.6 }}>{t("languageNote")}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: "52vh", overflowY: "auto" }}>
              {LANGUAGES.map((l) => (
                <button key={l.code} onClick={() => { if (l.code === "ar" || l.code === "en") setLang(l.code); setLangLabel(l); setShowLang(false); }}
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: (lang === l.code) ? COLORS.ink : COLORS.white, color: (lang === l.code) ? COLORS.parchment : COLORS.ink, border: `1px solid ${COLORS.parchmentDeep}`, borderRadius: 12, padding: "11px 14px", cursor: "pointer", fontSize: 14 }}>
                  <span style={{ fontWeight: 600 }}>{lang === "ar" ? l.a : l.e}</span>
                  <span style={{ fontSize: 11.5, opacity: 0.7 }}>{lang === "ar" ? l.e : l.a}</span>
                </button>
              ))}
            </div>
          </Sheet>
        )}
      </div>
    </div>
  );
}

function PaxRow({ label, sub, value, min, max, onChange }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${COLORS.parchmentDeep}` }}>
      <div>
        <div style={{ fontSize: 14.5, fontWeight: 600, color: COLORS.ink }}>{label}</div>
        {sub && <div style={{ fontSize: 11.5, color: COLORS.inkSoft }}>{sub}</div>}
      </div>
      <Stepper value={value} min={min} max={max} onChange={onChange} />
    </div>
  );
}

function CityPickerSheet({ lang, t, dir, onClose, onPick }) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return FLAT_CITIES;
    return FLAT_CITIES.filter((c) => c.a.includes(q) || c.e.toLowerCase().includes(query) || c.country.includes(q) || c.countryEn.toLowerCase().includes(query) || c.k.toLowerCase().includes(query));
  }, [q]);

  return (
    <Sheet title={t("selectCity")} onClose={onClose}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, background: COLORS.white, border: `1.4px solid ${COLORS.parchmentDeep}`, borderRadius: 12, padding: "10px 12px", marginBottom: 12 }}>
        <Search size={16} color={COLORS.inkSoft} />
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("searchCityPlaceholder")} style={{ border: "none", outline: "none", background: "transparent", flex: 1, fontSize: 14 }} />
      </div>
      <div style={{ maxHeight: "56vh", overflowY: "auto", display: "flex", flexDirection: "column", gap: 4 }}>
        {filtered.length === 0 && <div style={{ textAlign: "center", color: COLORS.inkSoft, fontSize: 13, padding: "20px 0" }}>{t("noResults")}</div>}
        {filtered.slice(0, 200).map((c, i) => (
          <button key={i} onClick={() => onPick(c)} style={{ display: "flex", alignItems: "center", gap: 12, background: "transparent", border: "none", borderBottom: `1px solid ${COLORS.parchmentDeep}`, padding: "11px 4px", cursor: "pointer", textAlign: dir === "rtl" ? "right" : "left" }}>
            <div className="nasq-mono" style={{ width: 40, height: 40, borderRadius: "50%", background: COLORS.parchmentDeep, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: COLORS.ink, flexShrink: 0 }}>{c.k}</div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.ink, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{lang === "ar" ? c.a : c.e}</div>
              <div style={{ fontSize: 12, color: COLORS.inkSoft }}>{lang === "ar" ? c.country : c.countryEn}</div>
            </div>
          </button>
        ))}
      </div>
    </Sheet>
  );
}
