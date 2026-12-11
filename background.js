// Keeps the toolbar badge current. Firefox loads lib.js via manifest "scripts"; Edge/Chrome via importScripts.
if (typeof importScripts === "function" && typeof BH === "undefined") importScripts("lib.js");

chrome.runtime.onInstalled.addListener(function () { BH.updateBadge(); });
chrome.runtime.onStartup.addListener(function () { BH.updateBadge(); });
chrome.storage.onChanged.addListener(function (c, area) {
  if (area === "local" && c.region) BH.updateBadge();
});
BH.updateBadge();
