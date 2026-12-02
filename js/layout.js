/*
  ============================================================
  HEADER (menu) AND FOOTER: shared by every page.
  ============================================================
  Change them here once and every page is updated.
  Each page has two empty placeholders:
    <div id="site-header"></div>   and   <div id="site-footer"></div>
  which this script replaces with the HTML below.
*/

const HEADER_HTML = `
  <header class="site-header">
    <div class="container">
      <a href="index.html" class="logo">
        <!-- The logo file is black; css/style.css shows it in white on the green header -->
        <img src="images/logo-foehrlimatt-huettenteam-schwarz.svg" alt="" width="52" height="52">
        Föhrlimatt
      </a>
      <nav class="site-nav">
        <a href="index.html">Start</a>
        <a href="news.html">News</a>
        <a href="bilder.html">Bilder</a>
        <a href="geschichte.html">Geschichte</a>
        <a href="team.html">Team</a>
        <a href="buchung.html">Kontakt</a>
      </nav>
    </div>
  </header>
`;

const FOOTER_HTML = `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <h3>Skihütte</h3>
        <p>Riesmatt<br>4317 Wegenstetten</p>
      </div>
      <div>
        <h3>Kontakt</h3>
        <p>Am liebsten per WhatsApp oder E-Mail – wir antworten so schnell wie möglich.</p>

        <!--
          Contact links with icons. The icons are drawn right here (SVG),
          so nothing is loaded from WhatsApp or Instagram until someone clicks.
          WhatsApp: wa.me/ + number in international format without + or spaces.
          Instagram: instagram.com/ + account name (without @).
        -->
        <ul class="contact-links">
          <li>
            <a href="https://wa.me/41799604317" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                <path d="M9.2 7.6c.3-.3.8-.3 1 .1l.9 1.6c.2.3.1.7-.1.9l-.6.6c.5 1.1 1.4 2 2.5 2.5l.6-.6c.2-.2.6-.3.9-.1l1.6.9c.4.2.4.7.1 1l-.8.8c-.6.6-1.6.7-2.4.3a9 9 0 0 1-4-4c-.4-.8-.3-1.8.3-2.4Z" fill="currentColor"/>
              </svg>
              WhatsApp 079 960 43 17
            </a>
          </li>
          <li>
            <a href="mailto:foehrlimatt@gmail.com">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2"/>
                <path d="m3 7 9 6 9-6"/>
              </svg>
              foehrlimatt@gmail.com
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/foehrlimatt4317/" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
              Instagram
            </a>
          </li>
        </ul>
      </div>
      <div>
        <h3>Rechtliches</h3>
        <p><a href="impressum.html">Impressum &amp; Datenschutz</a></p>
        <p>&copy; <span id="year"></span> Skihütte</p>
      </div>
    </div>
  </footer>
`;

document.getElementById("site-header").outerHTML = HEADER_HTML;

// Logo as the small icon in the browser tab, added here so it's on every page.
// logo-favicon.svg is a copy of the logo that turns white in dark mode.
const favicon = document.createElement("link");
favicon.rel = "icon";
favicon.type = "image/svg+xml";
favicon.href = "images/logo-favicon.svg";
document.head.appendChild(favicon);
document.getElementById("site-footer").outerHTML = FOOTER_HTML;
