/* TableOfContents from Okkernoot, https://okkernoot.dev/lib/#/c/TableOfContents. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "TableOfContents.css");

const HTML = `
  <div class="cf-tocwrap" style="height: 460px">
    <article class="cf-tocwrap__art" id="toca">
      <h2 id="t1">Make an upload link</h2>
      <img
        src="https://okkernoot.dev/lib/media/photos/desk-laptop.jpg"
        alt=""
        style="
        width: 100%;
        max-width: 560px;
        height: 150px;
        object-fit: cover;
        border-radius: 14px;
        display: block;
        margin-bottom: 12px;
      "
      >
      <p>Pick the client and the campaign. The link works for seven days and asks for no account.</p>
      <h2 id="t2">What the client sees</h2>
      <img
        src="https://okkernoot.dev/lib/media/photos/cafe-latte.jpg"
        alt=""
        style="
        width: 100%;
        max-width: 560px;
        height: 150px;
        object-fit: cover;
        border-radius: 14px;
        display: block;
        margin-bottom: 12px;
      "
      >
      <p>A page with your logo, the questions from the brief and a place for images.</p>
      <h2 id="t3">Files and sizes</h2>
      <img
        src="https://okkernoot.dev/lib/media/photos/home-living.jpg"
        alt=""
        style="
        width: 100%;
        max-width: 560px;
        height: 150px;
        object-fit: cover;
        border-radius: 14px;
        display: block;
        margin-bottom: 12px;
      "
      >
      <p>Photos, videos and PDFs up to 2 GB. The sizes 9:16, 4:5 and 1:1 come from the same image.</p>
      <h2 id="t4">Lining up the ads</h2>
      <img
        src="https://okkernoot.dev/lib/media/photos/sun-woman.jpg"
        alt=""
        style="
        width: 100%;
        max-width: 560px;
        height: 150px;
        object-fit: cover;
        border-radius: 14px;
        display: block;
        margin-bottom: 12px;
      "
      >
      <p>The ads wait, paused. You turn them on yourself.</p>
      <h2 id="t5">Cancelling</h2>
      <p>Cancel any month. You can download your files for 30 days after that.</p>
    </article>
    <nav class="cf-toc" id="toc" aria-label="Contents">
      <div class="cf-meta">Contents</div>
      <span class="cf-toc__bar"></span>
      <a data-part="chapter" href="#t1">Make an upload link</a>
      <a data-part="chapter" href="#t2">What the client sees</a>
      <a data-part="chapter" href="#t3">Files and sizes</a>
      <a data-part="chapter" href="#t4">Lining up the ads</a>
      <a data-part="chapter" href="#t5">Cancelling</a>
    </nav>
  </div>
`;

customElements.define("okk-table-of-contents", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "TableOfContents";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, byId }) => {
      var art = query("#toca"),
        toc = query("#toc"),
        as = [].slice.call(toc.querySelectorAll("a")),
        hs = as.map(function (a) {
          return byId(a.getAttribute("href").slice(1));
        }),
        bar = toc.querySelector(".cf-toc__bar");
      toc.style.setProperty("--toc-h", as[as.length - 1].offsetTop + as[as.length - 1].offsetHeight - 56 + "px");
      function spy() {
        var y = art.scrollTop + 40,
          cur = 0;
        hs.forEach(function (h, i) {
          if (h.offsetTop - art.offsetTop <= y) cur = i;
        });
        if (art.scrollTop + art.clientHeight >= art.scrollHeight - 4) cur = hs.length - 1;
        as.forEach(function (a, i) {
          a.classList.toggle("is-on", i === cur);
          a.classList.toggle("is-done", i < cur);
        });
        var a = as[cur];
        bar.style.height = a.offsetTop + a.offsetHeight - 56 + "px";
      }
      art.addEventListener("scroll", spy);
      as.forEach(function (a, i) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          art.scrollTop = hs[i].offsetTop - art.offsetTop - 24;
        });
      });
      spy();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
