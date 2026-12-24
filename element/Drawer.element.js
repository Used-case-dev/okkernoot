/* Drawer from Okkernoot, https://okkernoot.dev/lib/#/c/Drawer. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Drawer.css");

const HTML = `
  <div class="cf-screenbox" style="padding: 20px; display: grid; place-items: center">
    <div
      class="cf-drawer is-open"
      id="drw"
      style="width: 360px; height: 580px; background: var(--surface-sunk)"
    >
      <div style="padding: 22px 20px">
        <div style="display: flex; align-items: center; margin-bottom: 14px">
          <div class="cf-h1" style="margin-right: auto">Classes</div>
          <button data-part="filters" class="cf-btn cf-btn--soft" type="button" id="drwo">Filters</button>
        </div>
        <div class="cf-rows">
          <div class="cf-item">
            <div>
              <div class="cf-item__t">Vinyasa flow</div>
              <div class="cf-item__s">Tue 07:30, Sanne</div>
            </div>
          </div>
          <div class="cf-item">
            <div>
              <div class="cf-item__t">Yin yoga</div>
              <div class="cf-item__s">Tue 19:00, Lina</div>
            </div>
          </div>
          <div class="cf-item">
            <div>
              <div class="cf-item__t">Hatha for beginners</div>
              <div class="cf-item__s">Wed 09:00, Sanne</div>
            </div>
          </div>
        </div>
      </div>
      <div class="cf-scrim"></div>
      <div class="cf-drawer__sheet" role="dialog" aria-label="Filters">
        <div class="cf-drawer__handle" data-part="drawer" data-drag></div>
        <div class="cf-drawer__body">
          <div class="cf-h2" style="margin-bottom: 16px">Filters</div>
          <div class="cf-meta" style="margin-bottom: 8px">Kind of class</div>
          <div class="cf-chips" data-chips style="margin-bottom: 18px">
            <button data-part="filter" class="cf-filter" type="button" aria-pressed="true">Vinyasa</button>
            <button data-part="filter" class="cf-filter" type="button" aria-pressed="false">Yin</button>
            <button data-part="filter" class="cf-filter" type="button" aria-pressed="true">Hatha</button>
            <button data-part="filter" class="cf-filter" type="button" aria-pressed="false">Meditation</button>
          </div>
          <div class="cf-meta" style="margin-bottom: 8px">Time of day</div>
          <div class="cf-chips" data-chips style="margin-bottom: 18px">
            <button data-part="filter" class="cf-filter" type="button" aria-pressed="true">Morning</button>
            <button data-part="filter" class="cf-filter" type="button" aria-pressed="false">Afternoon</button>
            <button data-part="filter" class="cf-filter" type="button" aria-pressed="false">Evening</button>
          </div>
          <div class="cf-meta" style="margin-bottom: 8px">Level</div>
          <div class="cf-chips" data-chips>
            <button data-part="filter" class="cf-filter" type="button" aria-pressed="false">Beginner</button>
            <button data-part="filter" class="cf-filter" type="button" aria-pressed="false">Advanced</button>
          </div>
        </div>
        <div class="cf-drawer__foot">
          <button
            data-part="clear"
            class="cf-btn cf-btn--text"
            type="button"
            id="drwx"
            style="margin-right: auto"
          >Clear</button>
          <button data-part="show-classes" class="cf-btn cf-btn--primary" type="button" id="drwb">Show 14 classes</button>
        </div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-drawer", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Drawer";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var d = query("#drw"),
        sh = d.querySelector(".cf-drawer__sheet"),
        b = query("#drwb"),
        y0 = 0,
        dy = 0,
        drag = false;
      function count() {
        var n = d.querySelectorAll(".cf-filter[aria-pressed=true]").length;
        b.textContent = "Show " + (n ? n * 4 + 2 : 31) + " classes";
      }
      function set(o) {
        d.classList.toggle("is-open", o);
        sh.style.transform = "";
      }
      d.querySelectorAll("[data-chips]").forEach(function (g) {
        g.addEventListener("click", function (e) {
          var x = e.target.closest(".cf-filter");
          if (x) {
            x.setAttribute("aria-pressed", x.getAttribute("aria-pressed") !== "true");
            count();
          }
        });
      });
      query("#drwx").onclick = function () {
        d.querySelectorAll(".cf-filter").forEach(function (x) {
          x.setAttribute("aria-pressed", "false");
        });
        count();
      };
      query("#drwo").onclick = function () {
        set(true);
      };
      d.querySelector(".cf-scrim").onclick = function () {
        set(false);
      };
      b.onclick = function () {
        set(false);
      };
      sh.addEventListener("pointerdown", function (e) {
        if (e.target.closest("button")) return;
        drag = true;
        y0 = e.clientY;
        dy = 0;
        sh.setPointerCapture(e.pointerId);
        sh.classList.add("is-drag");
      });
      sh.addEventListener("pointermove", function (e) {
        if (!drag) return;
        dy = Math.max(0, e.clientY - y0);
        sh.style.transform = "translateY(" + dy + "px)";
      });
      sh.addEventListener("pointerup", function () {
        if (!drag) return;
        drag = false;
        sh.classList.remove("is-drag");
        set(dy < 90);
      });
      count();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
