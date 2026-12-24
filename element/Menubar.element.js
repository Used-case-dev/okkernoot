/* Menubar from Okkernoot, https://okkernoot.dev/lib/#/c/Menubar. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Menubar.css");

const HTML = `
  <div
    style="padding: 18px 22px; width: 100%; max-width: 332px; margin: 0 auto; box-sizing: border-box; min-height: 313px"
  >
    <div class="cf-menubar" id="mb" role="menubar">
      <div>
        <button data-part="file" type="button" role="menuitem" aria-haspopup="true" aria-expanded="false">File</button>
        <div class="cf-menu" hidden>
          <div data-part="menu-item" class="cf-menu__item">New document<span class="cf-kbd">⌘N</span></div>
          <div data-part="menu-item" class="cf-menu__item">Open<span class="cf-kbd">⌘O</span></div>
          <div data-part="menu-item" class="cf-menu__item">Make a copy</div>
          <hr>
          <div data-part="menu-item" class="cf-menu__item">Export as PDF</div>
          <div data-part="menu-item" class="cf-menu__item">Print<span class="cf-kbd">⌘P</span></div>
        </div>
      </div>
      <div>
        <button data-part="edit" type="button" role="menuitem" aria-haspopup="true" aria-expanded="true">Edit</button>
        <div class="cf-menu">
          <div data-part="menu-item" class="cf-menu__item">Undo<span class="cf-kbd">⌘Z</span></div>
          <div data-part="menu-item" class="cf-menu__item" aria-disabled="true">Again<span class="cf-kbd">⇧⌘Z</span></div>
          <hr>
          <div data-part="menu-item" class="cf-menu__item">Cut<span class="cf-kbd">⌘X</span></div>
          <div data-part="menu-item" class="cf-menu__item on">Copy<span class="cf-kbd">⌘C</span></div>
          <div data-part="menu-item" class="cf-menu__item">Paste<span class="cf-kbd">⌘V</span></div>
          <hr>
          <div data-part="menu-item" class="cf-menu__item">Find and replace<span class="cf-kbd">⌘F</span></div>
        </div>
      </div>
      <div>
        <button data-part="view" type="button" role="menuitem" aria-haspopup="true" aria-expanded="false">View</button>
        <div class="cf-menu" hidden>
          <div data-part="menu-item" class="cf-menu__item" data-tick><span class="tick">✓</span>Sidebar<span class="cf-kbd">⌘\\</span></div>
          <div data-part="menu-item" class="cf-menu__item" data-tick><span class="tick"></span>Count words</div>
          <div data-part="menu-item" class="cf-menu__item" data-tick><span class="tick">✓</span>Comments</div>
          <hr>
          <div data-part="menu-item" class="cf-menu__item">Zoom in<span class="cf-kbd">⌘+</span></div>
          <div data-part="menu-item" class="cf-menu__item">Zoom out<span class="cf-kbd">⌘-</span></div>
        </div>
      </div>
      <div>
        <button data-part="insert" type="button" role="menuitem" aria-haspopup="true" aria-expanded="false">Insert</button>
        <div class="cf-menu" hidden>
          <div data-part="menu-item" class="cf-menu__item">Image</div>
          <div data-part="menu-item" class="cf-menu__item">Table</div>
          <div data-part="menu-item" class="cf-menu__item">Task list</div>
          <div data-part="menu-item" class="cf-menu__item">Code</div>
        </div>
      </div>
      <div>
        <button data-part="help" type="button" role="menuitem" aria-haspopup="true" aria-expanded="false">Help</button>
        <div class="cf-menu" hidden>
          <div data-part="menu-item" class="cf-menu__item">Shortcuts<span class="cf-kbd">?</span></div>
          <div data-part="menu-item" class="cf-menu__item">What is new</div>
          <div data-part="menu-item" class="cf-menu__item">Contact</div>
        </div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-menubar", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Menubar";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var mb = query("#mb"),
        tops = [].slice.call(mb.children),
        openI = 1,
        since = 0;
      function show(i) {
        if (i !== openI) since = Date.now();
        openI = i;
        tops.forEach(function (t, k) {
          var on = k === i;
          t.querySelector("button").setAttribute("aria-expanded", on);
          t.querySelector(".cf-menu").hidden = !on;
        });
      }
      mb.addEventListener("click", function (e) {
        var b = e.target.closest("[role=menuitem]");
        if (b) {
          var i = tops.indexOf(b.parentNode);
          // hovering already opened it a moment ago: this click means open, not close
          show(openI === i && Date.now() - since > 400 ? -1 : i);
          return;
        }
        var it = e.target.closest(".cf-menu__item");
        if (!it) return;
        if (it.hasAttribute("data-tick")) {
          var t = it.querySelector(".tick");
          t.textContent = t.textContent ? "" : "✓";
          return;
        }
        show(-1);
      });
      mb.addEventListener("mouseover", function (e) {
        var b = e.target.closest("[role=menuitem]");
        if (b && openI > -1) show(tops.indexOf(b.parentNode));
      });
      onPage(document, "click", function (e) {
        if (!mb.contains(e.target)) show(-1);
      });
      onPage(document, "keydown", function (e) {
        if (openI < 0) return;
        if (e.key === "ArrowRight") show((openI + 1) % tops.length);
        if (e.key === "ArrowLeft") show((openI - 1 + tops.length) % tops.length);
        if (e.key === "Escape") show(-1);
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
