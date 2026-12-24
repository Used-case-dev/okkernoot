/* AgentMenu from Okkernoot, https://okkernoot.dev/lib/#/c/AgentMenu. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "AgentMenu.css");

const HTML = `
  <section class="cf-k x-am">
    <svg class="k" aria-hidden="true">
      <filter id="amr" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".0016 .012" numOctaves="3" seed="8"></feTurbulence>
        <feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.600 0 0 0 -1.050"></feColorMatrix>
      </filter>
      <g transform="rotate(-34 600 300)"><rect x="-500" y="-900" width="2400" height="2400" filter="url(#amr)"></rect></g>
    </svg>
    <h2>Your first automation</h2>
    <div class="x-am__v">
      <div class="x-am__n"><span class="x-am__i"><svg class="cf-i" viewBox="0 0 24 24"><path d="m8 5.5 10.5 6.5L8 18.5Z"></path></svg></span>New mail</div>
      <span class="x-am__l"></span>
      <button
        data-part="add-step"
        class="x-am__p"
        aria-label="Add a step"
        title="Add a step"
        aria-expanded="true"
      >
        <svg class="cf-i" viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"></path></svg>
      </button>
      <div class="x-am__m">
        <div class="x-am__z">
          <span>Then what?</span>
          <input data-part="find-step" placeholder="Find a step" aria-label="Find a step" tabindex="-1">
          <button data-part="search" aria-label="Search" title="Search">
            <svg class="cf-i" viewBox="0 0 24 24">
              <path d="M10.5 4.5a6 6 0 1 0 0 12 6 6 0 0 0 0-12ZM15 15l4.5 4.5"></path>
            </svg>
          </button>
        </div>
        <div></div>
      </div>
    </div>
  </section>
`;

customElements.define("okk-agent-menu", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "AgentMenu";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      const s = query(".x-am"),
        v = s.querySelector(".x-am__v"),
        p = s.querySelector(".x-am__p"),
        m = s.querySelector(".x-am__m"),
        i = m.querySelector("input"),
        zk = m.querySelector(".x-am__z"),
        l = m.lastElementChild,
        D = [
          ["Reply", "#7fc4ff", "M6 4.5 19 12 6 19.5 8.5 12Z"],
          [
            "Search files",
            "#ffd873",
            "M5 6c0-1.3 3-2.5 7-2.5S19 4.7 19 6s-3 2.5-7 2.5S5 7.3 5 6ZM5 6v12c0 1.3 3 2.5 7 2.5s7-1.2 7-2.5V6M5 12c0 1.3 3 2.5 7 2.5s7-1.2 7-2.5",
          ],
          ["If and else", "#ffbe78", "M4 12h5l5-6h6M9 12l5 6h6M17 3l3 3-3 3M17 15l3 3-3 3"],
          ["Ask a colleague", "#a9e0bd", "M5 5h14v10H11l-4 4v-4H5Z"],
          ["Wait", "#d8c7f5", "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM12 8v4l3 2"],
        ];
      let k = 0;
      l.innerHTML = D.map(
        ([t, c, d]) =>
          `<button data-part=step><span class="x-am__i"><svg class="cf-i" viewBox="0 0 24 24"><path d="${d}"/></svg></span>${t}</button>`,
      ).join("");
      const B = [...l.children],
        zicht = () => B.filter((b) => !b.hidden),
        mark = () => {
          const z = zicht();
          k = Math.max(0, Math.min(k, z.length - 1));
          B.forEach((b) => b.classList.toggle("now", b === z[k]));
        };
      mark();
      zk.querySelector("button").onclick = () => {
        const o = zk.classList.toggle("op");
        i.tabIndex = o ? 0 : -1;
        if (o) i.focus();
        else {
          i.value = "";
          i.oninput();
        }
      };
      const shut = (d) => {
        zk.classList.remove("op");
        i.tabIndex = -1;
        m.classList.toggle("shut", d);
        p.setAttribute("aria-expanded", !d);
        if (!d) {
          i.value = "";
          B.forEach((b) => (b.hidden = false));
          k = 0;
          mark();
        }
      };
      p.onclick = () => shut(!m.classList.contains("shut"));
      i.oninput = () => {
        B.forEach((b) => (b.hidden = !b.textContent.toLowerCase().includes(i.value.toLowerCase())));
        k = 0;
        mark();
      };
      i.onkeydown = (e) => {
        if (e.key === "ArrowDown") {
          k++;
          mark();
          e.preventDefault();
        }
        if (e.key === "ArrowUp") {
          k--;
          mark();
          e.preventDefault();
        }
        if (e.key === "Enter") zicht()[k]?.click();
        if (e.key === "Escape") shut(true);
      };
      B.forEach((b) => {
        b.onpointerenter = () => {
          k = zicht().indexOf(b);
          mark();
        };
        b.onclick = () => {
          const N = v.querySelectorAll(".x-am__n");
          if (N.length > 1) {
            N[1].nextSibling.remove();
            N[1].remove();
          }
          const n = document.createElement("div");
          n.className = "x-am__n";
          n.innerHTML = b.innerHTML;
          const q = document.createElement("span");
          q.className = "x-am__l";
          v.insertBefore(n, p);
          v.insertBefore(q, p);
          shut(true);
        };
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
