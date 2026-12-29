// @ts-nocheck
/* Leaderboard from Okkernoot, https://okkernoot.dev/lib/#/c/Leaderboard. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-leaderboard",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Leaderboard" },
  styleUrls: ["./okkernoot.css", "./Leaderboard.css"],
  template: `
    <section
      class="x-lb2 w-full max-w-155 my-0 mx-auto px-6 pt-12 pb-16 text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_ol]:p-0 [&_ol]:my-0 [&_ol]:-mx-3 [&_ol]:list-none [&_li]:py-2 [&_li]:px-3 [&_li]:gap-3 [&_li]:rounded-[24px] [&_li]:grid [&_li]:grid-cols-[26px_40px_minmax(0,1fr)_auto_44px] [&_li]:items-center [&_li]:tabular-nums [&_li_img]:size-10 [&_li_img]:rounded-full [&_li_img]:object-cover [&_li_b]:text-[16px]/[24px] [&_li_b]:font-medium [&_li_b]:tracking-[-.01em] [&_li_b]:text-(--ink-strong) [&_li_em]:not-italic [&_li_em]:text-[14px] [&_li_em]:text-right [&_li.is-me]:bg-(--ink-strong) [&_li.is-me]:text-(--surface) [&_li>span:nth-of-type(2)]:text-(--ink-strong) [&_li_em.up]:text-[#23794a] [&&_li_em.down]:text-[#b3452f] [[data-theme=dark]_&_li_em.up]:text-[#7fd0a0] [[data-theme=dark]_&&_li_em.down]:text-[#f0937e] motion-reduce:[&_*]:animate-none!"
      id="x-lb2"
    >
      <header class="flex flex-wrap items-center justify-between gap-y-3 gap-x-6 mb-8">
        <h2
          class="m-0 font-normal tracking-[-.04em] text-(--ink-strong) text-[length:clamp(32px,6vw,40px)]/[1.05]"
        >Most steps</h2>
        <div
          class="cf-seg relative inline-flex justify-self-start w-fit p-1 rounded-(--radius-pill) bg-(--surface-chip) max-[720px]:max-w-full max-[720px]:overflow-x-auto max-[720px]:[scrollbar-width:none]"
          role="group"
          aria-label="Period"
        >
          <button
            class="relative z-1 h-7 py-0 px-3 rounded-(--radius-pill) border-0 bg-transparent bg-none text-[14px]/[20px] font-medium text-(--ink-muted) cursor-pointer [transition:color_var(--dur-base),scale_.3s_var(--spring)] max-[720px]:whitespace-nowrap max-[720px]:flex-none focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] active:scale-97 aria-pressed:text-(--accent-ink)"
            data-part="period"
            type="button"
            aria-pressed="true"
          >This week</button>
          <button
            class="relative z-1 h-7 py-0 px-3 rounded-(--radius-pill) border-0 bg-transparent bg-none text-[14px]/[20px] font-medium text-(--ink-muted) cursor-pointer [transition:color_var(--dur-base),scale_.3s_var(--spring)] max-[720px]:whitespace-nowrap max-[720px]:flex-none focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] active:scale-97 aria-pressed:text-(--accent-ink)"
            data-part="period"
            type="button"
            aria-pressed="false"
          >This month</button>
        </div>
      </header>
      <div
        class="x-lb2-p grid grid-cols-3 items-end gap-1.5 mb-3 [&>div]:text-center [&_img]:size-[clamp(64px,17vw,96px)] [&_img]:rounded-full [&_img]:object-cover [&_b]:text-[16px]/[24px] [&_b]:block [&_b]:mt-2 [&_b]:font-medium [&_b]:tracking-[-.01em] [&_b]:text-(--ink-strong) [&_span]:tabular-nums [&_i]:rounded-t-[16px] [&_i]:rounded-b-[4px] [&_i]:text-[32px]/none [&_i]:grid [&_i]:items-start [&_i]:justify-items-center [&_i]:h-(--h) [&_i]:mt-3 [&_i]:pt-3 [&_i]:bg-(--surface-chip) [&_i]:font-light [&_i]:tracking-[-.035em] [&_i]:not-italic [&_i]:text-(--ink-strong) [&_i]:origin-[50%_100%] [&_i]:animate-[x-lb2_.9s_var(--spring)_both] [&>div:nth-child(2)_i]:bg-[#f2d27a] [&>div:nth-child(2)_i]:text-[#3b2c05] [&>div:nth-child(2)_i]:[animation-delay:.12s]"
      ></div>
      <ol start="4"></ol>
      <p
        class="x-lb2-g mx-0 mt-4 mb-0 text-center text-balance [&_b]:font-medium [&_b]:text-(--ink-strong)"
        role="status"
      ></p>
    </section>
  `,
})
export class Leaderboard {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, showAs }) => {
      var w = query("#x-lb2"), top = w.querySelector(".x-lb2-p"), ol = w.querySelector("ol"), say = w.querySelector(".x-lb2-g"), tabs = w.querySelectorAll(".cf-seg button"), F = "https://okkernoot.dev/lib/media/photos/head-", ME = "noa";
      /* Name, steps this week, steps this month, places gained or lost for both. */
      var A = [["lina", "Lina", 91240, 301880, 2, 0], ["amara", "Amara", 84110, 352400, -1, 1], ["david", "David", 79905, 318020, 0, -1], ["emma", "Emma", 71330, 262110, 3, 2], ["arjun", "Arjun", 66018, 287500, -2, 0], ["noa", "Noa", 64902, 240310, 1, -2], ["sanne", "Sanne", 58440, 221700, -1, 0], ["joris", "Joris", 31075, 198240, 0, 3]];
      function n(x) { return x.toLocaleString("en"); } function walk(m) { return m < 55 ? "about " + Math.max(1, Math.round(m)) + (m < 1.5 ? " minute" : " minutes") : m < 80 ? "about an hour" : "about " + Math.round(m / 60 * 2) / 2 + " hours"; }
      function draw(m) {
        var k = 2 + m, L = A.slice().sort(function (a, b) { return b[k] - a[k]; }), H = [86, 124, 62]; tabs.forEach(function (b, i) { b.setAttribute("aria-pressed", i === m); });
        top.replaceChildren.apply(top, [1, 0, 2].map(function (i, x) { var d = document.createElement("div"); d.style.setProperty("--h", H[x] + "px"); d.innerHTML = '<img alt=""><b></b><span></span><i></i>'; d.querySelector("img").src = F + L[i][0] + ".jpg"; d.querySelector("b").textContent = L[i][0] === ME ? "You" : L[i][1]; d.querySelector("span").textContent = n(L[i][k]); d.querySelector("i").textContent = i + 1; return d; }));
        ol.replaceChildren.apply(ol, L.slice(3).map(function (a, i) { var li = document.createElement("li"), c = a[4 + m], e; if (a[0] === ME) showAs(li, "is-me", "is-me up down", "[.x-lb2_&.is-me:is(li)_b]:text-inherit! [.x-lb2_&.is-me:is(li)_span]:text-inherit! [.x-lb2_&.is-me:is(li)_em]:text-inherit!"); li.innerHTML = '<span></span><img alt=""><b></b><span></span><em></em>'; li.children[0].textContent = i + 4; li.children[1].src = F + a[0] + ".jpg"; li.children[2].textContent = a[0] === ME ? "You" : a[1]; li.children[3].textContent = n(a[k]); e = li.children[4]; if (c) { showAs(e, c > 0 ? "up" : "down", "is-me up down"); e.textContent = (c > 0 ? "↑ " : "↓ ") + Math.abs(c); e.setAttribute("aria-label", (c > 0 ? "up " : "down ") + Math.abs(c)); } return li; }));
        var me = L.findIndex(function (a) { return a[0] === ME; }), up = L[me - 1]; if (!up) { say.textContent = "You're in front. " + L[1][1] + " needs " + n(L[0][k] - L[1][k] + 1) + " more steps to pass you."; return; } say.replaceChildren(document.createElement("b"), " to pass " + up[1] + ". That's " + walk((up[k] - L[me][k] + 1) / 110) + " of walking."); say.firstChild.textContent = n(up[k] - L[me][k] + 1) + " more steps";
      }
      tabs.forEach(function (b, i) { b.onclick = function () { ContentFirst.smooth(function () { draw(i); }); }; }); draw(0);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
