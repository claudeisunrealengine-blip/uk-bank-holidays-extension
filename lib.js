// Shared helpers (popup and background). Local data only, no network.
var BH = (function () {
  const REGIONS = {
    "england-and-wales": "England and Wales",
    "scotland": "Scotland",
    "northern-ireland": "Northern Ireland"
  };
  const DEFAULT_REGION = "england-and-wales";

  function todayUTC() {
    const n = new Date();
    return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
  }
  function parse(s) {
    const p = s.split("-").map(Number);
    return Date.UTC(p[0], p[1] - 1, p[2]);
  }
  function daysUntil(s) {
    return Math.round((parse(s) - todayUTC()) / 86400000);
  }
  async function load() {
    const r = await fetch(chrome.runtime.getURL("data/bank-holidays.json"));
    return r.json();
  }
  async function getRegion() {
    const o = await chrome.storage.local.get("region");
    return REGIONS[o.region] ? o.region : DEFAULT_REGION;
  }
  function next(data, region, count) {
    return (data[region] || [])
      .map(function (h) { return { date: h.date, title: h.title, days: daysUntil(h.date) }; })
      .filter(function (h) { return h.days >= 0; })
      .slice(0, count);
  }
  async function updateBadge() {
    const data = await load();
    const region = await getRegion();
    const n = next(data, region, 1)[0];
    const act = chrome.action;
    if (!n) { await act.setBadgeText({ text: "" }); return; }
    await act.setBadgeText({ text: String(n.days) });
    await act.setBadgeBackgroundColor({ color: "#1f7a40" });
    await act.setTitle({ title: "UK Bank Holidays: " + n.title + " in " + n.days + (n.days === 1 ? " day" : " days") });
  }
  return { REGIONS: REGIONS, DEFAULT_REGION: DEFAULT_REGION, load: load, getRegion: getRegion, next: next, updateBadge: updateBadge };
})();
