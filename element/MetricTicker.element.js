/* MetricTicker from Okkernoot, https://okkernoot.dev/lib/#/c/MetricTicker. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "MetricTicker.css");

const HTML = `
  <div class="cf-tick2" id="mk">
    <span>Loaves baked since 1998</span>
    <div class="cf-tick2__n" aria-hidden="true"></div>
    <span><span class="up"></span> since you opened this page</span>
  </div>
`;

customElements.define("okk-metric-ticker", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "MetricTicker";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, repeat }) => {
      var w = query("#mk"),
        n = w.querySelector(".cf-tick2__n"),
        u = w.querySelector(".up"),
        v = 4182936,
        s = v;
      function draw() {
        var t = v.toLocaleString("en-US").split("");
        if (n.children.length !== t.length)
          n.innerHTML = t
            .map(function (c, i) {
              return /\d/.test(c)
                ? '<span style="--i:' +
                    (t.length - i) +
                    '"><i>' +
                    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
                      .map(function (k) {
                        return "<b>" + k + "</b>";
                      })
                      .join("") +
                    "</i></span>"
                : "<span>" + c + "</span>";
            })
            .join("");
        requestAnimationFrame(function () {
          t.forEach(function (c, i) {
            var e = n.children[i].querySelector("i");
            if (e) e.style.translate = "0 -" + c + "em";
          });
        });
        w.setAttribute("aria-label", v.toLocaleString("en-US") + " loaves");
        u.textContent = v - s;
      }
      draw();
      repeat(function () {
        if (!document.hidden) {
          v += 1 + Math.floor(Math.random() * 4);
          draw();
        }
      }, 1900);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
