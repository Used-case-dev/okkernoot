/* Availability from Okkernoot, https://okkernoot.dev/lib/#/c/Availability. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Availability.css");

const HTML = `
  <div style="padding: 22px 28px; width: 100%; max-width: 640px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-set-h">
      <div class="cf-h1">Available</div>
      <button data-part="day-on" class="cf-btn" type="button" id="avc">Monday to all working days</button>
    </div>
    <div id="avl"></div>
  </div>
`;

customElements.define("okk-availability", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Availability";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var D = [
          [
            "Monday",
            [
              ["09:00", "12:00"],
              ["13:00", "17:00"],
            ],
          ],
          ["Tuesday", [["09:00", "17:00"]]],
          ["Wednesday", [["09:00", "17:00"]]],
          ["Thursday", [["13:00", "21:00"]]],
          ["Friday", [["09:00", "15:00"]]],
          ["Saturday", []],
          ["Sunday", []],
        ],
        L = query("#avl");
      var P =
          '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
        X =
          '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
      function draw() {
        L.innerHTML = D.map(function (d, i) {
          var on = d[1].length > 0;
          return (
            '<div class="cf-avl"><label><button data-part=toggle class="cf-toggle" type="button" role="switch" aria-checked="' +
            on +
            '" aria-label="' +
            d[0] +
            '" data-t="' +
            i +
            '"></button>' +
            d[0] +
            '</label><div class="cf-avl__ranges">' +
            (on
              ? d[1]
                  .map(function (r, k) {
                    return (
                      '<div class="cf-avl__r"><button data-part=from class="cf-tbtn" type="button" data-u="' +
                      i +
                      "-" +
                      k +
                      '-0">' +
                      r[0] +
                      '</button>to<button data-part=until class="cf-tbtn" type="button" data-u="' +
                      i +
                      "-" +
                      k +
                      '-1">' +
                      r[1] +
                      "</button>" +
                      (k === d[1].length - 1
                        ? '<button data-part=add-block class="cf-ib" type="button" data-tip="Add a block" aria-label="Add a block" data-a="' +
                          i +
                          '">' +
                          P +
                          "</button>"
                        : "") +
                      '<button data-part=remove class="cf-ib" type="button" data-tip="Remove" data-tip-align="end" aria-label="Remove" data-r="' +
                      i +
                      "-" +
                      k +
                      '">' +
                      X +
                      "</button></div>"
                    );
                  })
                  .join("")
              : '<div class="cf-avl__off">Not available</div>') +
            "</div></div>"
          );
        }).join("");
      }
      L.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.u) {
          e.stopPropagation();
          var u = b.dataset.u.split("-"),
            rr = D[+u[0]][1][+u[1]],
            o = [];
          for (var h = 7; h < 23; h++) {
            var s = String(h).padStart(2, "0") + ":00";
            if (u[2] === "0" ? s < rr[1] : s > rr[0]) o.push(s);
          }
          ContentFirst.menu(b, o, function (x) {
            rr[+u[2]] = x;
            ContentFirst.smooth(draw, ".cf-avl");
          });
          return;
        }
        if (b.dataset.t) {
          var d = D[+b.dataset.t];
          d[1] = d[1].length ? [] : [["09:00", "17:00"]];
          ContentFirst.smooth(draw, ".cf-avl");
        }
        if (b.dataset.a) {
          var dd = D[+b.dataset.a][1];
          dd.push(["18:00", "20:00"]);
          ContentFirst.smooth(draw, ".cf-avl");
        }
        if (b.dataset.r) {
          var p = b.dataset.r.split("-");
          D[+p[0]][1].splice(+p[1], 1);
          ContentFirst.smooth(draw, ".cf-avl");
        }
      });
      query("#avc").onclick = function () {
        for (var i = 1; i < 5; i++)
          D[i][1] = D[0][1].map(function (r) {
            return r.slice();
          });
        ContentFirst.smooth(draw, ".cf-avl");
      };
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
