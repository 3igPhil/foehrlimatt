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
      <a href="index.html" class="logo">Skihütte</a>
      <nav class="site-nav">
        <a href="index.html">Start</a>
        <a href="news.html">News</a>
        <a href="bilder.html">Bilder</a>
        <a href="geschichte.html">Geschichte</a>
        <a href="team.html">Team</a>
        <a href="buchung.html">Buchung</a>
      </nav>
    </div>
  </header>
`;

const FOOTER_HTML = `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <h3>Skihütte</h3>
        <p>Riesmatt King<br>4317 Wegenstetten</p>
      </div>
      <div>
        <h3>Kontakt</h3>
        <!-- tel: and mailto: links let visitors call or write with one tap on a phone -->
        <p>
          <a href="tel:+41799604317">079 960 43 17</a><br>
          <a href="mailto:foehrlimatt@gmail.com">foehrlimatt@gmail.com</a>
        </p>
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
document.getElementById("site-footer").outerHTML = FOOTER_HTML;
