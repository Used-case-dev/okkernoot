// @ts-nocheck
/* StatCells from Okkernoot, https://okkernoot.dev/lib/#/c/StatCells. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-stat-cells",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "StatCells" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <section
      class="relative max-w-290 my-0 mx-auto p-6 text-[16px]/[24px] font-normal font-(family-name:--font-sans) tracking-[-.01em] text-(--ink-muted) [--h:color-mix(in_srgb,var(--ink-strong)_12%,transparent)] [--a:#2745f2] [--b:#93a7ff] [--c:#dde4ff] [--w:var(--surface-raised)] [font-feature-settings:normal] max-[520px]:py-5 max-[520px]:px-4 [&_button]:p-0 [&_button]:m-0 [&_button]:rounded-none [&_button]:border-0 [&_button]:[font:inherit] [&_button]:bg-transparent [&_button]:bg-none [&_button]:[letter-spacing:inherit] [&_button]:text-inherit [&_button]:[text-align:inherit] [&_button]:cursor-pointer [&_h2]:p-0 [&_h2]:m-0 [&_p]:p-0 [&_p]:m-0 [&_h2]:text-[24px]/[32px] [&_h2]:font-normal [&_h2]:font-(family-name:--font-sans) [&_h2]:tracking-[-.025em] [&_h2]:text-(--ink-strong) [&_article]:px-5 [&_article]:flex [&_article]:flex-col [&_article]:pt-5 [&_article]:pb-0 [&_article]:bg-(--w) max-[520px]:[&&_article]:px-3 max-[520px]:[&&_article]:pt-4 max-[520px]:[&_article]:pb-0 [&_article>p]:gap-2 [&_article>p]:flex [&_article>p]:justify-between [&_article_b]:mx-0 [&_article_b]:text-[length:clamp(24px,3vw,40px)]/[1.12] [&_article_b]:block [&_article_b]:mt-2 [&_article_b]:mb-0 [&_article_b]:font-normal [&_article_b]:font-(family-name:--font-sans) [&_article_b]:tracking-[-.04em] [&_article_b]:text-(--ink-strong) [&_article_b]:tabular-nums [&_article_b]:whitespace-nowrap [&_article_small]:text-[14px] [&_article>p_span]:text-[12px]/[16px] [&_article>p_span]:font-normal [&_article>p_span]:font-(family-name:--font-mono) [&_article>p_span]:tracking-normal [&_article>p_span]:text-(--ink-faint) max-[520px]:[&_article>p_span]:hidden [[data-theme=dark]_&]:[--a:#7890ff] [[data-theme=dark]_&]:[--b:#4a60d6] [[data-theme=dark]_&]:[--c:#28315f] [&_button:focus-visible]:[outline:1px_solid_var(--a)] [&&_button:focus-visible]:[outline-offset:-2px] [&_article_small.up]:text-(--success) [&&_article_small.down]:text-(--danger)"
      id="sc"
    >
      <div class="flex items-center justify-between gap-4 mb-5 max-[520px]:flex-wrap">
        <h2>This month so far</h2>
        <div
          class="x-sc-p flex shadow-[inset_0_0_0_1px_var(--h)] [&&_button]:py-0 [&&_button]:px-4 [&_button]:h-9 [&_button+button]:shadow-[-1px_0_0_var(--h)] [&_[aria-checked=true]]:bg-(--action) [&_button:active]:scale-97 [&_button:hover]:text-(--ink-strong) [&_[aria-checked=true]]:text-(--on-action)!"
          role="radiogroup"
          aria-label="Period"
        >
          <button type="button" role="radio" data-part="period" aria-checked="false" data-d="7">7 days</button>
          <button type="button" role="radio" data-part="period" aria-checked="true" data-d="30">30 days</button>
          <button type="button" role="radio" data-part="period" aria-checked="false" data-d="90">90 days</button>
        </div>
      </div>
      <div class="x-sc-g grid grid-cols-4 gap-px bg-(--h) shadow-[0_0_0_1px_var(--h)] max-[900px]:grid-cols-2"></div>
    </section>
  `,
})
export class StatCells {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, showAs }) => {
      var w = query("#sc"), g = w.querySelector(".x-sc-g"), days = 30, END = new Date(2026, 11, 27), r = 11, rnd = function () { return (r = (r * 16807) % 2147483647) / 2147483647; },
        euro = function (n) { return "€" + Math.round(n).toLocaleString("en-US"); }, pct = function (n) { return n.toFixed(2) + "%"; }, num = function (n) { return Math.round(n).toLocaleString("en-US"); },
        /* Name, how it is written, whether the days add up or are an average, whether more is good, and ninety days of numbers. */
        S = [["Settled", euro, 1, 1, 21000, .32, .004], ["Payments", num, 1, 1, 640, .26, .0035], ["Refused by the bank", pct, 0, 0, 2.4, .34, -.004], ["Chargebacks", num, 1, 0, 3.2, .9, -.002]].map(function (s) { var l = []; for (var i = 0; i < 180; i++) { var d = new Date(END); d.setDate(d.getDate() - (179 - i)); l.push(Math.max(s[4] * .12, s[4] * (1 + (i - 90) * s[6]) * (1 + (rnd() - .5) * s[5] * 2) * (d.getDay() % 6 ? 1 : .62))); } return { t: s[0], f: s[1], add: s[2], good: s[3], l: l }; });
      function whole(s, l) { var n = l.reduce(function (a, b) { return a + b; }, 0); return s.add ? n : n / l.length; }
      function date(i) { var d = new Date(END); d.setDate(d.getDate() - i); return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }); }
      S.forEach(function (s, k) { var a = document.createElement("article"); a.innerHTML = "<p>" + s.t + "<span></span></p><b></b><small></small><div class='x-sc-b flex items-end gap-0.5 h-26 -mx-5 mt-auto mb-0 py-0 px-5 border-t-22 border-t-transparent [border-top-style:solid] box-content max-[520px]:py-0 max-[520px]:px-3 max-[520px]:-mx-3 max-[520px]:gap-px max-[520px]:border-t-14 max-[520px]:h-16 max-[520px]:mt-auto max-[520px]:mb-0 [&_i]:flex-1 [&_i]:min-w-0 [&_i]:h-[calc(var(--v)_*_100%)] [&_i]:bg-(--ink-faint) [&_i]:[transition:height_.5s_cubic-bezier(.3,0,.1,1),background-color_.12s] [&&_i]:[transition-delay:calc(var(--i)_*_6ms),0s] [&_i]:[-webkit-mask:linear-gradient(#000_0_0)_0_0_/_1px_100%_no-repeat] [&_i]:[mask:linear-gradient(#000_0_0)_0_0_/_1px_100%_no-repeat] [&_i:last-child]:bg-(--a) [&:hover_i]:bg-(--c) [&_i.is-on]:bg-(--a)!' role='img'></div>"; g.appendChild(a); s.el = a;
        var box = a.querySelector(".x-sc-b"); box.addEventListener("pointermove", function (e) { var i = [].indexOf.call(box.children, e.target); if (i < 0) return; [].forEach.call(box.children, function (x, j) { x.classList.toggle("is-on", j === i); }); show(s, i); }); box.addEventListener("pointerleave", function () { [].forEach.call(box.children, function (x) { x.classList.remove("is-on"); }); show(s); }); });
      function show(s, i) {
        var now = s.l.slice(-days), was = s.l.slice(-days * 2, -days), a = whole(s, now), b = whole(s, was), d = (a - b) / b * 100, step = Math.ceil(days / 30), q = s.el.querySelector.bind(s.el);
        if (i !== undefined) { var part = now.slice(i * step, i * step + step); q("b").textContent = s.f(whole(s, part)); q("p span").textContent = date(days - 1 - i * step); showAs(q("small"), "", "up down"); q("small").textContent = step > 1 ? step + " days" : "That day"; return; }
        q("b").textContent = s.f(a); q("p span").textContent = ""; q("small").textContent = (d > 0 ? "+" : "") + d.toFixed(1) + "% on the " + days + " days before"; showAs(q("small"), d > 0 === Boolean(s.good) ? "up" : "down", "up down");
      }
      function draw() { S.forEach(function (s) { var now = s.l.slice(-days), step = Math.ceil(days / 30), v = []; for (var i = 0; i < now.length; i += step) v.push(whole(s, now.slice(i, i + step))); var top = Math.max.apply(0, v), box = s.el.querySelector(".x-sc-b"); while (box.children.length > v.length) box.lastChild.remove(); while (box.children.length < v.length) { var e = document.createElement("i"); e.style.setProperty("--v", 0); box.appendChild(e); } box.setAttribute("aria-label", s.t + " per day"); requestAnimationFrame(function () { v.forEach(function (n, i) { box.children[i].style.setProperty("--v", (n / top).toFixed(3)); box.children[i].style.setProperty("--i", i); }); }); show(s); }); w.querySelector("h2").textContent = days === 7 ? "This week so far" : days === 30 ? "This month so far" : "This quarter so far"; }
      w.querySelector(".x-sc-p").onclick = function (e) { var b = e.target.closest("button"); if (!b) return; days = +b.dataset.d; [].forEach.call(this.children, function (x) { x.setAttribute("aria-checked", x === b); }); draw(); };
      draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
