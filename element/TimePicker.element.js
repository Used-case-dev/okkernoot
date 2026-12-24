/* TimePicker from Okkernoot, https://okkernoot.dev/lib/#/c/TimePicker. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "TimePicker.css");

const HTML = `
  <div
    style="
    padding: 28px;
    display: flex;
    gap: 28px;
    flex-wrap: wrap;
    align-items: flex-start;
    width: 100%;
    max-width: 557px;
    margin: 0 auto;
    box-sizing: border-box;
    min-height: 340px;
  "
  >
    <div class="cf-field" style="width: 180px">
      <label id="tpl">Starts at</label>
      <div class="cf-dd" id="tp">
        <button data-part="time" class="cf-select" type="button" aria-expanded="true" aria-labelledby="tpl">
          <span style="display: flex; align-items: center; gap: 8px"><svg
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
              <circle cx="12" cy="12" r="8.5"></circle>
              <path d="M12 7.5V12l3 2"></path>
            </svg><b style="font-weight: 400" id="tpv">09:30</b></span>
          <svg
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
            <path d="m6 9 6 6 6-6"></path>
          </svg>
        </button>
        <div class="cf-pop" style="min-width: 0; width: fit-content">
          <div class="cf-timepick">
            <div class="cf-pop__scroll" data-col="h" role="listbox" aria-label="Hour"></div>
            <div class="cf-pop__scroll" data-col="m" role="listbox" aria-label="Minutes"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="cf-field">
      <label>Length</label>
      <div class="cf-seg" role="group" id="tpd">
        <button data-part="option" aria-pressed="false" data-m="30">30 min</button>
        <button data-part="option" aria-pressed="false" data-m="45">45 min</button>
        <button data-part="option" aria-pressed="true" data-m="60">1 hour</button>
        <button data-part="option" aria-pressed="false" data-m="90">1.5 hours</button>
      </div>
      <span class="cf-item__s" id="tps" style="margin-top: 6px"></span>
    </div>
  </div>
`;

customElements.define("okk-time-picker", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "TimePicker";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var dd = query("#tp"),
        b = dd.querySelector(".cf-select"),
        pop = dd.querySelector(".cf-pop"),
        H = dd.querySelector("[data-col=h]"),
        M = dd.querySelector("[data-col=m]"),
        out = query("#tpv"),
        sum = query("#tps"),
        seg = query("#tpd"),
        h = 9,
        m = 30,
        d = 60;
      function p(n) {
        return String(n).padStart(2, "0");
      }
      for (var i = 6; i <= 22; i++)
        H.insertAdjacentHTML("beforeend", '<button data-part=option type="button" role="option" data-v="' + i + '">' + p(i) + "</button>");
      [0, 15, 30, 45].forEach(function (x) {
        M.insertAdjacentHTML("beforeend", '<button data-part=option type="button" role="option" data-v="' + x + '">' + p(x) + "</button>");
      });
      function draw() {
        [
          [H, h],
          [M, m],
        ].forEach(function (c) {
          c[0].querySelectorAll("button").forEach(function (x) {
            x.setAttribute("aria-selected", +x.dataset.v === c[1]);
          });
        });
        out.textContent = p(h) + ":" + p(m);
        var e = h * 60 + m + d;
        sum.textContent = p(h) + ":" + p(m) + " to " + p(Math.floor(e / 60) % 24) + ":" + p(e % 60);
      }
      function jump() {
        var s = H.querySelector("[aria-selected=true]");
        if (s) H.scrollTop = s.offsetTop - H.offsetTop - 68;
      }
      H.addEventListener("click", function (e) {
        var x = e.target.closest("button");
        if (x) {
          h = +x.dataset.v;
          draw();
        }
      });
      M.addEventListener("click", function (e) {
        var x = e.target.closest("button");
        if (x) {
          m = +x.dataset.v;
          draw();
          pop.hidden = true;
          b.setAttribute("aria-expanded", false);
        }
      });
      b.addEventListener("click", function () {
        pop.hidden = !pop.hidden;
        b.setAttribute("aria-expanded", !pop.hidden);
        if (!pop.hidden) jump();
      });
      onPage(document, "click", function (e) {
        if (!dd.contains(e.target)) {
          pop.hidden = true;
          b.setAttribute("aria-expanded", false);
        }
      });
      var pill = document.createElement("span");
      pill.className = "cf-seg__pill cf-seg__pill--k";
      seg.prepend(pill);
      function place() {
        var on = seg.querySelector('[aria-pressed="true"]');
        pill.style.setProperty("--pil-l", on.offsetLeft + "px");
        pill.style.setProperty("--pil-r", seg.clientWidth - on.offsetLeft - on.offsetWidth + "px");
      }
      seg.addEventListener("click", function (e) {
        var x = e.target.closest("button");
        if (!x) return;
        seg.querySelectorAll("button").forEach(function (y) {
          y.setAttribute("aria-pressed", y === x);
        });
        d = +x.dataset.m;
        place();
        draw();
      });
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(place);
      place();
      draw();
      jump();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
