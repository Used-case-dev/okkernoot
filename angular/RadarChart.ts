// @ts-nocheck
/* RadarChart from Okkernoot, https://okkernoot.dev/lib/#/c/RadarChart. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-radar-chart",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "RadarChart" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-rc grid justify-items-center w-full max-w-130 my-0 mx-auto py-7 px-5 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_h3]:mx-0 [&_h3]:text-[25px]/[32px] [&_h3]:mt-2 [&_h3]:mb-0 [&_h3]:font-normal [&_h3]:tracking-[-.044em] [&_h3]:text-(--ink-strong) [&_h3]:text-center [&_svg]:overflow-visible [&_svg]:block [&_svg]:w-full [&_svg]:max-w-107.5 [&_svg]:mt-1 [&_circle]:fill-(--ink-strong) [&_circle]:stroke-(--surface) [&_circle]:[stroke-width:2.5] [&_text]:text-[14px] [&_text]:leading-[normal] [&_text]:font-normal [&_text]:fill-(--ink-muted) [&_text_tspan]:fill-(--ink-strong) [&_text_tspan]:font-medium [&_text_tspan]:tabular-nums"
      id="x-rc"
    >
      <div
        class="x-rc-w flex gap-1 [&_button]:p-1 [&_button]:rounded-[50%] [&_button]:border-0 [&_button]:bg-transparent [&_button]:bg-none [&_button]:cursor-pointer [&_button]:[transition:scale_.5s_var(--spring),opacity_.3s] [&_button]:opacity-42 [&_button]:scale-84 [&_img]:size-13 [&_img]:rounded-full [&_img]:block [&_img]:object-cover [&_button:hover]:opacity-80 [&_button[aria-pressed=true]]:opacity-100 [&_button[aria-pressed=true]]:scale-100 [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)]"
        role="group"
        aria-label="Pick a person"
      ></div>
      <h3 aria-live="polite"></h3>
      <svg viewBox="0 0 430 330" role="img"></svg>
    </div>
  `,
})
export class RadarChart {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#x-rc"), s = w.querySelector("svg"), h = w.querySelector("h3"), g = w.querySelector(".x-rc-w"), K = ["Baking", "Counter", "Planning", "Buying", "Cleaning", "Teaching"], P = [["emma", "Emma bakes and explains it well", [96, 62, 58, 70, 74, 91]], ["arjun", "Arjun is made for the counter", [38, 97, 66, 52, 80, 71]], ["noa", "Noa keeps the week together", [44, 72, 95, 88, 55, 60]], ["willem", "Willem can do a bit of everything", [71, 74, 68, 77, 72, 79]]], C = [215, 166], R = 122, now = [0, 0, 0, 0, 0, 0], v = [0, 0, 0, 0, 0, 0], to = now, raf, last;
      function pt(i, r) { var a = -Math.PI / 2 + i * Math.PI / 3; return [C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r]; } function hex(r) { return K.map(function (_, i) { return pt(i, R * r).join(","); }).join(" "); }
      s.innerHTML = '<polygon class="g [.x-rc_&]:fill-(--surface-chip)" points="' + hex(1) + '"/><polygon class="g2 [.x-rc_&]:fill-(--surface) [.x-rc_&]:opacity-55" points="' + hex(.75) + '"/><polygon class="g [.x-rc_&]:fill-(--surface-chip)" points="' + hex(.5) + '"/><polygon class="g2 [.x-rc_&]:fill-(--surface) [.x-rc_&]:opacity-55" points="' + hex(.25) + '"/><polygon class="s [.x-rc_&]:fill-(--ink-strong) [.x-rc_&]:[fill-opacity:.12] [.x-rc_&]:stroke-(--ink-strong) [.x-rc_&]:stroke-2 [.x-rc_&]:[stroke-linejoin:round]"/>' + K.map(function () { return '<circle r="5.500"/>'; }).join("") + K.map(function (k, i) { var q = pt(i, R + 20), a = i === 0 || i === 3 ? "middle" : i < 3 ? "start" : "end"; return '<text x="' + q[0] + '" y="' + (q[1] + (i === 0 ? -2 : i === 3 ? 12 : 5)) + '" text-anchor="' + a + '">' + k + " <tspan></tspan></text>"; }).join("");
      var poly = s.querySelector(".s"), D = s.querySelectorAll("circle"), T = s.querySelectorAll("tspan");
      function put() { var q = now.map(function (x, i) { return pt(i, R * Math.max(0, x) / 100); }); poly.setAttribute("points", q.map(function (x) { return x.join(","); }).join(" ")); q.forEach(function (x, i) { D[i].setAttribute("cx", x[0]); D[i].setAttribute("cy", x[1]); T[i].textContent = Math.round(now[i]); }); }
      /* Six springs, one per corner, each a little later than the one before. */
      function go(t) { var d = Math.min(32, t - last) / 1000, busy = false; last = t; now.forEach(function (x, i) { v[i] += ((to[i] - x) * (150 - i * 9) - v[i] * 15) * d; now[i] = x + v[i] * d; if (Math.abs(to[i] - now[i]) > .1 || Math.abs(v[i]) > .5) busy = true; }); if (!busy) now = to.slice(); put(); if (busy) raf = requestAnimationFrame(go); }
      function pick(i) { to = P[i][2]; h.textContent = P[i][1]; s.setAttribute("aria-label", K.map(function (k, n) { return k + " " + to[n]; }).join(", ")); [].forEach.call(g.children, function (b, k) { b.setAttribute("aria-pressed", k === i); }); cancelAnimationFrame(raf); if (matchMedia("(prefers-reduced-motion: reduce)").matches) { now = to.slice(); put(); return; } last = performance.now(); raf = requestAnimationFrame(go); }
      P.forEach(function (p, i) { var b = document.createElement("button"); b.dataset.part = "player"; b.type = "button"; b.setAttribute("aria-label", p[1]); b.innerHTML = '<img src="https://okkernoot.dev/lib/media/photos/head-' + p[0] + '.jpg" alt="">'; b.onclick = function () { pick(i); }; g.append(b); }); pick(0);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
