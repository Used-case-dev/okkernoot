// @ts-nocheck
/* DonutChart from Okkernoot, https://okkernoot.dev/lib/#/c/DonutChart. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-donut-chart",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "DonutChart" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 24px 28px; width: 100%; max-width: 488px; margin: 0 auto; box-sizing: border-box">
      <div
        class="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        style="margin-bottom: 12px"
      >Revenue by kind, December</div>
      <div
        class="flex flex-wrap items-center gap-8 [&_svg_g]:cursor-pointer [&_svg_g]:[transition:opacity_var(--dur-fast)] [&_svg:hover_g:not(:hover)]:opacity-30"
        id="dn"
      >
        <svg viewBox="0 0 200 200" width="200" height="200" role="img" aria-label="Revenue by kind"></svg>
        <div
          class="cf-donut-l flex flex-col gap-2 min-w-50 [&_div]:gap-2 [&_div]:text-[14px]/[20px] [&_div]:flex [&_div]:items-center [&_div]:font-normal [&_div]:text-(--ink) [&_div]:[font-feature-settings:normal] [&_i]:w-px [&_i]:h-3.5 [&_i]:flex-none [&_i]:[background:var(--c)] [&_span]:ml-auto [&_span]:pl-4 [&_span]:text-(--ink-muted) [&_span]:tabular-nums"
        ></div>
      </div>
    </div>
  `,
})
export class DonutChart {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var D = [
          ["Class cards", 5240, "var(--data)"],
          ["Plans", 4180, "var(--data-2)"],
          ["Single classes", 2110, "var(--data-3)"],
          ["Workshops", 950, "var(--data-4)"],
        ],
        tot = D.reduce(function (a, b) {
          return a + b[1];
        }, 0);
      var w = query("#dn"),
        s = w.querySelector("svg"),
        L = w.querySelector(".cf-donut-l"),
        N = 160,
        k = 0,
        eur = function (n) {
          return "$" + n.toLocaleString("en-US");
        };
      function fan(a, b, r0, r1) {
        for (var q = "", i = a; i < b; i++) {
          var t = (i / N) * Math.PI * 2 - Math.PI / 2,
            c = Math.cos(t),
            s = Math.sin(t);
          q += "M" + (100 + r0 * c).toFixed(2) + " " + (100 + r0 * s).toFixed(2) + "L" + (100 + r1 * c).toFixed(2) + " " + (100 + r1 * s).toFixed(2);
        }
        return q;
      }
      var h = "";
      D.forEach(function (d) {
        var n = Math.round((d[1] / tot) * N);
        h +=
          '<g data-v="' +
          d[1] +
          '" data-n="' +
          d[0] +
          '"><path d="' +
          fan(k, k + n, 66, 92) +
          '" stroke="transparent" stroke-width="5"/><path d="' +
          fan(k, k + n - 1, 68, 90) +
          '" stroke="' +
          d[2] +
          '" stroke-width="1" vector-effect="non-scaling-stroke"/></g>';
        k += n;
      });
      s.innerHTML =
        h +
        '<text class="cf-donut-c text-[32px]/none font-light tracking-[-.035em] fill-(--ink-strong) [font-feature-settings:normal]" x="100" y="104" text-anchor="middle">' +
        eur(tot) +
        '</text><text x="100" y="126" text-anchor="middle" id="dnl" style="font:400 12px var(--font-sans);fill:var(--ink-muted)">total</text>';
      L.innerHTML = D.map(function (d) {
        return '<div style="--c:' + d[2] + '"><i></i>' + d[0] + "<span>" + eur(d[1]) + "</span></div>";
      }).join("");
      var c = s.querySelector(".cf-donut-c"),
        l = s.querySelector("#dnl");
      s.addEventListener("mouseover", function (e) {
        var p = e.target.closest("g");
        if (!p) return;
        c.textContent = eur(+p.dataset.v);
        l.textContent = p.dataset.n.toLowerCase() + ", " + Math.round((p.dataset.v / tot) * 100) + "%";
      });
      s.addEventListener("mouseleave", function () {
        c.textContent = eur(tot);
        l.textContent = "total";
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
