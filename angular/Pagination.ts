// @ts-nocheck
/* Pagination from Okkernoot, https://okkernoot.dev/lib/#/c/Pagination. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-pagination",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Pagination" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-pg grid gap-8.5 w-full max-w-155 my-0 mx-auto py-11 px-7 text-[15px]/[22px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&>*]:flex [&>*]:items-center [&>*]:justify-center max-[460px]:py-8 max-[460px]:px-3.5 [&_button]:p-0 [&_button]:border-0 [&_button]:text-[15px]/[20px] [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-medium [&_button]:tracking-[-.01em] [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:tabular-nums [&_button]:[transition:color_.2s,scale_.35s_var(--spring),background-color_.2s] [&_button:disabled]:opacity-30 [&_button:disabled]:cursor-default [&_button:hover:not(:disabled)]:text-(--ink-strong) [&_button:active:not(:disabled)]:scale-92 motion-reduce:[&_*]:transition-none!"
      id="x-pg"
    >
      <nav
        class="relative gap-0.5 [&_b]:relative [&_b]:z-1 [&_b]:flex [&_b]:font-normal [&_i]:size-10.5 [&_i]:rounded-full [&_i]:absolute [&_i]:left-0 [&_i]:top-0 [&_i]:bg-(--action) [&_i]:transition-[transform] [&_i]:duration-550 [&_i]:ease-(--spring) max-[460px]:[&&_i]:size-9 [&_b_button]:size-10.5 [&_b_button]:grid [&_b_button]:items-center [&_b_button]:justify-items-center [&_b_span]:size-10.5 [&_b_span]:grid [&_b_span]:items-center [&_b_span]:justify-items-center max-[460px]:[&&_b_button]:size-9 max-[460px]:[&&_b_span]:size-9 [&_[aria-current]]:text-(--on-action)!"
        aria-label="Pages"
      ></nav>
      <div
        class="gap-4! [&_div]:overflow-hidden [&_div]:relative [&_div]:flex [&_div]:items-center [&_div]:h-10.5 [&_div]:w-44 [&_div]:[-webkit-mask-image:linear-gradient(90deg,transparent,#000_26%,#000_74%,transparent)] [&_div]:[mask-image:linear-gradient(90deg,transparent,#000_26%,#000_74%,transparent)] [&_div_span]:flex [&_div_span]:transition-[transform] [&_div_span]:duration-600 [&_div_span]:ease-(--spring) [&_div_i]:my-0 [&_div_i]:mx-[7px] [&_div_i]:size-[7px] [&_div_i]:rounded-[4px] [&_div_i]:flex-none [&_div_i]:bg-(--ink-faint) [&_div_i]:opacity-50 [&_div_i]:[transition:width_.5s_var(--spring),opacity_.3s,background-color_.3s,margin_.5s_var(--spring)] [&_div_i.on]:my-0 [&_div_i.on]:mx-[7px] [&_div_i.on]:w-[25px] [&_div_i.on]:bg-(--ink-strong) [&_div_i.on]:opacity-100"
        role="group"
        aria-label="Photos"
      ></div>
      <div class="flex-col gap-3.5">
        <button
          data-part="show-more"
          class="relative min-w-58 h-12.5 overflow-hidden rounded-[25px] before:inset-0 before:absolute before:bg-(--surface-hover) before:origin-[0_50%] before:transform-[scaleX(var(--p,.08))] before:transition-[transform] before:duration-800 before:ease-(--spring) [&_span]:relative [&&]:py-0 [&&]:px-6.5 [&&]:bg-(--surface-chip) [&&]:text-(--ink-strong)"
          type="button"
        >
          <span></span>
        </button>
        <small aria-live="polite" style="font-size:14px"></small>
      </div>
    </div>
  `,
})
export class Pagination {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, showAs }) => {
      var w = query("#x-pg"), n = w.children[0], d = w.children[1], m = w.children[2], L = '<path d="m14.500 6-6 6 6 6"/>', R = '<path d="m9.500 6 6 6-6 6"/>', A = function (p, t) { return '<button data-part=previous-or-next class="a [.x-pg_&&]:size-10.5 [.x-pg_&]:rounded-full [.x-pg_&]:grid [.x-pg_&]:items-center [.x-pg_&]:justify-items-center [.x-pg_&:hover:not(:disabled)]:bg-(--surface-chip)" type="button" aria-label="' + t + '"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg></button>"; }, T = 13, p = 6;
      n.innerHTML = A(L, "Previous page") + "<b></b><i></i>" + A(R, "Next page");
      function one() {
        var s = [1, 2, 3, 4, 5]; if (p > 3 && p < T - 2) s = [1, "", p - 1, p, p + 1, "", T]; else if (p <= 3) s = [1, 2, 3, 4, 5, "", T]; else s = [1, "", T - 4, T - 3, T - 2, T - 1, T];
        n.children[1].innerHTML = s.map(function (x) { return x === "" ? "<span>…</span>" : '<button data-part=page type="button" data-p="' + x + '"' + (x === p ? ' aria-current="page"' : "") + ' aria-label="Page ' + x + '">' + x + "</button>"; }).join("");
        var c = n.querySelector("[aria-current]"); n.children[2].style.transform = "translateX(" + (n.children[1].offsetLeft + c.offsetLeft - (c.offsetParent === n ? n.children[1].offsetLeft : 0)) + "px)"; n.children[0].disabled = p === 1; n.children[3].disabled = p === T;
      }
      n.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; p = b.dataset.p ? +b.dataset.p : Math.max(1, Math.min(T, p + (b === n.children[0] ? -1 : 1))); one(); }; one();
      var N = 24, k = 4; d.innerHTML = A(L, "Previous photo") + '<div aria-hidden="true"><span>' + new Array(N + 1).join("<i></i>") + "</span></div>" + A(R, "Next photo");
      function two() { var s = d.querySelector("span"); [].forEach.call(s.children, function (x, i) { showAs(x, i === k ? "on" : "", "on"); }); s.style.transform = "translateX(" + (88 - 19.500 - k * 21) + "px)"; d.children[0].disabled = !k; d.children[2].disabled = k === N - 1; }
      d.children[0].onclick = function () { k--; two(); }; d.children[2].onclick = function () { k++; two(); }; two();
      var all = 312, seen = 25, b = m.children[0]; function three() { b.style.setProperty("--p", seen / all); b.firstElementChild.textContent = seen >= all ? "Back to the first 25" : "Show " + Math.min(48, all - seen) + " more"; m.children[1].textContent = seen >= all ? "That was everything" : "You have seen " + seen + " of " + all; }
      b.onclick = function () { seen = seen >= all ? 25 : Math.min(all, seen + 48); three(); }; three();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
