(async function () {
  const sel = document.getElementById("region");
  const list = document.getElementById("list");
  const data = await BH.load();
  let region = await BH.getRegion();

  Object.keys(BH.REGIONS).forEach(function (k) {
    const o = document.createElement("option");
    o.value = k;
    o.textContent = BH.REGIONS[k];
    sel.appendChild(o);
  });
  sel.value = region;

  function render() {
    list.textContent = "";
    const items = BH.next(data, region, 5);
    if (!items.length) {
      const li = document.createElement("li");
      li.textContent = "No later dates bundled. Please update the extension.";
      list.appendChild(li);
      return;
    }
    items.forEach(function (h) {
      const li = document.createElement("li");
      const left = document.createElement("div");
      const t = document.createElement("div");
      t.textContent = h.title;
      const w = document.createElement("div");
      w.className = "when";
      const [y, m, d] = h.date.split("-").map(Number);
      w.textContent = new Date(y, m - 1, d).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      left.appendChild(t);
      left.appendChild(w);
      const days = document.createElement("div");
      days.className = "days";
      days.textContent = h.days === 0 ? "Today" : h.days === 1 ? "1 day" : h.days + " days";
      li.appendChild(left);
      li.appendChild(days);
      list.appendChild(li);
    });
  }

  sel.addEventListener("change", async function () {
    region = sel.value;
    await chrome.storage.local.set({ region: region });
    render();
  });
  render();
  BH.updateBadge();
})();
