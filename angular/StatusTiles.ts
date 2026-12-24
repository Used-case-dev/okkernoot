// @ts-nocheck
/* StatusTiles from Okkernoot, https://okkernoot.dev/lib/#/c/StatusTiles. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-status-tiles",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "StatusTiles" },
  styleUrls: ["./okkernoot.css", "./StatusTiles.css"],
  template: `
    <div
      class="x-st grid grid-cols-3 gap-3 w-full max-w-190 my-0 mx-auto py-10 px-6 text-[15px]/[22px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[620px]:py-6 max-[620px]:px-5 max-[620px]:grid-cols-[minmax(0,1fr)] [&_p]:mx-0 [&_p]:mt-4 [&_p]:mb-0 [&_p]:min-h-11 max-[620px]:[&&_p]:min-h-0 motion-reduce:[&_*]:animate-none!"
      id="x-st"
    ></div>
  `,
})
export class StatusTiles {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, repeat, showAs }) => {
      var w = query("#x-st"), N = ["Busy right now", "Waiting for your yes", "Stopped today"],
        A = [["rocket", 0], ["envelope", 0], ["calculator", 0], ["newspaper", 0], ["shopping-cart", 0], ["camera", 0], ["globe", 0], ["pencil", 0], ["receipt", 1, "Pay Bakery Smith $347"], ["megaphone", 1, "Send the mail to 34 people"], ["contract", 1, "Sign the lease for March"], ["database", 2, "The address of the shop was wrong"]],
        say = ["", "", ""], last = [];
      w.innerHTML = N.map(function (n) { return '<section class="x-st-c flex flex-col min-w-0 px-6 pt-6 pb-5.5 rounded-[28px] bg-(--surface-raised) shadow-(--shadow-pop) [&_b]:overflow-hidden [&_b]:text-[56px]/[58px] [&_b]:block [&_b]:h-14.5 [&_b]:font-normal [&_b]:tracking-[-.055em] [&_b]:text-(--ink-strong) [&_b]:tabular-nums [&_b_span]:block"><span>' + n + '</span><b aria-live="polite"><span></span></b><div class="x-st-d grid grid-cols-[repeat(auto-fill,36px)] gap-[7px] min-h-30.5 mt-5.5 [align-content:start] max-[620px]:min-h-9 [&_button]:p-0 [&_button]:size-9 [&_button]:rounded-[12px] [&_button]:border-0 [&_button]:relative [&_button]:bg-transparent [&_button]:bg-none [&_button]:cursor-pointer [&_button]:[transition:scale_.3s_var(--spring),background-color_.3s] [&_img]:p-px [&_img]:size-full [&_img]:block [&_img]:object-contain [&_button:hover]:scale-110 [&&_button:active]:scale-92"></div><p></p></section>'; }).join("");
      function draw() {
        [0, 1, 2].forEach(function (s) {
          var c = w.children[s], b = c.querySelector("b"), L = A.filter(function (a) { return a[1] === s; }), n = L.length, first = L.find(function (a) { return a[2]; });
          if (last[s] !== undefined && last[s] !== n) { showAs(b, "", "up dn"); void b.offsetWidth; showAs(b, n > last[s] ? "up" : "dn", "up dn", "[.x-st-c_&.up:is(b)_span]:animate-[x-st-up_.5s_var(--spring)] [.x-st-c_&&.dn:is(b)_span]:animate-[x-st-dn_.5s_var(--spring)]"); } last[s] = n; b.firstElementChild.textContent = n;
          c.querySelector("p").textContent = say[s] || (s === 0 ? "Everything goes by itself" : first ? first[2] : s === 1 ? "Nothing to decide" : "Nothing went wrong");
        });
      }
      A.forEach(function (a, i) { var b = document.createElement("button"); b.dataset.part = "status"; b.type = "button"; b.style.setProperty("--i", i); b.innerHTML = '<img src="https://okkernoot.dev/lib/media/emoji3d/thumbs/realistic/' + a[0] + '.webp" alt="">'; a.el = b; place(a); w.children[a[1]].querySelector(".x-st-d").append(b);
        b.onclick = function () { if (a[1] === 0) return; go(a); };
        b.onpointerenter = b.onfocus = function () { if (a[1] && a[2]) w.children[a[1]].querySelector("p").textContent = a[2]; }; });
      function place(a) { a.el.dataset.s = a[1]; a.el.setAttribute("aria-label", a[1] === 0 ? a[0].replace("-", " ") + ", busy" : (a[1] === 1 ? "Say yes: " : "Try again: ") + a[2]); }
      /* A tile really moves: from where it was to its new place, on a spring. */
      function go(a) {
        var from = a.el.getBoundingClientRect(); a[1] = 0; place(a); w.children[0].querySelector(".x-st-d").append(a.el); draw();
        var to = a.el.getBoundingClientRect(), calm = matchMedia("(prefers-reduced-motion: reduce)").matches; if (calm) return;
        a.el.style.zIndex = 5; a.el.animate([{ transform: "translate(" + (from.left - to.left) + "px," + (from.top - to.top) + "px)" }, { transform: "translate(" + (from.left - to.left) * .4 + "px," + ((from.top - to.top) * .4 - 34) + "px) scale(1.25)", offset: .45 }, { transform: "none" }], { duration: 620, easing: "cubic-bezier(.3,.7,.2,1)" }).onfinish = function () { a.el.style.zIndex = ""; };
      }
      draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
