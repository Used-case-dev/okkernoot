/* BranchGraph from Okkernoot, https://okkernoot.dev/lib/#/c/BranchGraph. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "BranchGraph.css");

const HTML = `
  <div class="cf-ill" id="bg">
    <div class="cf-brg"></div>
    <div class="cf-ill__b"><button data-part="bring-it-together" class="cf-b cf-b--main" type="button">Bring it together</button></div>
  </div>
`;

customElements.define("okk-branch-graph", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "BranchGraph";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#bg"),
        g = w.querySelector(".cf-brg"),
        b = w.querySelector("button"),
        C = [
          [1, "Price for groups in the form", "david", "10:42"],
          [1, "Discount from six people", "david", "10:20"],
          [0, "Photo above the menu", "sanne", "9:55"],
          [1, "Start with group prices", "david", "9:30"],
          [0, "New opening hours", "emma", "Yesterday"],
          [0, "Bread page faster", "joris", "Yesterday"],
        ],
        m = 0,
        H = 52,
        X = [20, 52],
        calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      function draw(first) {
        var L = (m ? [[0, "Group prices are in", "emma", "Now"]] : []).concat(C),
          y = function (i) {
            return i * H + H / 2;
          },
          p = "",
          last = null;
        var o = m;
        p += '<path d="M' + X[0] + " " + y(m ? 0 : 2) + "V" + y(5) + '"/>';
        p +=
          '<path class="b" d="M' +
          X[1] +
          " " +
          y(o) +
          "V" +
          y(3 + o) +
          "C" +
          X[1] +
          " " +
          (y(3 + o) + 34) +
          " " +
          X[0] +
          " " +
          (y(4 + o) - 34) +
          " " +
          X[0] +
          " " +
          y(4 + o) +
          '"/>';
        if (m)
          p +=
            '<path d="M' +
            X[1] +
            " " +
            y(1) +
            "C" +
            X[1] +
            " " +
            (y(1) - 30) +
            " " +
            X[0] +
            " " +
            (y(0) + 30) +
            " " +
            X[0] +
            " " +
            y(0) +
            '"/>';
        if (m) p = p.replace("V" + y(5), "V" + y(6));
        p += L.map(function (c, i) {
          return '<circle class="' + (c[0] ? "b" : "") + '" cx="' + X[c[0]] + '" cy="' + y(i) + '" r="9"/>';
        }).join("");
        g.innerHTML =
          '<svg width="74" height="' +
          L.length * H +
          '" aria-hidden="true">' +
          p +
          "</svg>" +
          L.map(function (c, i) {
            return (
              '<div class="cf-brg__r" style="--i:' +
              (first ? L.length - i : 0) +
              '"><b>' +
              c[1] +
              "</b><span>" +
              c[3] +
              '</span><span class="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-' +
              c[2] +
              '.jpg" alt="' +
              c[2] +
              '"></span></div>'
            );
          }).join("");
        if (!calm)
          [].forEach.call(g.querySelectorAll("path"), function (q, i) {
            if (!first && i < 2) return;
            var l = q.getTotalLength();
            q.animate(
              [
                { strokeDasharray: l, strokeDashoffset: i === 2 ? -l * 0 + l : -l },
                { strokeDasharray: l, strokeDashoffset: 0 },
              ],
              {
                duration: first ? 900 : 520,
                delay: first && i ? 260 : 0,
                easing: "cubic-bezier(.4,0,.2,1)",
                fill: "backwards",
              },
            );
          });
      }
      b.onclick = function () {
        m = !m;
        draw();
        b.textContent = m ? "Take it apart" : "Bring it together";
      };
      draw(1);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
