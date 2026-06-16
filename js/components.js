/* ============================================================
   Shared Nav + Footer — edit here to update all pages at once
============================================================ */

const NAV_HTML = `
<header class="navbar" id="navbar">
  <div class="container">
    <nav class="nav-inner">
      <a href="/index.html" class="nav-logo">
        <div class="nav-logo-icon">
          <svg viewBox="0 0 24 24"><rect x="10.5" y="2" width="3" height="20" rx="1.5"/><rect x="4" y="7" width="16" height="3" rx="1.5"/></svg>
        </div>
        <div class="nav-logo-text">
          <strong>Providence Baptist</strong>
          <span>Louisville, Kentucky</span>
        </div>
      </a>

      <ul class="nav-links">
        <li><a href="/index.html">What We Believe</a></li>
        <li><a href="/sermons.html">Sermons</a></li>
        <li><a href="/announcements.html">Announcements</a></li>
        <li><a href="/gallery.html">Gallery</a></li>
        <li class="nav-dropdown">
          <a href="/resources.html">Resources</a>
          <div class="dropdown-menu">
            <a href="/resources.html#pastor">Messages from Our Pastor</a>
            <a href="/resources.html#archive">Baptist Sermon Archive</a>
            <a href="/resources.html#conference">Bible Conference Archives</a>
            <a href="/resources.html#literature">Christ-Centered Literature</a>
            <a href="/resources.html#children">Little Soldiers for Christ</a>
            <a href="/resources.html#marriage">Marriage Resources</a>
            <a href="/resources.html#churches">Churches of Like-Faith</a>
            <a href="/resources.html#cuba">Cuba Baptist / Spanish</a>
            <a href="/resources.html#european">European Baptist</a>
          </div>
        </li>
        <li><a href="/contact.html">Contact</a></li>
        <li><a href="https://www.youtube.com/channel/UC3hNvTWRM0XzzKtvUuYyQOA" target="_blank" class="nav-cta">Watch Live</a></li>
      </ul>

      <button class="nav-hamburger" id="hamburger" aria-label="Open menu">
        <span></span><span></span><span></span>
      </button>
    </nav>

    <nav class="nav-mobile" id="mobileNav">
      <a href="/index.html">What We Believe</a>
      <a href="/sermons.html">Sermons</a>
      <a href="/announcements.html">Announcements</a>
      <a href="/gallery.html">Gallery</a>
      <a href="/resources.html">Resources</a>
      <a href="/contact.html">Contact</a>
      <span class="nav-mobile-section">Resources</span>
      <a href="/resources.html#pastor">Messages from Our Pastor</a>
      <a href="/resources.html#archive">Baptist Sermon Archive</a>
      <a href="/resources.html#literature">Christ-Centered Literature</a>
      <a href="/resources.html#children">Little Soldiers for Christ</a>
      <a href="/resources.html#marriage">Marriage Resources</a>
      <a href="/resources.html#churches">Churches of Like-Faith</a>
      <a href="https://www.youtube.com/channel/UC3hNvTWRM0XzzKtvUuYyQOA" target="_blank">Watch on YouTube</a>
    </nav>
  </div>
</header>`;

const FOOTER_HTML = `
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="nav-logo-icon" style="width:36px;height:36px;">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="white"><rect x="10.5" y="2" width="3" height="20" rx="1.5"/><rect x="4" y="7" width="16" height="3" rx="1.5"/></svg>
          </div>
          <span style="color:white;font-family:'Playfair Display',serif;font-size:1.1rem;">Providence Baptist Church</span>
        </div>
        <p>A local, independent, Bible-believing Baptist congregation in Louisville, Kentucky, glorifying God and proclaiming the Gospel.</p>
        <div class="footer-social">
          <a href="https://www.facebook.com/PBCLouisvilleKentucky/" target="_blank" class="social-btn" aria-label="Facebook">
            <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
          </a>
          <a href="https://www.youtube.com/channel/UC3hNvTWRM0XzzKtvUuYyQOA" target="_blank" class="social-btn" aria-label="YouTube">
            <svg viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg>
          </a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Navigate</h4>
        <a href="/index.html">What We Believe</a>
        <a href="/sermons.html">Sermons</a>
        <a href="/announcements.html">Announcements</a>
        <a href="/gallery.html">Gallery</a>
        <a href="/contact.html">Contact Us</a>
      </div>
      <div class="footer-col">
        <h4>Sermons</h4>
        <a href="/resources.html#pastor">Pastor's Messages</a>
        <a href="https://www.youtube.com/channel/UC3hNvTWRM0XzzKtvUuYyQOA" target="_blank">YouTube Archive</a>
        <a href="/sermons.html">Audio Sermons</a>
        <a href="/resources.html#archive">Baptist Archive</a>
        <a href="/resources.html#conference">Bible Conferences</a>
      </div>
      <div class="footer-col">
        <h4>Resources</h4>
        <a href="/resources.html#literature">Christ-Centered Lit.</a>
        <a href="/resources.html#children">Little Soldiers</a>
        <a href="/resources.html#churches">Like-Faith Churches</a>
        <a href="/resources.html#marriage">Marriage Resources</a>
        <a href="/resources.html#cuba">Cuba / Spanish</a>
      </div>
    </div>
    <div class="footer-bottom">
      &copy; <span class="year"></span> Providence Baptist Church — Louisville, Kentucky. All Rights Reserved.
    </div>
  </div>
</footer>
<button class="scroll-top" id="scrollTop" aria-label="Back to top">
  <svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>
</button>`;

// Inject nav + footer
document.body.insertAdjacentHTML('afterbegin', NAV_HTML);
document.body.insertAdjacentHTML('beforeend', FOOTER_HTML);

// Set active nav link
document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
  if (a.href === window.location.href) a.classList.add('active');
});

// Copyright year
document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());

// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
});

// Hamburger
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  hamburger.classList.remove('open');
  mobileNav.classList.remove('open');
}));

// Scroll to top
document.getElementById('scrollTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
