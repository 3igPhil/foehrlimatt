/*
  Reads the content from data.js and puts it into the pages.
  Each function only runs if the page has the matching container
  (an element with that id), so one script works for every page.
*/

// Turns "2026-10-17" into a Date at local midnight.
function parseDate(text) {
  const [year, month, day] = text.split("-").map(Number);
  return new Date(year, month - 1, day);
}

// Midnight today, so events happening today still count as upcoming.
function today() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

// "Samstag, 17. Oktober 2026"
function formatDate(text) {
  return parseDate(text).toLocaleDateString("de-CH", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
}

function upcoming(list) {
  return list
    .filter(item => parseDate(item.date) >= today())
    .sort((a, b) => parseDate(a.date) - parseDate(b.date));
}

function newestFirst(list) {
  return [...list].sort((a, b) => parseDate(b.date) - parseDate(a.date));
}

// Escapes text so characters like < or & in data.js can't break the page.
function esc(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

// Landing page box "Nächste Events": the next few events as a short list.
// data-limit="3" on the container shows only the first 3.
function renderEventShortList() {
  const el = document.getElementById("event-short-list");
  if (!el) return;
  const limit = Number(el.dataset.limit) || Infinity;
  const events = upcoming(SITE_DATA.events).slice(0, limit);
  if (events.length === 0) {
    el.innerHTML = `<li class="muted">Die nächsten Events folgen in Kürze.</li>`;
    return;
  }
  // Same look as the opening hours: date left, time right, title on its own line
  el.innerHTML = events.map(e => `
    <li>
      <span>${esc(formatDate(e.date))}</span>
      <span class="opening-time">${e.time ? `${esc(e.time)} Uhr` : ""}</span>
      <span class="opening-note">${esc(e.title)}</span>
    </li>
  `).join("");
}

// List of upcoming opening days. data-limit="5" on the container shows only the first 5.
function renderOpeningList() {
  const el = document.getElementById("opening-list");
  if (!el) return;
  const limit = Number(el.dataset.limit) || Infinity;
  const days = upcoming(SITE_DATA.openingDays).slice(0, limit);
  if (days.length === 0) {
    el.innerHTML = `<li class="muted">Noch keine Daten eingetragen.</li>`;
    return;
  }
  el.innerHTML = days.map(d => `
    <li>
      <span>${esc(formatDate(d.date))}</span>
      <span class="opening-time">${esc(d.from)} – ${esc(d.to)} Uhr</span>
      ${d.note ? `<span class="opening-note">${esc(d.note)}</span>` : ""}
    </li>
  `).join("");
}

// Event cards. data-limit="3" on the container shows only the first 3.
function renderEvents() {
  const el = document.getElementById("event-list");
  if (!el) return;
  const limit = Number(el.dataset.limit) || Infinity;
  const events = upcoming(SITE_DATA.events).slice(0, limit);
  if (events.length === 0) {
    el.innerHTML = `<p class="muted">Zurzeit sind keine Anlässe geplant.</p>`;
    return;
  }
  el.innerHTML = events.map(e => `
    <article class="card">
      ${e.image
        ? `<img src="${esc(e.image)}" alt="${esc(e.title)}">`
        : `<div class="placeholder">Bild</div>`}
      <div class="card-body">
        <p class="card-date">${esc(formatDate(e.date))}${e.time ? `, ${esc(e.time)} Uhr` : ""}</p>
        <h3>${esc(e.title)}</h3>
        <p>${esc(e.text)}</p>
      </div>
    </article>
  `).join("");
}

// News posts, newest first. data-limit works the same as for events.
function renderNews() {
  const el = document.getElementById("news-list");
  if (!el) return;
  const limit = Number(el.dataset.limit) || Infinity;
  const posts = newestFirst(SITE_DATA.news).slice(0, limit);
  if (posts.length === 0) {
    el.innerHTML = `<p class="muted">Noch keine Neuigkeiten.</p>`;
    return;
  }
  el.innerHTML = posts.map(n => `
    <article class="news-item">
      <p class="card-date">${esc(formatDate(n.date))}</p>
      <h3>${esc(n.title)}</h3>
      <p>${esc(n.text)}</p>
    </article>
  `).join("");
}

// Skilift page: current status from data.js. Hidden when the text is empty.
function renderSkiliftStatus() {
  const el = document.getElementById("skilift-status");
  if (!el) return;
  el.textContent = SITE_DATA.skiliftStatus ?? "";
  el.hidden = !SITE_DATA.skiliftStatus;
}

// Skilift page: loads the webcam pictures and refreshes them every minute.
// The time at the end of the address stops the browser from showing an old saved picture.
function startWebcams() {
  const cams = document.querySelectorAll("img[data-webcam]");
  if (cams.length === 0) return;
  const refresh = () => cams.forEach(img => {
    img.src = `${img.dataset.webcam}?time=${Date.now()}`;
  });
  refresh();
  setInterval(refresh, 60000);
}

// Highlights the menu entry of the page you are on.
function markActiveNav() {
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach(a => {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });
}

// Booking form: Web3Forms needs the full address of the thank-you page
// (e.g. https://foehrlimatt.ch/danke.html). Building it from the current
// page means it stays correct on any domain, so it never needs editing.
function setFormRedirect() {
  const field = document.querySelector('#booking-form input[name="redirect"]');
  if (field) field.value = new URL("danke.html", location.href).href;
}

// Puts the current year into the footer.
function setYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

renderEventShortList();
renderOpeningList();
renderEvents();
renderNews();
renderSkiliftStatus();
startWebcams();
markActiveNav();
setFormRedirect();
setYear();
