/* LogoLetters from Okkernoot, https://okkernoot.dev/lib/#/c/LogoLetters. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "LogoLetters.css");

const HTML = `
  <section class="x-ll">
    <h2 aria-label="Works with everything you use">
      <span aria-hidden="true">Works with</span>
      <span aria-hidden="true">everything you use</span>
    </h2>
    <div class="cf-seg" role="group" aria-label="What the letters turn into">
      <button data-part="word" type="button" aria-pressed="true" data-s="logos">Logos</button>
      <button data-part="word" type="button" aria-pressed="false" data-s="emoji">Emoji</button>
      <button data-part="word" type="button" aria-pressed="false" data-s="heads">Heads</button>
    </div>
  </section>
`;

customElements.define("okk-logo-letters", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "LogoLetters";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, repeat }) => {
      const SETS = {
        logos: [
          "slack",
          "figma",
          "notion",
          "googledrive",
          "linear",
          "googlecalendar",
          "gmail",
          "github",
          "hubspot",
          "asana",
          "trello",
          "discord",
          "airtable",
          "spotify",
          "whatsapp",
          "canva",
        ].map((n) => `https://okkernoot.dev/lib/media/brands-color/${n}.svg`),
        emoji: [
          "rocket",
          "gift",
          "bell",
          "brain",
          "camera",
          "headphones",
          "trophy",
          "key",
          "globe",
          "heart",
          "light-bulb",
          "umbrella",
          "shopping-bag",
          "paint-palette",
        ].map((n) => `https://okkernoot.dev/lib/media/emoji3d/thumbs/frosted/${n}.webp`),
        heads: [
          "man-20s",
          "woman-30s",
          "man-curls",
          "woman-60s",
          "man-headset",
          "woman-hijab",
          "man-60s",
          "woman-glasses",
          "woman-20s",
          "man-40s",
        ].map((n) => `https://okkernoot.dev/lib/media/heads/${n}.webp`),
      };
      const MONO = /notion|github/,
        MAX = 3,
        REACH = 0.75,
        LINGER = 280;
      /* The white pill slides to the chosen button. */
      const pill = (s) => {
        let p = s.querySelector(".cf-seg__pill");
        if (!p) {
          p = document.createElement("span");
          p.className = "cf-seg__pill cf-seg__pill--k";
          s.prepend(p);
          new ResizeObserver(() => pill(s)).observe(s);
        }
        const b = s.querySelector('[aria-pressed="true"]');
        p.style.setProperty("--pil-l", b.offsetLeft + "px");
        p.style.setProperty("--pil-r", s.clientWidth - b.offsetLeft - b.offsetWidth + "px");
      };
      const root = query(".x-ll"),
        h = root.querySelector("h2"),
        calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const rand = (a, b) => a + Math.random() * (b - a);
      let set = "logos",
        recent = [],
        point = null,
        raf = 0;
      Object.values(SETS)
        .flat()
        .forEach((src) => {
          new Image().src = src;
        });
      h.querySelectorAll("span").forEach((line) => {
        const text = line.textContent;
        line.textContent = "";
        for (const c of text) {
          if (c === " ") {
            line.append(" ");
            continue;
          }
          const el = document.createElement("i");
          el.className = "ch";
          el.innerHTML = '<i class="g"></i><i class="o"></i>';
          el.firstChild.textContent = c;
          line.append(el);
        }
      });
      const chars = [...h.querySelectorAll(".ch")].map((el) => ({ el, o: el.lastChild, on: false, last: 0 }));
      /* A letter keeps its own width. Only while a picture sits on it, the width is fixed, measured at that moment. */
      function show(c) {
        const size = parseFloat(getComputedStyle(h).fontSize),
          wide = c.el.firstChild.offsetWidth;
        let src;
        do src = SETS[set][Math.floor(Math.random() * SETS[set].length)];
        while (recent.includes(src));
        recent = [src, ...recent].slice(0, 6);
        clearTimeout(c.t);
        c.el.style.setProperty("--w", wide + "px");
        c.el.style.setProperty("--on", Math.max(wide, size * 0.82) + "px");
        c.o.style.backgroundImage = `url("${src}")`;
        c.o.classList.toggle("mono", MONO.test(src));
        c.o.style.setProperty("--r", rand(-14, 14) + "deg");
        c.o.style.setProperty("--r0", rand(-40, 40) + "deg");
        c.o.style.setProperty("--k", rand(0.95, 1.1));
        c.o.offsetWidth;
        c.el.classList.add("on");
        c.on = true;
      }
      function hide(c) {
        c.el.classList.remove("on");
        c.on = false;
        c.t = setTimeout(() => c.el.style.removeProperty("--w"), 600);
      }
      function tick() {
        raf = 0;
        const now = performance.now(),
          size = parseFloat(getComputedStyle(h).fontSize);
        const close = !point
          ? []
          : chars
              .map((c) => {
                const b = c.el.getBoundingClientRect();
                return { c, d: Math.hypot(b.left + b.width / 2 - point.x, (b.top + b.height / 2 - point.y) * 1.6) };
              })
              .filter((x) => x.d < REACH * size)
              .sort((a, b) => a.d - b.d)
              .slice(0, MAX)
              .map((x) => x.c);
        close.forEach((c) => {
          c.last = now;
          if (!c.on) show(c);
        });
        chars.forEach((c) => {
          if (c.on && !c.demo && !close.includes(c) && now - c.last > LINGER) hide(c);
        });
        if (point || chars.some((c) => c.on && !c.demo)) raf = requestAnimationFrame(tick);
      }
      const wake = () => {
        if (!raf) raf = requestAnimationFrame(tick);
      };
      /* Before anyone points at it, and on a phone, a few letters change by themselves. */
      function hint(n, stay) {
        chars
          .filter((c) => !c.on)
          .sort(() => Math.random() - 0.5)
          .slice(0, n)
          .forEach((c, i) =>
            setTimeout(() => {
              c.demo = true;
              show(c);
              setTimeout(() => {
                c.demo = false;
                hide(c);
              }, stay);
            }, i * 90),
          );
      }
      if (!calm) {
        h.addEventListener("pointermove", (e) => {
          point = { x: e.clientX, y: e.clientY };
          wake();
        });
        h.addEventListener("pointerleave", () => {
          point = null;
          wake();
        });
        setTimeout(() => hint(4, 3600), 500);
        repeat(() => {
          if (!point && !document.hidden) hint(3, 1900);
        }, 4600);
      }
      pill(root.querySelector(".cf-seg"));
      root.querySelector(".cf-seg").addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        set = b.dataset.s;
        recent = [];
        b.parentNode.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
        pill(b.parentNode);
        if (!calm) hint(4, 1900);
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
