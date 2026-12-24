/* ColorPicker from Okkernoot, https://okkernoot.dev/lib/#/c/ColorPicker. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ColorPicker.css");

const HTML = `
  <div
    style="padding: 28px; width: 100%; max-width: 330px; margin: 0 auto; box-sizing: border-box; min-height: 404px"
  >
    <div class="cf-field" style="width: 274px">
      <label id="cpl">Accent color</label>
      <div class="cf-dd" style="max-width: none">
        <button data-part="select" class="cf-select" type="button" aria-expanded="true" aria-labelledby="cpl">
          <span style="display: flex; align-items: center; gap: 8px"><i id="cpi" style="width: 16px; height: 16px; border-radius: 5px"></i><b style="font-weight: 400" id="cpt"></b></span>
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
        <div class="cf-pop" style="padding: 12px">
          <div class="cf-cpick">
            <div
              class="cf-cpick__sv"
              data-part="shade"
              data-drag
              id="cpsv"
              aria-label="Saturation and brightness"
            >
              <span class="cf-cpick__knob"></span>
            </div>
            <div data-part="hue" class="cf-cpick__hue" id="cphu" aria-label="Hue"><span class="cf-cpick__knob"></span></div>
            <div class="cf-swatchrow" id="cpsw" role="radiogroup" aria-label="Fixed colors"></div>
            <div class="cf-cpick__hex">
              <div class="cf-affix" style="flex: 1">
                <span>#</span>
                <input data-part="hex-code" id="cphex" maxlength="6" aria-label="Hex code" autocomplete="off">
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-color-picker", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ColorPicker";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var sv = query("#cpsv"),
        hu = query("#cphu"),
        sk = sv.querySelector(".cf-cpick__knob"),
        hk = hu.querySelector(".cf-cpick__knob"),
        hex = query("#cphex"),
        sw = query("#cpsw"),
        ci = query("#cpi"),
        ct = query("#cpt"),
        H = 0,
        S = 0,
        V = 0;
      var SW = ["2F5FE0", "5B5BD6", "F26B1D", "2F7D55", "C4332D", "D9A21B", "0A0A0B"];
      function h2r(x) {
        var n = parseInt(x, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }
      function r2h(r) {
        return r
          .map(function (v) {
            return Math.round(v).toString(16).padStart(2, "0");
          })
          .join("")
          .toUpperCase();
      }
      function hsv2rgb(h, s, v) {
        var f = function (n) {
          var k = (n + h / 60) % 6;
          return v - v * s * Math.max(Math.min(k, 4 - k, 1), 0);
        };
        return [f(5) * 255, f(3) * 255, f(1) * 255];
      }
      function rgb2hsv(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;
        var mx = Math.max(r, g, b),
          mn = Math.min(r, g, b),
          d = mx - mn,
          h = 0;
        if (d) {
          h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
          h *= 60;
          if (h < 0) h += 360;
        }
        return [h, mx ? d / mx : 0, mx];
      }
      function paint(fromHex) {
        var c = r2h(hsv2rgb(H, S, V)),
          hc = "#" + r2h(hsv2rgb(H, 1, 1));
        sv.style.setProperty("--hue", hc);
        sk.style.left = S * 100 + "%";
        sk.style.top = (1 - V) * 100 + "%";
        hk.style.left = (H / 360) * 100 + "%";
        sk.style.background = "#" + c;
        hk.style.background = hc;
        if (!fromHex) hex.value = c;
        ci.style.backgroundImage = "linear-gradient(#" + c + ",#" + c + ")";
        ct.textContent = "#" + c;
        sw.querySelectorAll("button").forEach(function (b) {
          b.setAttribute("aria-checked", b.dataset.c === c);
        });
      }
      function setHex(x) {
        var r = h2r(x),
          v = rgb2hsv(r[0], r[1], r[2]);
        H = v[0];
        S = v[1];
        V = v[2];
      }
      SW.forEach(function (c) {
        sw.insertAdjacentHTML(
          "beforeend",
          '<button data-part=option type="button" role="radio" aria-label="#' +
            c +
            '" data-c="' +
            c +
            '" style="background-image:linear-gradient(#' +
            c +
            ",#" +
            c +
            ')"></button>',
        );
      });
      sw.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (b) {
          setHex(b.dataset.c);
          paint();
        }
      });
      function drag(el, fn) {
        el.addEventListener("pointerdown", function (e) {
          el.setPointerCapture(e.pointerId);
          fn(e);
          el.onpointermove = fn;
          el.onpointerup = function () {
            el.onpointermove = null;
          };
        });
      }
      drag(sv, function (e) {
        var r = sv.getBoundingClientRect();
        S = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
        V = 1 - Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
        paint();
      });
      drag(hu, function (e) {
        var r = hu.getBoundingClientRect();
        H = Math.max(0, Math.min(359.9, ((e.clientX - r.left) / r.width) * 360));
        paint();
      });
      hex.addEventListener("input", function () {
        var x = hex.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
        hex.value = x.toUpperCase();
        if (x.length === 6) {
          setHex(x);
          paint(true);
        }
      });
      setHex("2F5FE0");
      paint();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
