/* SiteTree from Okkernoot, https://okkernoot.dev/lib/#/c/SiteTree. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "SiteTree.css");

const HTML = `
  <div class="cf-stree">
    <div class="cf-stree__w" id="sx"><svg></svg></div>
  </div>
`;

customElements.define("okk-site-tree", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "SiteTree";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var T = [
          "Home",
          [
            ["Classes", ["Schedule", "Class page", "Teachers"]],
            ["Prices", ["Single class", "Ten classes", "Membership"]],
            ["Account", ["Bookings", "Invoices", "Settings"]],
            ["About", ["Studio", "Contact"]],
          ],
        ],
        w = query("#sx"),
        s = w.querySelector("svg"),
        shut = {},
        E = [];
      function node(t, k) {
        var b = document.createElement("button"); b.dataset.part = "page";
        b.type = "button";
        b.className = "cf-gbtn cf-stree__n" + (k === 0 ? " cf-stree__n--root" : "");
        b.innerHTML = t;
        w.appendChild(b);
        return b;
      }
      var root = node(T[0], 0),
        M = T[1].map(function (m, i) {
          var o = {
            b: node(m[0] + " <small>" + m[1].length + "</small>", 1),
            k: m[1].map(function (c) {
              return node(c, 2);
            }),
          };
          o.b.setAttribute("aria-expanded", "true");
          o.b.onclick = function () {
            shut[i] = !shut[i];
            o.b.setAttribute("aria-expanded", !shut[i]);
            ContentFirst.smooth(lay, ".cf-stree__n, .cf-stree svg");
          };
          return o;
        });
      function lay() {
        var y = 0,
          X = w.clientWidth < 600 ? [92, 200] : [230, 500]; // closer together on a phone, so all three levels fit
        E = [];
        M.forEach(function (m, i) {
          var n = shut[i] ? 1 : m.k.length,
            h = n * 46,
            c = y + h / 2 - 17;
          m.b.style.left = X[0] + "px";
          m.b.style.top = c + "px";
          m.k.forEach(function (k, j) {
            k.style.left = X[1] + "px";
            k.style.top = (shut[i] ? c : y + j * 46 + 6) + "px";
            k.style.opacity = shut[i] ? 0 : 1;
            k.inert = !!shut[i];
            if (!shut[i]) E.push([X[0], c, X[1], y + j * 46 + 6, m.b, k]);
          });
          m.c = c;
          y += h + 12;
        });
        var rc = (M[0].c + M[3].c) / 2;
        root.style.left = 0;
        root.style.top = rc + "px";
        M.forEach(function (m) {
          E.push([0, rc, X[0], m.c, root, m.b]);
        });
        w.style.height = y + "px";
        s.innerHTML = E.map(function (e) {
          var a = e[0] + e[4].offsetWidth,
            m = (a + e[2]) / 2;
          return (
            '<path d="M' +
            a +
            " " +
            (e[1] + 17) +
            "C" +
            m +
            " " +
            (e[1] + 17) +
            " " +
            m +
            " " +
            (e[3] + 17) +
            " " +
            e[2] +
            " " +
            (e[3] + 17) +
            '"/>'
          );
        }).join("");
      }
      w.addEventListener("pointerover", function (e) {
        var b = e.target.closest(".cf-stree__n"),
          P = s.querySelectorAll("path");
        w.querySelectorAll(".on").forEach(function (q) {
          q.classList.remove("on");
        });
        var c = b;
        while (c) {
          var f = null;
          E.forEach(function (x, i) {
            if (x[5] === c) {
              P[i].classList.add("on");
              f = x[4];
            }
          });
          if (f) f.classList.add("on");
          c = f;
        }
      });
      lay();
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(lay);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
