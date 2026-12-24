/* BoardingPass from Okkernoot, https://okkernoot.dev/lib/#/c/BoardingPass. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "BoardingPass.css");

const HTML = `
  <div class="cf-mid" style="min-height: 560px">
    <div class="cf-bpw" id="bw"><div class="cf-bpw__st"></div></div>
  </div>
`;

customElements.define("okk-boarding-pass", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "BoardingPass";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var D = [
          [
            "Nordair",
            "AMS",
            "CPH",
            "Dec 23",
            "08:05",
            "09:30",
            "D 14",
            "12A",
            "07:35",
            "#1f3a8a",
            "#fff",
            "NA 1184",
            "Economy",
          ],
          [
            "Sol Air",
            "CPH",
            "LIS",
            "Dec 27",
            "11:20",
            "14:25",
            "B 07",
            "4C",
            "10:50",
            "#e4572e",
            "#fff",
            "SL 902",
            "Economy plus",
          ],
          [
            "Alba",
            "LIS",
            "AMS",
            "Jan 3",
            "17:45",
            "21:35",
            "C 21",
            "22F",
            "17:10",
            "#e9c46a",
            "#2b2208",
            "AB 377",
            "Economy",
          ],
        ],
        w = query("#bw"),
        s = w.querySelector(".cf-bpw__st"),
        on = -1;
      s.innerHTML =
        '<div class="cf-bpf cf-bpf__b" aria-hidden="true"><svg viewBox="0 0 300 236" preserveAspectRatio="none"><path d="M0 24A24 24 0 0 1 24 0H102C114 0 119 6 125 14C131 22 137 28 149 28H276A24 24 0 0 1 300 52V212A24 24 0 0 1 276 236H24A24 24 0 0 1 0 212Z" fill="#9d9da8"/></svg></div>' +
        D.map(function (d, i) {
          return (
            '<button data-part=pass class="cf-bps" type="button" tabindex="-1" aria-pressed="false" style="--i:' +
            i +
            ";--c:" +
            d[9] +
            ";--t:" +
            d[10] +
            '"><span><b>' +
            d[0] +
            "</b><small>" +
            d[3] +
            ", " +
            d[4] +
            "</small></span><span><b>" +
            d[1] +
            " to " +
            d[2] +
            "</b><small>Seat " +
            d[7] +
            "</small></span></button>"
          );
        }).join("") +
        '<button data-part=passes class="cf-bpf" type="button" aria-expanded="false" aria-label="Boarding passes, 3 flights"><span class="cf-bpf__f"><b>Boarding passes</b><span><span>3 flights, 1 traveller</span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.500L13 8 4.8 6.200c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.300L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.300c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.200z"/></svg></span></span></button>';
      var f = s.querySelector("button.cf-bpf"),
        P = s.querySelectorAll(".cf-bps");
      f.style.zIndex = 6;
      function code(seed) {
        var n = 23,
          h = "",
          r = seed;
        function q() {
          r = (r * 16807) % 2147483647;
          return r / 2147483647;
        }
        function fin(x, y) {
          return (x < 7 && y < 7) || (x > n - 8 && y < 7) || (x < 7 && y > n - 8);
        }
        for (var y = 0; y < n; y++)
          for (var x = 0; x < n; x++) if (!fin(x, y) && q() > 0.52) h += "M" + x + " " + y + "h1v1h-1z";
        [
          [0, 0],
          [n - 7, 0],
          [0, n - 7],
        ].forEach(function (c) {
          h +=
            "M" +
            c[0] +
            " " +
            c[1] +
            "h7v7h-7zM" +
            (c[0] + 1) +
            " " +
            (c[1] + 1) +
            "v5h5v-5zM" +
            (c[0] + 2) +
            " " +
            (c[1] + 2) +
            "h3v3h-3z";
        });
        return (
          '<svg viewBox="0 0 ' +
          n +
          " " +
          n +
          '" shape-rendering="crispEdges" role="img" aria-label="Boarding code"><path fill="currentColor" fill-rule="evenodd" d="' +
          h +
          '"/></svg>'
        );
      }
      function open(o) {
        w.classList.toggle("is-open", o);
        f.setAttribute("aria-expanded", o);
        P.forEach(function (p) {
          p.tabIndex = o ? 0 : -1;
        });
        if (!o) show(-1);
      }
      function show(i) {
        on = i;
        w.classList.toggle("has-one", i >= 0);
        P.forEach(function (p, k) {
          p.setAttribute("aria-pressed", k === i);
        });
        var c = s.querySelector(".cf-bpc");
        if (c) c.remove();
        if (i < 0) return;
        var d = D[i];
        c = document.createElement("article");
        c.className = "cf-bpc is-in";
        c.style.cssText = "--c:" + d[9] + ";--t:" + d[10];
        c.innerHTML =
          '<div class="cf-bpc__h"><span>' +
          d[0] +
          "</span><span>" +
          d[11] +
          '</span></div><div class="cf-bpc__r"><span><b>' +
          d[1] +
          "</b>" +
          d[4] +
          '</span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.500L13 8 4.8 6.200c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.300L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.300c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.200z"/></svg><span><b>' +
          d[2] +
          "</b>" +
          d[5] +
          "</span></div><dl><div><dt>Gate</dt><dd>" +
          d[6] +
          "</dd></div><div><dt>Seat</dt><dd>" +
          d[7] +
          "</dd></div><div><dt>Boarding</dt><dd>" +
          d[8] +
          '</dd></div></dl><div class="cf-bpc__q">' +
          code(7919 * (i + 3)) +
          "<span><b>Sophie Miller</b>" +
          d[3] +
          ", " +
          d[12] +
          '<br><button data-part=add-to-wallet type="button" class="cf-btn cf-btn--soft" style="margin-top:10px;height:32px" data-do="toast:Added to your wallet">Add to wallet</button></span></div>';
        s.appendChild(c);
      }
      f.onclick = function () {
        open(!w.classList.contains("is-open"));
      };
      P.forEach(function (p, i) {
        p.onclick = function () {
          w.classList.contains("is-open") ? show(on === i ? -1 : i) : open(true);
        };
      });
      w.addEventListener("keydown", function (e) {
        if (e.key === "Escape") on >= 0 ? show(-1) : open(false);
      });
      setTimeout(function () {
        open(true);
        setTimeout(function () {
          if (innerWidth > 720 && on < 0 && w.classList.contains("is-open")) show(1);
        }, 900);
      }, 700);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
