/* Transitions from Okkernoot, https://okkernoot.dev/lib/#/c/Transitions. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Transitions.css");

const HTML = `
  <div style="padding: 24px 28px; width: 100%; max-width: 680px; margin: 0 auto; box-sizing: border-box">
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 14px">
      <div class="cf-seg" role="group" id="tm">
        <button data-part="option" aria-pressed="true" data-m="blur">Blur up</button>
        <button data-part="option" aria-pressed="false" data-m="grow">Shape grows</button>
        <button data-part="option" aria-pressed="false" data-m="fade">Crossfade</button>
        <button data-part="option" aria-pressed="false" data-m="panel">Panel</button>
      </div>
      <button data-part="play" class="cf-btn" id="tp" style="margin-left: auto"><svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M7 5v14l11-7z"></path>
        </svg>Play</button>
    </div>
    <div class="cf-tstage" id="ts">
      <div class="cf-tview ta">
        <div class="cf-meta" style="margin-bottom: 12px">Projects</div>
        <div class="cf-tcards">
          <div data-part="card" class="cf-tcard"><span class="cf-meta">Campaign</span><b>Winter deal</b></div>
          <div data-part="card" class="cf-tcard"><span class="cf-meta">Website</span><b>Northlight</b></div>
          <div data-part="card" class="cf-tcard"><span class="cf-meta">Onboarding</span><b>Time</b></div>
        </div>
        <p class="cf-item__s" style="margin-top: 16px">Click a card or Play.</p>
      </div>
      <div class="cf-tdetail tb">
        <span class="cf-meta">Campaign</span>
        <h3>Winter deal</h3>
        <p class="cf-sub" style="font-size: 14px; margin-bottom: 16px">Four ads on Meta and Google, live from December 8.</p>
        <button data-part="back" class="cf-btn"><svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m14 6-6 6 6 6"></path>
          </svg>Back</button>
      </div>
    </div>
  </div>
`;

customElements.define("okk-transitions", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Transitions";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, queryAll }) => {
      var st = query("#ts"),
        mode = "blur",
        busy = false,
        showA = true;
      var A = st.querySelector(".ta"),
        B = st.querySelector(".tb");
      B.style.display = "none";
      query("#tm").addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        mode = b.getAttribute("data-m");
      });
      function swap(out, inn) {
        var o = {
          blur: ["t-out-blur", "t-in-blur", 280],
          fade: ["t-out-fade", "t-in-fade", 200],
          panel: ["t-out-panel", "t-in-panel", 260],
        }[mode];
        out.classList.add(o[0]);
        setTimeout(function () {
          out.style.display = "none";
          out.classList.remove(o[0]);
          inn.style.display = "";
          inn.classList.add(o[1]);
          setTimeout(function () {
            inn.classList.remove(o[1]);
            busy = false;
          }, 540);
        }, o[2]);
      }
      function grow(card) {
        var d = B,
          r1 = card.getBoundingClientRect(),
          r0 = st.getBoundingClientRect();
        d.style.display = "";
        var r2 = d.getBoundingClientRect();
        var sx = r1.width / r2.width,
          sy = r1.height / r2.height,
          tx = r1.left - r2.left,
          ty = r1.top - r2.top;
        d.animate(
          [
            { transform: "translate(" + tx + "px," + ty + "px) scale(" + sx + "," + sy + ")", borderRadius: "16px" },
            { transform: "none", borderRadius: "20px" },
          ],
          { duration: 520, easing: "cubic-bezier(.22,1,.36,1)" },
        );
        d.querySelectorAll("h3,p,button").forEach(function (x, i) {
          x.animate(
            [
              { opacity: 0, filter: "blur(6px)" },
              { opacity: 1, filter: "none" },
            ],
            { duration: 360, delay: 180 + i * 50, fill: "backwards", easing: "ease-out" },
          );
        });
        setTimeout(function () {
          busy = false;
        }, 540);
      }
      function go(card) {
        if (busy) return;
        busy = true;
        if (showA) {
          if (mode === "grow") {
            grow(card || A.querySelector(".cf-tcard"));
          } else swap(A, B);
        } else {
          if (mode === "grow") {
            B.animate([{ opacity: 1 }, { opacity: 0, transform: "scale(.97)" }], {
              duration: 220,
              easing: "ease-out",
            }).onfinish = function () {
              B.style.display = "none";
              busy = false;
            };
          } else swap(B, A);
        }
        showA = !showA;
      }
      A.addEventListener("click", function (e) {
        var c = e.target.closest(".cf-tcard");
        if (c) go(c);
      });
      B.querySelector("button").addEventListener("click", function () {
        go();
      });
      query("#tp").addEventListener("click", function () {
        go();
      });
      queryAll(".cf-seg").forEach(function (seg) {
        var pill = document.createElement("span");
        pill.className = "cf-seg__pill cf-seg__pill--k";
        seg.prepend(pill);
        var last = null;
        function place(anim) {
          var on = seg.querySelector('[aria-pressed="true"]');
          if (!on) return;
          var L = on.offsetLeft,
            R = seg.clientWidth - on.offsetLeft - on.offsetWidth;
          if (anim && last !== null && L !== last) {
            var lead = "240ms var(--ease-out)",
              trail = "400ms var(--ease-out) 50ms";
            pill.style.transition =
              L > last ? "--pil-r " + lead + ", --pil-l " + trail : "--pil-l " + lead + ", --pil-r " + trail;
          } else {
            pill.style.transition = "none";
          }
          pill.style.setProperty("--pil-l", L + "px");
          pill.style.setProperty("--pil-r", R + "px");
          last = L;
        }
        seg.addEventListener("click", function (e) {
          var b = e.target.closest("button");
          if (!b) return;
          seg.querySelectorAll("button").forEach(function (x) {
            x.setAttribute("aria-pressed", x === b);
          });
          place(true);
        });
        (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
          place(false);
        });
        place(false);
        try {
          new ResizeObserver(function () {
            place(false);
          }).observe(seg);
        } catch (e) {}
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
