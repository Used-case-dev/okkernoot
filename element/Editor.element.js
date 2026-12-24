/* Editor from Okkernoot, https://okkernoot.dev/lib/#/c/Editor. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Editor.css");

const HTML = `
  <div class="cf-wrt" id="ed">
    <div class="cf-wrt__b" role="toolbar" aria-label="Text" hidden>
      <button data-part="bold" type="button" data-c="bold" aria-label="Bold"><b>B</b></button>
      <button data-part="italic" type="button" data-c="italic" aria-label="Italic"><i style="font-family: Georgia, serif">I</i></button>
      <button data-part="heading" type="button" data-c="h2" aria-label="Heading">H</button>
      <button data-part="mark" type="button" data-c="mark" aria-label="Mark">
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m5 19 1-4L16 5l3 3L9 18z"></path>
          <path d="m14 7 3 3"></path>
        </svg>
      </button>
      <button data-part="link" type="button" data-c="link" aria-label="Link">
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M10 13.500a4 4 0 0 0 6 .4l2.5-2.500a4 4 0 0 0-5.7-5.700L11.5 7"></path>
          <path d="M14 10.500a4 4 0 0 0-6-.4l-2.5 2.500a4 4 0 0 0 5.7 5.700l1.3-1.3"></path>
        </svg>
      </button>
    </div>
    <div
      data-part="your-text"
      class="cf-wrt__t"
      contenteditable="true"
      spellcheck="false"
      role="textbox"
      aria-multiline="true"
      aria-label="Your text"
    >
      <h1>The baker who starts at noon</h1>
      <p class="m">Emma Jansen, December 21</p>
      <p>Most bakers go to bed when you eat dinner. Not this one. <span id="eds">She sleeps in until seven</span>, walks the dog, and lights the oven when the lunch crowd is already leaving.</p>
      <img src="https://okkernoot.dev/lib/media/photos/bread.jpg" alt="Bread from the oven">
      <h2>Warm at five</h2>
      <p>The first bread comes out when people cycle home. That was the whole idea.</p>
      <ul>
        <li>One kind of bread a day</li>
        <li>Sold from the window</li>
        <li>Closed when it is gone</li>
      </ul>
    </div>
  </div>
`;

customElements.define("okk-editor", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Editor";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var w = query("#ed"),
        b = w.querySelector(".cf-wrt__b"),
        t = w.querySelector(".cf-wrt__t");
      function inn() {
        var s = getSelection();
        return s.rangeCount && !s.isCollapsed && t.contains(s.anchorNode) && t.contains(s.focusNode)
          ? s.getRangeAt(0)
          : null;
      }
      function up(tag) {
        var r = inn();
        if (!r) return null;
        var n = r.commonAncestorContainer;
        if (n.nodeType === 3) n = n.parentNode;
        return n.closest(tag);
      }
      function show() {
        var r = inn();
        if (!r) {
          b.hidden = true;
          return;
        }
        var q = r.getBoundingClientRect(),
          W = w.getBoundingClientRect(),
          x = Math.max(8, Math.min(W.width - b.offsetWidth - 8, q.left - W.left + q.width / 2 - b.offsetWidth / 2)),
          y = q.top - W.top - b.offsetHeight - 10;
        if (q.top < 64) y = q.bottom - W.top + 10;
        b.style.left = x + "px";
        b.style.top = y + "px";
        b.hidden = false;
        [].forEach.call(b.children, function (c) {
          var k = c.dataset.c,
            o =
              k === "bold" || k === "italic"
                ? document.queryCommandState(k)
                : !!up({ h2: "h2", mark: "mark", link: "a" }[k]);
          c.setAttribute("aria-pressed", o);
        });
      }
      b.addEventListener("pointerdown", function (e) {
        e.preventDefault();
      });
      b.onclick = function (e) {
        var c = e.target.closest("button");
        if (!c) return;
        var k = c.dataset.c,
          r = inn(),
          n;
        if (!r) return;
        if (k === "h2") document.execCommand("formatBlock", false, up("h2") ? "p" : "h2");
        else if (k === "mark") {
          n = up("mark");
          if (n) n.replaceWith.apply(n, n.childNodes);
          else {
            n = document.createElement("mark");
            try {
              r.surroundContents(n);
              getSelection().selectAllChildren(n);
            } catch (x) {}
          }
        } else if (k === "link") document.execCommand(up("a") ? "unlink" : "createLink", false, "https://example.com");
        else document.execCommand(k);
        show();
      };
      onPage(document, "selectionchange", show);
      t.addEventListener("keydown", function (e) {
        if ((e.metaKey || e.ctrlKey) && e.key === "k") {
          e.preventDefault();
          b.querySelector("[data-c=link]").click();
        }
      });
      onPage(window, "resize", show);
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
        getSelection().selectAllChildren(query("#eds"));
        show();
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
