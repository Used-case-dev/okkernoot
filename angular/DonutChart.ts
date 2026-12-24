// @ts-nocheck
/* DonutChart from Okkernoot, https://okkernoot.dev/lib/#/c/DonutChart. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-donut-chart",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "DonutChart" },
  styleUrls: ["./okkernoot.css", "./DonutChart.css"],
  template: `
    <div style="padding: 24px 28px; width: 100%; max-width: 488px; margin: 0 auto; box-sizing: border-box">
      <div
        class="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        style="margin-bottom: 12px"
      >Revenue by kind, December</div>
      <div
        class="flex flex-wrap items-center gap-8 [&_svg_path]:[transition:opacity_var(--dur-fast),transform_var(--dur-base)_var(--ease-out)] [&_svg_path]:origin-[100px_100px] [&_svg_path]:cursor-pointer [&_svg:hover_path:not(:hover)]:opacity-35"
        id="dn"
      >
        <svg viewBox="0 0 200 200" width="200" height="200" role="img" aria-label="Revenue by kind"></svg>
        <div
          class="cf-donut-l flex flex-col gap-2.5 min-w-50 [&_div]:gap-2.5 [&_div]:text-[13.5px]/[20px] [&_div]:flex [&_div]:items-center [&_div]:font-normal [&_div]:text-(--ink) [&_div]:[font-feature-settings:normal] [&_i]:size-2.5 [&_i]:rounded-[3px] [&_i]:flex-none [&_i]:[background:var(--c)] [&_span]:ml-auto [&_span]:pl-4 [&_span]:text-(--ink-muted) [&_span]:tabular-nums"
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
          ["Class cards", 5240, "var(--ink-strong)"],
          ["Plans", 4180, "var(--ink-muted)"],
          ["Single classes", 2110, "var(--chart-amber)"],
          ["Workshops", 950, "var(--chart-green)"],
        ],
        tot = D.reduce(function (a, b) {
          return a + b[1];
        }, 0);
      var w = query("#dn"),
        s = w.querySelector("svg"),
        L = w.querySelector(".cf-donut-l"),
        R = 78,
        a0 = -Math.PI / 2,
        gap = 0.025,
        eur = function (n) {
          return "$" + n.toLocaleString("en-US");
        };
      function arc(a, b) {
        var x0 = 100 + R * Math.cos(a),
          y0 = 100 + R * Math.sin(a),
          x1 = 100 + R * Math.cos(b),
          y1 = 100 + R * Math.sin(b);
        return "M" + x0 + " " + y0 + "A" + R + " " + R + " 0 " + (b - a > Math.PI ? 1 : 0) + " 1 " + x1 + " " + y1;
      }
      var h = "";
      D.forEach(function (d) {
        var a = a0 + gap,
          b = a0 + (d[1] / tot) * Math.PI * 2 - gap;
        h +=
          '<path d="' +
          arc(a, b) +
          '" fill="none" stroke="' +
          d[2] +
          '" stroke-width="16" stroke-linecap="round" data-v="' +
          d[1] +
          '" data-n="' +
          d[0] +
          '" style="stroke-dasharray:600;stroke-dashoffset:600;animation:cf-draw 1s var(--ease-out) forwards"/>';
        a0 += (d[1] / tot) * Math.PI * 2;
      });
      s.innerHTML =
        h +
        '<text class="cf-donut-c text-[30px]/none font-light tracking-[-.03em] fill-(--ink-strong) [font-feature-settings:normal]" x="100" y="104" text-anchor="middle">' +
        eur(tot) +
        '</text><text x="100" y="126" text-anchor="middle" id="dnl" style="font:400 12px var(--font-sans);fill:var(--ink-muted)">total</text>';
      L.innerHTML = D.map(function (d) {
        return '<div style="--c:' + d[2] + '"><i></i>' + d[0] + "<span>" + eur(d[1]) + "</span></div>";
      }).join("");
      var c = s.querySelector(".cf-donut-c"),
        l = s.querySelector("#dnl");
      s.addEventListener("mouseover", function (e) {
        var p = e.target.closest("path");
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
