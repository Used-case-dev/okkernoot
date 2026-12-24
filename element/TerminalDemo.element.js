/* TerminalDemo from Okkernoot, https://okkernoot.dev/lib/#/c/TerminalDemo. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "TerminalDemo.css");

const HTML = `
  <div class="cf-trm" id="td">
    <div>
      <header role="tablist">
        <button
          data-part="npm"
          type="button"
          role="tab"
          aria-selected="true"
          data-t="npm create light-room@latest"
        >npm</button>
        <button
          data-part="pnpm"
          type="button"
          role="tab"
          aria-selected="false"
          data-t="pnpm create light-room"
        >pnpm</button>
        <button data-part="bun" type="button" role="tab" aria-selected="false" data-t="bun create light-room">bun</button>
        <button data-part="copy" type="button" aria-label="Copy" data-c>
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
            <rect x="8" y="8" width="12" height="12" rx="2.5"></rect>
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
          </svg>
        </button>
      </header>
      <pre></pre>
    </div>
  </div>
`;

customElements.define("okk-terminal-demo", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "TerminalDemo";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#td"),
        p = w.querySelector("pre"),
        T = w.querySelectorAll("[data-t]"),
        cur = T[0].dataset.t,
        n = 0,
        calm = matchMedia("(prefers-reduced-motion: reduce)").matches,
        L = [
          ["What is it called?  ", "open-day", 500],
          ["Photos included?    ", "yes", 420],
          ["", ""],
          ["Made 14 files in 1.2 seconds", "", 700],
          ["Next: cd open-day, then start", "", 300],
        ];
      function wait(m) {
        return new Promise(function (r) {
          setTimeout(r, calm ? 0 : m);
        });
      }
      async function run() {
        var me = ++n;
        p.innerHTML = "<b>$ </b><b data-l></b><i></i>";
        var b = p.querySelector("[data-l]"),
          i = p.querySelector("i");
        await wait(350);
        for (var k = 1; k <= cur.length; k++) {
          if (me !== n) return;
          b.textContent = cur.slice(0, k);
          await wait(cur[k - 1] === " " ? 70 : 30 + Math.random() * 34);
        }
        await wait(520);
        for (var j = 0; j < L.length; j++) {
          if (me !== n) return;
          i.before("\n" + L[j][0]);
          if (L[j][1]) {
            await wait(420);
            var a = document.createElement("b");
            i.before(a);
            for (k = 1; k <= L[j][1].length; k++) {
              if (me !== n) return;
              a.textContent = L[j][1].slice(0, k);
              await wait(52);
            }
          }
          await wait(L[j][2] || 60);
        }
      }
      w.querySelector("header").onclick = function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if ("c" in b.dataset) {
          ContentFirst.copy(cur);
          return;
        }
        [].forEach.call(T, function (t) {
          t.setAttribute("aria-selected", t === b);
        });
        cur = b.dataset.t;
        run();
      };
      run();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
