/* Stats from Okkernoot, https://okkernoot.dev/lib/#/c/Stats. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Stats.css");

const HTML = `
  <div class="x-sn" id="x-sn"></div>
`;

customElements.define("okk-stats", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Stats";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-sn"), M = ["July", "August", "September", "October", "November", "December"],
        D = [["People", [980, 1120, 1190, 1420, 1580, 1764], "", "", "184 more than in November"], ["Paying", [41, 44, 48, 51, 54, 57], "", "%", "Three in a hundred more"], ["Revenue", [3900, 4310, 4180, 5240, 6020, 6856], "$", "", "Best month so far"], ["Gone again", [3.4, 3.1, 2.9, 2.6, 1.7, 2.1], "", "%", "Nine people, five moved away"]], calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      function num(d, v) { return d[2] + (d[1][5] % 1 ? v.toFixed(1) : Math.round(v).toLocaleString("en-US")) + (d[3] ? "<small> " + d[3] + "</small>" : ""); }
      w.innerHTML = D.map(function (d, i) {
        var lo = Math.min.apply(0, d[1]), hi = Math.max.apply(0, d[1]), p = d[1].map(function (v, k) { return [k * 40, 50 - ((v - lo) / (hi - lo)) * 44]; }), s = "M" + p[0].join(" ");
        for (var k = 1; k < 6; k++) { var m = (p[k - 1][0] + p[k][0]) / 2; s += "C" + m + " " + p[k - 1][1] + " " + m + " " + p[k][1] + " " + p[k].join(" "); } d.p = p;
        return '<button data-part=number type="button" style="--i:' + i + '" data-i="' + i + '"><span>' + d[0] + "</span><b>" + num(d, d[1][5]) + '</b><span class="t">' + d[4] + '</span><svg viewBox="0 0 200 54" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="' + s + '"/></svg></button>';
      }).join("");
      /* Point at a line and the number goes back to that month. */
      [].forEach.call(w.children, function (b, i) {
        var d = D[i], n = b.querySelector("b"), t = b.querySelector(".t"), raf = 0, at = d[1][5];
        function to(v) { cancelAnimationFrame(raf); var a = at, t0 = 0; if (calm) { at = v; n.innerHTML = num(d, v); return; } raf = requestAnimationFrame(function go(x) { t0 = t0 || x; var k = Math.min(1, (x - t0) / 420), e = 1 - Math.pow(1 - k, 4); at = a + (v - a) * e; n.innerHTML = num(d, at); if (k < 1) raf = requestAnimationFrame(go); }); }
        b.addEventListener("pointermove", function (e) { var r = b.querySelector("svg").getBoundingClientRect(), k = Math.max(0, Math.min(5, Math.round(((e.clientX - r.left) / r.width) * 5))); if (e.clientY < r.top - 12) k = 5; if (b.k === k) return; b.k = k; to(d[1][k]); t.innerHTML = k === 5 ? d[4] : "In <em>" + M[k] + "</em>"; });
        b.addEventListener("pointerleave", function () { b.k = 5; to(d[1][5]); t.textContent = d[4]; });
        if (!calm) { at = 0; setTimeout(function () { to(d[1][5]); }, 120 + i * 110); }
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
