const FIREBASE_PROJECT_ID = "quickgram-28049";
const ADMIN_UID = "IWXhMlb9M2YxyTYIcv3gmlvwVFA2";
const ADMIN_EMAIL = "dangerking0d@gmail.com";
const R2_PUBLIC_BASE = "https://pub-01453f10e63d43f4ae5185b6fe09e1eb.r2.dev";

const FIREBASE_WEB_CONFIG = {
  apiKey: "AIzaSyDL3otcaTjCGQ0JQAieCHIpXHkf6fNggBU",
  authDomain: "quickgram-28049.firebaseapp.com",
  projectId: "quickgram-28049",
  storageBucket: "quickgram-28049.firebasestorage.app",
  messagingSenderId: "1093661213076",
  appId: "1:1093661213076:web:9b791ebd8134f116e24f81"
};

let jwkCache = { expiresAt: 0, keys: [] };

function base64UrlToUint8Array(str) {
  const pad = "=".repeat((4 - (str.length % 4)) % 4);
  const b64 = (str + pad).replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function decodeJwtPart(part) {
  const bytes = base64UrlToUint8Array(part);
  return JSON.parse(new TextDecoder().decode(bytes));
}

async function getFirebaseJwks() {
  const now = Date.now();
  if (jwkCache.keys.length && now < jwkCache.expiresAt) return jwkCache.keys;
  const res = await fetch(
    "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"
  );
  if (!res.ok) throw new Error("Failed to fetch Firebase public JWKs");
  const cacheControl = res.headers.get("cache-control") || "";
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeMs = maxAgeMatch ? Number(maxAgeMatch[1]) * 1000 : 300000;
  const data = await res.json();
  jwkCache = { expiresAt: now + maxAgeMs, keys: data.keys || [] };
  return jwkCache.keys;
}

async function verifyFirebaseAdminRequest(request) {
  const authHeader = request.headers.get("Authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (!token) throw new Error("Missing Bearer token");

  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("Invalid JWT format");
  const header = decodeJwtPart(parts[0]);
  const payload = decodeJwtPart(parts[1]);

  if (header.alg !== "RS256" || !header.kid) throw new Error("Unsupported JWT algorithm");
  const nowSec = Math.floor(Date.now() / 1000);
  if (!payload.exp || payload.exp <= nowSec) throw new Error("Token expired");
  if (payload.aud !== FIREBASE_PROJECT_ID) throw new Error("Invalid token audience");
  if (payload.iss !== `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`) {
    throw new Error("Invalid token issuer");
  }

  const keys = await getFirebaseJwks();
  const jwk = keys.find(k => k.kid === header.kid);
  if (!jwk) throw new Error("Signing key not found");

  const cryptoKey = await crypto.subtle.importKey(
    "jwk",
    jwk,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["verify"]
  );
  const signingInput = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
  const signature = base64UrlToUint8Array(parts[2]);
  const valid = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", cryptoKey, signature, signingInput);
  if (!valid) throw new Error("Invalid token signature");

  const email = (payload.email || "").toLowerCase();
  const uid = payload.user_id || payload.sub || "";
  if (uid !== ADMIN_UID && email !== ADMIN_EMAIL) {
    throw new Error("Admin privileges required");
  }
  return { uid, email };
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-store"
    }
  });
}

function renderAdminHtml() {
  const cfgJson = JSON.stringify(FIREBASE_WEB_CONFIG);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>IndiaGram Admin Command Center</title>
  <style>
    :root {
      --bg: #0b0d14;
      --card: #131724;
      --card2: #191f30;
      --line: #273047;
      --txt: #f3f4f8;
      --muted: #98a2b8;
      --saffron: #ff9933;
      --green: #138808;
      --blue: #3b82f6;
      --gold: #f5c542;
      --red: #ef4444;
    }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: var(--bg); color: var(--txt); }
    .tricolor-bar { height: 4px; background: linear-gradient(90deg, #ff9933 0%, #ffffff 50%, #138808 100%); }
    header { position: sticky; top: 0; z-index: 20; background: rgba(11,13,20,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid var(--line); }
    .hdr-inner { max-width: 1180px; margin: 0 auto; padding: 12px 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .brand { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 17px; }
    .badge-pill { font-size: 11px; padding: 3px 9px; border-radius: 999px; background: rgba(245,197,66,0.16); color: var(--gold); border: 1px solid rgba(245,197,66,0.4); font-weight: 700; }
    main { max-width: 1180px; margin: 0 auto; padding: 18px 16px 60px; }
    .auth-box { max-width: 420px; margin: 48px auto; background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 24px; }
    .field { width: 100%; background: var(--card2); color: var(--txt); border: 1px solid var(--line); border-radius: 10px; padding: 10px 12px; font-size: 14px; margin-bottom: 10px; }
    .btn { border: 0; border-radius: 10px; padding: 9px 14px; font-weight: 700; font-size: 13px; cursor: pointer; background: var(--blue); color: #fff; }
    .btn:disabled { opacity: 0.55; cursor: not-allowed; }
    .btn-gold { background: linear-gradient(135deg, #f6d365, #d4af37); color: #140e02; }
    .btn-red { background: rgba(239,68,68,0.16); color: #fca5a5; border: 1px solid rgba(239,68,68,0.4); }
    .btn-green { background: rgba(19,136,8,0.24); color: #86efac; border: 1px solid rgba(34,197,94,0.45); }
    .btn-ghost { background: var(--card2); color: var(--txt); border: 1px solid var(--line); }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(155px, 1fr)); gap: 10px; margin-bottom: 16px; }
    .stat-card { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 13px; }
    .stat-val { font-size: 22px; font-weight: 800; margin-top: 4px; }
    .tabs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 8px; margin-bottom: 14px; border-bottom: 1px solid var(--line); }
    .tab-btn { white-space: nowrap; background: var(--card); color: var(--muted); border: 1px solid var(--line); border-radius: 999px; padding: 8px 14px; font-size: 13px; font-weight: 700; cursor: pointer; }
    .tab-btn.active { background: linear-gradient(135deg, rgba(255,153,51,0.22), rgba(19,136,8,0.22)); color: #fff; border-color: var(--saffron); }
    .card { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 14px; margin-bottom: 10px; }
    .row-between { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
    .muted { color: var(--muted); font-size: 12px; }
    .pill { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; }
    .pill-ok { background: rgba(34,197,94,0.16); color: #86efac; }
    .pill-ban { background: rgba(239,68,68,0.18); color: #fca5a5; }
    .pill-warn { background: rgba(245,158,11,0.18); color: #fcd34d; }
    .pill-gold { background: rgba(245,197,66,0.18); color: var(--gold); }
    .hidden { display: none !important; }
    .grid-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 12px; }
    .media-thumb { width: 100%; max-height: 200px; object-fit: cover; border-radius: 10px; background: #000; margin: 8px 0; }
    .avatar { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; background: var(--card2); display: grid; place-items: center; font-weight: 800; flex-shrink: 0; }
    .toast { position: fixed; bottom: 18px; right: 18px; background: #1e293b; color: #fff; border: 1px solid var(--line); padding: 10px 16px; border-radius: 12px; z-index: 99; box-shadow: 0 10px 28px rgba(0,0,0,0.45); font-size: 13px; }
  </style>
</head>
<body>
  <header>
    <div class="tricolor-bar"></div>
    <div class="hdr-inner">
      <div class="brand">
        <span>🇮🇳 IndiaGram Admin</span>
        <span class="badge-pill">Worker + R2 Control</span>
      </div>
      <div id="hdrUserWrap" class="hidden" style="display:flex;align-items:center;gap:8px">
        <span id="hdrEmail" class="muted"></span>
        <button type="button" class="btn btn-ghost" onclick="refreshAllData()">↻ Refresh</button>
        <button type="button" class="btn btn-red" onclick="adminSignOut()">Sign out</button>
      </div>
    </div>
  </header>

  <main>
    <section id="loginSection" class="auth-box">
      <h2 style="margin:0 0 6px">Admin Sign-In</h2>
      <p class="muted" style="margin:0 0 16px">Only authorized IndiaGram Admin (<code>${ADMIN_EMAIL}</code>) can access dashboard controls and Cloudflare R2 storage.</p>
      <button type="button" class="btn btn-gold" style="width:100%;padding:11px;margin-bottom:12px" onclick="adminGoogleLogin()">Continue with Google (Admin)</button>
      <div class="muted" style="text-align:center;margin:10px 0">or sign in with email & password</div>
      <input id="loginEmail" class="field" type="email" placeholder="Admin email" value="${ADMIN_EMAIL}">
      <input id="loginPass" class="field" type="password" placeholder="Password">
      <button type="button" class="btn" style="width:100%;padding:10px" onclick="adminEmailLogin()">Sign In</button>
      <button type="button" class="btn btn-ghost" style="width:100%;padding:9px;margin-top:8px" onclick="adminForgotPassword()">Forgot Password? (Reset via Email)</button>
      <div id="loginMsg" class="muted" style="color:#fca5a5;margin-top:10px"></div>
    </section>

    <section id="dashSection" class="hidden">
      <div id="statsGrid" class="stats-grid"></div>
      <div class="tabs">
        <button class="tab-btn active" onclick="switchTab('users', this)">👥 Users &amp; Bans</button>
        <button class="tab-btn" onclick="switchTab('requests', this)">✅ Verification Requests</button>
        <button class="tab-btn" onclick="switchTab('content', this)">🛡️ Posts, Reels &amp; Reports</button>
        <button class="tab-btn" onclick="switchTab('r2', this)">☁️ R2 Bucket &amp; Music</button>
      </div>
      <div id="tabBody"></div>
    </section>
  </main>

  <div id="toast" class="toast hidden"></div>

  <script type="module">
    import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
    import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, sendPasswordResetEmail, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
    import { getFirestore, collection, doc, getDocs, updateDoc, deleteDoc, addDoc, query, limit, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

    const ADMIN_UID = "${ADMIN_UID}";
    const ADMIN_EMAIL = "${ADMIN_EMAIL}";
    const R2_PUBLIC_BASE = "${R2_PUBLIC_BASE}";
    const app = initializeApp(${cfgJson});
    const auth = getAuth(app);
    const db = getFirestore(app);

    let currentUser = null;
    let activeTab = "users";
    let userFilter = "all";
    let searchTerm = "";
    let cache = { users: [], posts: [], reels: [], stories: [], requests: [], reports: [], tracks: [], r2: [] };

    const $ = id => document.getElementById(id);
    const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

    function toast(msg) {
      const el = $("toast");
      el.textContent = msg;
      el.classList.remove("hidden");
      clearTimeout(window._tTimer);
      window._tTimer = setTimeout(() => el.classList.add("hidden"), 3200);
    }

    async function apiFetch(path, opts = {}) {
      if (!currentUser) throw new Error("Not signed in");
      const idToken = await currentUser.getIdToken();
      const headers = new Headers(opts.headers || {});
      headers.set("Authorization", "Bearer " + idToken);
      const res = await fetch(path, { ...opts, headers });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || ("HTTP " + res.status));
      return data;
    }

    function isAdminUser(u) {
      if (!u) return false;
      return u.uid === ADMIN_UID || (u.email || "").toLowerCase() === ADMIN_EMAIL;
    }

    onAuthStateChanged(auth, async u => {
      if (u && !isAdminUser(u)) {
        $("loginMsg").textContent = "Access denied for " + (u.email || u.uid) + ". Admin only.";
        await signOut(auth);
        return;
      }
      currentUser = u;
      $("loginSection").classList.toggle("hidden", !!u);
      $("dashSection").classList.toggle("hidden", !u);
      $("hdrUserWrap").classList.toggle("hidden", !u);
      if (u) {
        $("hdrEmail").textContent = u.email || u.uid;
        await window.refreshAllData();
      }
    });

    window.adminGoogleLogin = async () => {
      $("loginMsg").textContent = "";
      try {
        await signInWithPopup(auth, new GoogleAuthProvider());
      } catch (e) {
        $("loginMsg").textContent = e.message;
      }
    };

    window.adminEmailLogin = async () => {
      const msgEl = $("loginMsg");
      msgEl.style.color = "#fca5a5";
      msgEl.textContent = "";
      try {
        await signInWithEmailAndPassword(auth, $("loginEmail").value.trim(), $("loginPass").value);
      } catch (e) {
        msgEl.textContent = e.message;
      }
    };

    window.adminForgotPassword = async () => {
      const msgEl = $("loginMsg");
      const email = ($("loginEmail")?.value || "").trim().toLowerCase();
      msgEl.style.color = "#fca5a5";
      if (!email) {
        msgEl.textContent = "Please enter your admin email first.";
        return;
      }
      if (email !== ADMIN_EMAIL) {
        msgEl.textContent = "Password reset here is restricted to admin email (" + ADMIN_EMAIL + ").";
        return;
      }
      try {
        await sendPasswordResetEmail(auth, email);
        msgEl.style.color = "#86efac";
        msgEl.textContent = "✓ Password reset link sent to " + email + " (check inbox & spam folder).";
      } catch (e) {
        msgEl.textContent = e.message;
      }
    };

    window.adminSignOut = async () => {
      await signOut(auth);
    };

    window.refreshAllData = async () => {
      $("tabBody").innerHTML = '<div class="card muted">Loading IndiaGram Firestore &amp; Cloudflare R2 data...</div>';
      try {
        const [uSnap, pSnap, rSnap, sSnap, reqSnap, repSnap, trSnap, r2Data] = await Promise.all([
          getDocs(query(collection(db, "users"), limit(200))),
          getDocs(query(collection(db, "posts"), limit(100))),
          getDocs(query(collection(db, "reels"), limit(100))),
          getDocs(query(collection(db, "stories"), limit(100))),
          getDocs(query(collection(db, "paymentSubmissions"), limit(100))).catch(() => ({ docs: [] })),
          getDocs(query(collection(db, "reports"), limit(100))).catch(() => ({ docs: [] })),
          getDocs(query(collection(db, "audioTracks"), limit(100))).catch(() => ({ docs: [] })),
          apiFetch("/api/r2/list").catch(() => ({ objects: [] }))
        ]);
        cache.users = uSnap.docs.map(d => ({ uid: d.id, ...d.data() }));
        cache.posts = pSnap.docs.map(d => ({ id: d.id, ...d.data() }));
        cache.reels = rSnap.docs.map(d => ({ id: d.id, ...d.data() }));
        cache.stories = sSnap.docs.map(d => ({ id: d.id, ...d.data() }));
        cache.requests = reqSnap.docs.map(d => ({ id: d.id, ...d.data() }));
        cache.reports = repSnap.docs.map(d => ({ id: d.id, ...d.data() }));
        cache.tracks = trSnap.docs.map(d => ({ id: d.id, ...d.data() }));
        cache.r2 = r2Data.objects || [];
        renderStats();
        renderActiveTab();
      } catch (e) {
        $("tabBody").innerHTML = '<div class="card" style="color:#fca5a5">Load error: ' + esc(e.message) + '</div>';
      }
    };

    function renderStats() {
      const totalUsers = cache.users.length;
      const verified = cache.users.filter(u => u.isVerified).length;
      const banned = cache.users.filter(u => u.isBanned).length;
      const disabled = cache.users.filter(u => u.isDeactivated).length;
      const pendingReq = cache.requests.filter(r => r.status === "pending").length;
      const totalBytes = cache.r2.reduce((a, o) => a + (o.size || 0), 0);
      const totalMb = (totalBytes / (1024 * 1024)).toFixed(2);
      $("statsGrid").innerHTML = [
        ["Users", totalUsers, verified + " verified"],
        ["Banned / Disabled", banned + " / " + disabled, "moderation states"],
        ["Posts / Reels", cache.posts.length + " / " + cache.reels.length, cache.stories.length + " active stories"],
        ["Pending Requests", pendingReq, cache.reports.length + " safety reports"],
        ["R2 Media Files", cache.r2.length, totalMb + " MB stored"]
      ].map(([lbl, val, sub]) => '<div class="stat-card"><div class="muted">' + esc(lbl) + '</div><div class="stat-val">' + esc(val) + '</div><div class="muted">' + esc(sub) + '</div></div>').join("");
    }

    window.switchTab = (tab, btn) => {
      activeTab = tab;
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      if (btn) btn.classList.add("active");
      renderActiveTab();
    };

    window.setSearchTerm = val => {
      searchTerm = (val || "").toLowerCase();
      renderActiveTab(true);
    };

    window.setUserFilter = f => {
      userFilter = f;
      renderActiveTab();
    };

    function renderActiveTab(keepInput = false) {
      if (activeTab === "users") renderUsersTab(keepInput);
      else if (activeTab === "requests") renderRequestsTab();
      else if (activeTab === "content") renderContentTab();
      else if (activeTab === "r2") renderR2Tab(keepInput);
    }

    function renderUsersTab(keepInput) {
      const rows = cache.users.filter(u => {
        if (userFilter === "verified" && !u.isVerified) return false;
        if (userFilter === "banned" && !u.isBanned) return false;
        if (userFilter === "disabled" && !u.isDeactivated) return false;
        if (!searchTerm) return true;
        return [u.displayName, u.username, u.email, u.uid].some(v => String(v || "").toLowerCase().includes(searchTerm));
      });
      const listHtml = rows.map(u => {
        const avatar = u.photoURL
          ? '<img class="avatar" src="' + esc(u.photoURL) + '" alt="">'
          : '<div class="avatar">' + esc((u.displayName || "U")[0].toUpperCase()) + '</div>';
        const statusBadges = [
          u.isVerified ? '<span class="pill pill-gold">' + (u.verifiedTier === "creator_699" ? "PRO ✓" : "VERIFIED ✓") + '</span>' : '',
          u.isBanned ? '<span class="pill pill-ban">BANNED</span>' : '<span class="pill pill-ok">ACTIVE</span>',
          u.isDeactivated ? '<span class="pill pill-warn">DISABLED</span>' : ''
        ].join(" ");
        const isAdminSelf = u.uid === ADMIN_UID || (u.email || "").toLowerCase() === ADMIN_EMAIL;
        return '<div class="card">'
          + '<div class="row-between">'
          + '  <div style="display:flex;align-items:center;gap:10px;min-width:0">' + avatar
          + '    <div style="min-width:0"><b>' + esc(u.displayName || "Member") + '</b> ' + statusBadges
          + '      <div class="muted">' + (u.username ? "@" + esc(u.username) + " • " : "") + esc(u.email || u.uid) + '</div>'
          + '    </div>'
          + '  </div>'
          + '  <div style="display:flex;gap:6px;flex-wrap:wrap">'
          + '    <button class="btn btn-ghost" onclick="grantBadge(\\'' + esc(u.uid) + '\\', \\'starter_99\\', 30)">Starter 30d ✓</button>'
          + '    <button class="btn btn-gold" onclick="grantBadge(\\'' + esc(u.uid) + '\\', \\'creator_699\\', 365)">Creator Pro</button>'
          + (u.isVerified ? '<button class="btn btn-red" onclick="revokeBadge(\\'' + esc(u.uid) + '\\')">Remove ✓</button>' : '')
          + (!isAdminSelf ? (u.isBanned
              ? '<button class="btn btn-green" onclick="unbanUser(\\'' + esc(u.uid) + '\\')">Unban</button>'
              : '<button class="btn btn-red" onclick="banUser(\\'' + esc(u.uid) + '\\')">Ban User</button>') : '<span class="pill pill-gold">ADMIN</span>')
          + (u.isDeactivated ? '<button class="btn btn-green" onclick="reactivateUser(\\'' + esc(u.uid) + '\\')">Reactivate</button>' : '')
          + '  </div>'
          + '</div>'
          + (u.isBanned && u.banReason ? '<div class="muted" style="color:#fca5a5;margin-top:6px">Ban reason: ' + esc(u.banReason) + '</div>' : '')
          + '</div>';
      }).join("") || '<div class="card muted">No matching users found.</div>';

      if (!keepInput || !$("usersWrap")) {
        $("tabBody").innerHTML = ''
          + '<div class="row-between" style="margin-bottom:10px">'
          + '  <div style="display:flex;gap:6px;flex-wrap:wrap">'
          + ["all","verified","banned","disabled"].map(f => '<button class="tab-btn ' + (userFilter === f ? "active" : "") + '" onclick="setUserFilter(\\'' + f + '\\')">' + f.toUpperCase() + '</button>').join("")
          + '  </div>'
          + '  <input id="adminUserSearch" class="field" style="max-width:300px;margin:0" value="' + esc(searchTerm) + '" placeholder="Search name, @username, email, UID..." oninput="setSearchTerm(this.value)">'
          + '</div>'
          + '<div id="usersWrap">' + listHtml + '</div>';
      } else {
        $("usersWrap").innerHTML = listHtml;
      }
    }

    window.grantBadge = async (uid, tier, days) => {
      const isPro = tier === "creator_699";
      const patch = {
        isVerified: true,
        verifiedTier: tier,
        verifiedUntil: days > 0 ? Date.now() + days * 86400000 : "lifetime",
        verifiedPlan: tier,
        creatorReachBoost: isPro,
        unlimitedScheduling: isPro,
        proInsightsEnabled: isPro
      };
      await updateDoc(doc(db, "users", uid), patch);
      const u = cache.users.find(x => x.uid === uid);
      if (u) Object.assign(u, patch);
      toast("Verified badge updated ✓");
      renderStats();
      renderActiveTab(true);
    };

    window.revokeBadge = async uid => {
      const patch = { isVerified: false, verifiedTier: "", verifiedUntil: 0, verifiedPlan: "", creatorReachBoost: false, unlimitedScheduling: false, proInsightsEnabled: false };
      await updateDoc(doc(db, "users", uid), patch);
      const u = cache.users.find(x => x.uid === uid);
      if (u) Object.assign(u, patch);
      toast("Verified badge removed");
      renderStats();
      renderActiveTab(true);
    };

    window.banUser = async uid => {
      const reason = prompt("Enter ban reason:", "Community guideline violation");
      if (reason === null) return;
      const daysStr = prompt("Ban duration in days (0 = Permanent):", "7");
      if (daysStr === null) return;
      const days = Math.max(0, Number(daysStr) || 0);
      const patch = {
        isBanned: true,
        banReason: reason.trim() || "Policy violation",
        banDurationDays: days,
        banDurationLabel: days > 0 ? days + " Days" : "Permanent",
        bannedUntil: days > 0 ? Date.now() + days * 86400000 : "permanent",
        bannedAt: Date.now(),
        bannedBy: currentUser.uid
      };
      await updateDoc(doc(db, "users", uid), patch);
      const u = cache.users.find(x => x.uid === uid);
      if (u) Object.assign(u, patch);
      toast("User banned 🚫");
      renderStats();
      renderActiveTab(true);
    };

    window.unbanUser = async uid => {
      const patch = { isBanned: false, banReason: "", banDurationDays: 0, banDurationLabel: "", bannedUntil: 0, unbannedAt: Date.now() };
      await updateDoc(doc(db, "users", uid), patch);
      const u = cache.users.find(x => x.uid === uid);
      if (u) Object.assign(u, patch);
      toast("User unbanned ✓");
      renderStats();
      renderActiveTab(true);
    };

    window.reactivateUser = async uid => {
      const patch = { isDeactivated: false, deactivatedAt: 0, deactivatedReason: "", reactivatedAt: Date.now() };
      await updateDoc(doc(db, "users", uid), patch);
      const u = cache.users.find(x => x.uid === uid);
      if (u) Object.assign(u, patch);
      toast("Account reactivated ✓");
      renderStats();
      renderActiveTab(true);
    };

    function renderRequestsTab() {
      if (!cache.requests.length) {
        $("tabBody").innerHTML = '<div class="card muted">No creator verification requests yet.</div>';
        return;
      }
      const sorted = [...cache.requests].sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
      $("tabBody").innerHTML = sorted.map(req => {
        const st = req.status || "pending";
        const pillCls = st === "approved" ? "pill-ok" : (st === "rejected" ? "pill-ban" : "pill-warn");
        return '<div class="card row-between">'
          + '  <div>'
          + '    <b>' + esc(req.userName || "Creator") + '</b> <span class="pill ' + pillCls + '">' + esc(st.toUpperCase()) + '</span>'
          + '    <div class="muted">' + esc(req.planTitle || req.planKey || "Verification") + ' • ' + esc(req.userEmail || req.uid) + '</div>'
          + (req.referenceNote ? '<div class="muted">' + esc(req.referenceNote) + '</div>' : '')
          + '  </div>'
          + '  <div style="display:flex;gap:6px;flex-wrap:wrap">'
          + '    <button class="btn btn-green" onclick="handleReq(\\'' + esc(req.id) + '\\', \\'' + esc(req.uid) + '\\', \\'approved\\', \\'' + esc(req.tierKey || "starter_99") + '\\', ' + Number(req.days || 90) + ')">Approve</button>'
          + '    <button class="btn btn-red" onclick="handleReq(\\'' + esc(req.id) + '\\', \\'' + esc(req.uid) + '\\', \\'rejected\\', \\'\\', 0)">Reject</button>'
          + '  </div>'
          + '</div>';
      }).join("");
    }

    window.handleReq = async (reqId, uid, status, tierKey, days) => {
      await updateDoc(doc(db, "paymentSubmissions", reqId), { status, reviewedAt: serverTimestamp() });
      if (status === "approved" && uid) {
        await window.grantBadge(uid, tierKey || "starter_99", days || 90);
      } else if (uid) {
        await updateDoc(doc(db, "users", uid), { lastPaymentStatus: "rejected" });
      }
      const req = cache.requests.find(x => x.id === reqId);
      if (req) req.status = status;
      toast("Request " + status);
      renderStats();
      renderRequestsTab();
    };

    function renderContentTab() {
      const repHtml = cache.reports.length
        ? cache.reports.map(rep => '<div class="card row-between"><div><b>Report: ' + esc(rep.reason || rep.type || "Abuse") + '</b><div class="muted">Target: ' + esc(rep.targetId || rep.postId || "-") + ' • By: ' + esc(rep.reporterId || "-") + '</div></div><button class="btn btn-red" onclick="dismissReport(\\'' + esc(rep.id) + '\\')">Dismiss</button></div>').join("")
        : '<div class="card muted">No open reports 🎉</div>';

      const postsHtml = cache.posts.slice(0, 30).map(p => {
        const img = p.imageData || (Array.isArray(p.mediaList) ? p.mediaList[0] : "");
        return '<div class="card">'
          + '<div class="row-between"><b>' + esc(p.authorName || "Member") + '</b><button class="btn btn-red" onclick="deleteContentDoc(\\'posts\\', \\'' + esc(p.id) + '\\', \\'' + esc(img || "") + '\\')">Delete Post</button></div>'
          + (img && img.startsWith("http") ? '<img class="media-thumb" src="' + esc(img) + '" alt="">' : '')
          + '<div class="muted">' + esc((p.caption || "").slice(0, 120)) + '</div>'
          + '</div>';
      }).join("");

      const reelsHtml = cache.reels.slice(0, 20).map(r => '<div class="card">'
        + '<div class="row-between"><b>🎬 ' + esc(r.authorName || "Member") + '</b><button class="btn btn-red" onclick="deleteContentDoc(\\'reels\\', \\'' + esc(r.id) + '\\', \\'' + esc(r.videoUrl || "") + '\\')">Delete Reel</button></div>'
        + '<div class="muted">' + esc((r.caption || "").slice(0, 120)) + '</div>'
        + '</div>').join("");

      $("tabBody").innerHTML = ''
        + '<h3>🚨 Safety Reports</h3>' + repHtml
        + '<h3 style="margin-top:18px">🖼️ Recent Posts (' + cache.posts.length + ')</h3><div class="grid-cards">' + postsHtml + '</div>'
        + '<h3 style="margin-top:18px">🎬 Recent Reels (' + cache.reels.length + ')</h3><div class="grid-cards">' + reelsHtml + '</div>';
    }

    window.dismissReport = async id => {
      await deleteDoc(doc(db, "reports", id));
      cache.reports = cache.reports.filter(r => r.id !== id);
      toast("Report dismissed");
      renderStats();
      renderContentTab();
    };

    window.deleteContentDoc = async (col, id, mediaUrl) => {
      if (!confirm("Delete this " + col.slice(0, -1) + " permanently?")) return;
      await deleteDoc(doc(db, col, id));
      if (mediaUrl && mediaUrl.startsWith(R2_PUBLIC_BASE + "/")) {
        const key = mediaUrl.slice((R2_PUBLIC_BASE + "/").length);
        await apiFetch("/api/r2/delete?key=" + encodeURIComponent(key), { method: "DELETE" }).catch(() => {});
        cache.r2 = cache.r2.filter(o => o.key !== key);
      }
      cache[col] = cache[col].filter(x => x.id !== id);
      toast("Content deleted ✓");
      renderStats();
      renderContentTab();
    };

    function renderR2Tab(keepInput) {
      const files = cache.r2.filter(o => !searchTerm || o.key.toLowerCase().includes(searchTerm));
      const listHtml = files.slice(0, 120).map(o => {
        const url = R2_PUBLIC_BASE + "/" + o.key;
        const sizeKb = (o.size / 1024).toFixed(1);
        return '<div class="card row-between">'
          + '  <div style="min-width:0;flex:1"><b style="word-break:break-all">' + esc(o.key) + '</b><div class="muted">' + sizeKb + ' KB • <a style="color:#60a5fa" target="_blank" href="' + esc(url) + '">Open ↗</a></div></div>'
          + '  <button class="btn btn-red" onclick="deleteR2Key(\\'' + esc(o.key) + '\\')">Delete R2</button>'
          + '</div>';
      }).join("") || '<div class="card muted">No R2 objects match filter.</div>';

      if (!keepInput || !$("r2Wrap")) {
        $("tabBody").innerHTML = ''
          + '<div class="card" style="margin-bottom:14px">'
          + '  <b>🎵 Upload Music Track to Cloudflare R2 + Firestore</b>'
          + '  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">'
          + '    <input id="musicTitleInp" class="field" style="flex:1;min-width:170px;margin:0" placeholder="Track title">'
          + '    <input id="musicArtistInp" class="field" style="flex:1;min-width:150px;margin:0" placeholder="Artist name">'
          + '    <input id="musicFileInp" type="file" accept="audio/*" class="field" style="flex:1;min-width:200px;margin:0">'
          + '    <button class="btn btn-gold" onclick="uploadMusicToR2()">Upload Music ☁️</button>'
          + '  </div>'
          + '</div>'
          + '<div class="row-between" style="margin-bottom:10px">'
          + '  <b>☁️ Bucket Objects (' + cache.r2.length + ')</b>'
          + '  <input class="field" style="max-width:280px;margin:0" value="' + esc(searchTerm) + '" placeholder="Filter filename..." oninput="setSearchTerm(this.value)">'
          + '</div>'
          + '<div id="r2Wrap">' + listHtml + '</div>';
      } else {
        $("r2Wrap").innerHTML = listHtml;
      }
    }

    window.deleteR2Key = async key => {
      if (!confirm("Delete R2 file permanently? " + key)) return;
      await apiFetch("/api/r2/delete?key=" + encodeURIComponent(key), { method: "DELETE" });
      cache.r2 = cache.r2.filter(o => o.key !== key);
      toast("Deleted from R2 ✓");
      renderStats();
      renderActiveTab(true);
    };

    window.uploadMusicToR2 = async () => {
      const title = ($("musicTitleInp")?.value || "").trim();
      const artist = ($("musicArtistInp")?.value || "").trim() || "IndiaGram Audio";
      const file = $("musicFileInp")?.files?.[0];
      if (!title || !file) { alert("Enter title and select audio file."); return; }
      const form = new FormData();
      form.append("file", file);
      form.append("name", "music-" + Date.now() + "-" + file.name.replace(/[^a-zA-Z0-9._-]/g, "_"));
      const up = await apiFetch("/api/r2/upload", { method: "POST", body: form });
      await addDoc(collection(db, "audioTracks"), {
        title,
        artist,
        audioUrl: up.url,
        source: "cloudflare",
        isAdminTrack: true,
        creatorId: currentUser.uid,
        createdAt: serverTimestamp()
      });
      toast("Music uploaded & published 🎵");
      await window.refreshAllData();
    };
  </script>
</body>
</html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization"
        }
      });
    }

    if (url.pathname === "/" && (request.method === "GET" || request.method === "HEAD")) {
      return new Response(request.method === "HEAD" ? null : renderAdminHtml(), {
        headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
      });
    }

    if (url.pathname === "/health") {
      return jsonResponse({ ok: true, service: "indiagram-admin", bucketBound: !!env.MEDIA_BUCKET });
    }

    if (url.pathname.startsWith("/api/")) {
      try {
        await verifyFirebaseAdminRequest(request);
      } catch (err) {
        return jsonResponse({ error: err.message || "Unauthorized" }, 401);
      }

      if (!env.MEDIA_BUCKET) {
        return jsonResponse({ error: "MEDIA_BUCKET R2 binding not configured" }, 500);
      }

      if (url.pathname === "/api/r2/list" && request.method === "GET") {
        const cursor = url.searchParams.get("cursor") || undefined;
        const listed = await env.MEDIA_BUCKET.list({ limit: 500, cursor });
        const objects = (listed.objects || []).map(o => ({
          key: o.key,
          size: o.size,
          uploaded: o.uploaded
        }));
        return jsonResponse({ ok: true, objects, truncated: listed.truncated, cursor: listed.cursor || null });
      }

      if (url.pathname === "/api/r2/delete" && request.method === "DELETE") {
        const key = url.searchParams.get("key") || "";
        if (!key) return jsonResponse({ error: "Missing key" }, 400);
        await env.MEDIA_BUCKET.delete(key);
        return jsonResponse({ ok: true, deleted: key });
      }

      if (url.pathname === "/api/r2/upload" && request.method === "POST") {
        const form = await request.formData();
        const file = form.get("file");
        const name = form.get("name") || ("admin-" + Date.now());
        if (!file) return jsonResponse({ error: "Missing file" }, 400);
        await env.MEDIA_BUCKET.put(name, file.stream(), {
          httpMetadata: { contentType: file.type || "application/octet-stream" }
        });
        return jsonResponse({ ok: true, name, url: `${R2_PUBLIC_BASE}/${name}` });
      }

      return jsonResponse({ error: "Not found" }, 404);
    }

    return new Response("IndiaGram Admin Worker", { status: 404 });
  }
};
