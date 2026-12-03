(() => {
  "use strict";
  const key = "portfolio-analytics-v1";
  const ttl = 180 * 86400000;
  const panel = document.getElementById("analytics-panel");
  const settings = document.getElementById("analytics-settings");
  const yes = document.getElementById("analytics-yes");
  const no = document.getElementById("analytics-no");
  if (!panel || !settings || !yes || !no) return;
  let loaded = false;
  let blocked = false;
  let timer;
  function read() {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      return v && ["yes", "no"].includes(v.choice) && Number.isFinite(v.until) && v.until > Date.now() ? v : null;
    } catch { return null; }
  }
  function load() {
    if (loaded || blocked || read()?.choice !== "yes" || location.hostname !== "kvminski.github.io" || location.protocol !== "https:") return;
    loaded = true;
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://static.cloudflareinsights.com/beacon.min.js";
    script.setAttribute("data-cf-beacon", JSON.stringify({token: "baffd4f1cec840efb9b6880c87eececc", spa: false}));
    document.body.append(script);
  }
  function sync() {
    clearTimeout(timer);
    const v = read();
    if (loaded && (blocked || v?.choice !== "yes")) { location.replace(location.pathname + location.search + "#analytics-disabled"); location.reload(); return; }
    if (!v) panel.hidden = false;
    if (v) timer = setTimeout(sync, Math.min(2147483647, Math.max(1, v.until - Date.now())));
  }
  // A URL fragment provides a fail-closed fallback if storage cannot be changed.
  if (location.hash === "#analytics-disabled") {
    blocked = true;
    panel.hidden = false;
  }
  function choose(choice) {
    let saved = false;
    try {
      localStorage.setItem(key, JSON.stringify({choice, until: Date.now() + ttl}));
      saved = read()?.choice === choice;
    } catch {}
    if (!saved) {
      try { localStorage.removeItem(key); } catch {}
      blocked = true;
      if (loaded) { sync(); return; }
      panel.hidden = true;
      settings.focus();
      return;
    }
    blocked = false;
    if (location.hash === "#analytics-disabled") history.replaceState(null, "", location.pathname + location.search);
    panel.hidden = true;
    if (choice === "no" && loaded) { location.reload(); return; }
    if (choice === "yes") load();
    sync();
    settings.focus();
  }
  settings.hidden = false;
  settings.addEventListener("click", () => { panel.hidden = false; no.focus(); });
  yes.addEventListener("click", () => choose("yes"));
  no.addEventListener("click", () => choose("no"));
  window.addEventListener("storage", event => { if (event.key === key || event.key === null) sync(); });
  window.addEventListener("pageshow", sync);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) sync(); });
  if (!blocked) load();
  sync();
})();
