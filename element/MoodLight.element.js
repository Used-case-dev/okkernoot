/* MoodLight from Okkernoot, https://okkernoot.dev/lib/#/c/MoodLight. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "MoodLight.css");

const HTML = `
  <div class="cf-mdl" id="ml" style="--l: 0.7; --c: #ffb45c">
    <div
      data-part="brightness"
      class="cf-mdl__r"
      role="slider"
      tabindex="0"
      aria-label="Brightness"
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <img src="https://okkernoot.dev/lib/media/photos/living-room.jpg" alt="">
      <b></b>
      <u></u>
    </div>
    <header>
      <h2>Living room<small></small></h2>
      <button
        data-part="lamp"
        class="cf-mdl__s"
        type="button"
        role="switch"
        aria-checked="true"
        aria-label="Lamp"
      ></button>
    </header>
    <div class="cf-mdl__p" role="group" aria-label="Moments"></div>
  </div>
`;

customElements.define("okk-mood-light", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "MoodLight";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#ml"),
        r = w.querySelector(".cf-mdl__r"),
        b = r.querySelector("b"),
        s = w.querySelector(".cf-mdl__s"),
        p = w.querySelector(".cf-mdl__p"),
        M = [
          ["Morning", 0.92, "#dfeaff", "Cool and bright"],
          ["Dinner", 0.62, "#ffc27a", "Warm"],
          ["Film", 0.24, "#ff8f4a", "Low and orange"],
          ["Night", 0.06, "#ff5a2a", "Just enough to walk"],
        ],
        l = 0.62,
        c = 1,
        on = 1,
        sh = 0.62,
        raf;
      p.innerHTML = M.map(function (m, i) {
        return (
          '<button data-part=mood type="button" data-m="' +
          i +
          '" style="--k:' +
          m[2] +
          ";--o:" +
          (0.35 + m[1] * 0.65) +
          '"><i></i>' +
          m[0] +
          "</button>"
        );
      }).join("");
      function draw() {
        var v = on ? l : 0;
        w.style.setProperty("--l", v.toFixed(3));
        b.textContent = Math.round(v * 100) + "%";
        r.setAttribute("aria-valuenow", Math.round(v * 100));
        s.setAttribute("aria-checked", !!on);
        w.querySelector("h2 small").textContent = on ? (c < 0 ? "Your own light" : M[c][3]) : "Off";
        [].forEach.call(p.children, function (x, i) {
          x.setAttribute("aria-pressed", !!on && i === c);
        });
      }
      function to(v) {
        cancelAnimationFrame(raf);
        var a = l,
          t0 = performance.now();
        (function f(t) {
          var k = Math.min(1, (t - t0) / 500);
          k = 1 - Math.pow(1 - k, 3);
          l = a + (v - a) * k;
          draw();
          if (k < 1) raf = requestAnimationFrame(f);
        })(t0);
      }
      p.onclick = function (e) {
        var x = e.target.closest("[data-m]");
        if (!x) return;
        c = +x.dataset.m;
        on = 1;
        w.style.setProperty("--c", M[c][2]);
        to(M[c][1]);
      };
      s.onclick = function () {
        on = on ? 0 : 1;
        draw();
      };
      var d = null;
      r.addEventListener("pointerdown", function (e) {
        cancelAnimationFrame(raf);
        d = { y: e.clientY, l: on ? l : 0 };
        on = 1;
        r.setPointerCapture(e.pointerId);
      });
      r.addEventListener("pointermove", function (e) {
        if (!d) return;
        l = Math.max(0, Math.min(1, d.l - ((e.clientY - d.y) / r.clientHeight) * 1.2));
        c = -1;
        draw();
      });
      ["pointerup", "pointercancel"].forEach(function (t) {
        r.addEventListener(t, function () {
          d = null;
          draw();
        });
      });
      r.addEventListener("keydown", function (e) {
        var k = { ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05 }[e.key];
        if (!k) return;
        e.preventDefault();
        on = 1;
        c = -1;
        l = Math.max(0, Math.min(1, l + k));
        draw();
      });
      w.style.setProperty("--c", M[1][2]);
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
