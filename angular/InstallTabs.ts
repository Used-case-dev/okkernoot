// @ts-nocheck
/* InstallTabs from Okkernoot, https://okkernoot.dev/lib/#/c/InstallTabs. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-install-tabs",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "InstallTabs" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="w-[min(560px,100%)] my-0 mx-auto py-10 px-5 font-(family-name:--font-sans) [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:-1px] motion-reduce:[&_*]:transition-none!"
      id="it"
    >
      <div
        class="x-it-t relative flex gap-0.5 mx-0 mt-0 mb-2 [&_button]:py-0 [&_button]:px-5 [&_button]:rounded-[16px] [&_button]:border-0 [&_button]:text-[16px]/[20px] [&_button]:relative [&_button]:z-1 [&_button]:h-11 [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-medium [&_button]:font-(family-name:--font-sans) [&_button]:tracking-[-.01em] [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:color_.2s,scale_.3s_var(--spring)] [&_button]:[font-feature-settings:normal] max-[480px]:[&_button]:py-0 max-[480px]:[&&_button]:px-3 [&_[aria-selected=true]]:text-(--ink-strong) [&_button:active]:scale-97 [&_button:hover]:text-(--ink-strong)"
        role="tablist"
        aria-label="Package manager"
      >
        <i
          class="absolute left-0 top-0 h-10 rounded-[16px] bg-(--surface-chip) transition-[transform,width] duration-400 ease-[cubic-bezier(.2,.9,.2,1)]"
        ></i>
      </div>
      <div
        class="x-it-c flex items-center gap-3 min-h-17 py-0 pr-3 pl-6 rounded-[24px] bg-(--surface-sunk) max-[480px]:pl-4 [&_code]:text-[16px]/[24px] [&_code]:flex-1 [&_code]:min-w-0 [&_code]:overflow-x-auto [&_code]:[scrollbar-width:none] [&_code]:whitespace-nowrap [&_code]:font-normal [&_code]:font-(family-name:--font-mono) [&_code]:text-(--ink-strong) [&_code]:[font-feature-settings:normal] [&_button]:p-0 [&_button]:size-11 [&_button]:rounded-[16px] [&_button]:border-0 [&_button]:relative [&_button]:flex-none [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:background-color_.2s,color_.2s,scale_.3s_var(--spring)] max-[480px]:[&&_code]:text-[14px] [&_code_span]:inline-block [&_code_span]:text-(--ink-strong) [&_code_span]:transition-[opacity,filter] [&_code_span]:duration-160 [&_code_span]:ease-[ease] [&_code_b]:font-normal [&_code_b]:text-(--ink-muted) [&_.ok]:text-(--ink-strong) [&_code_.w]:opacity-0 [&_code_.w]:blur-[4px] [&_button:active]:scale-97 [&_button:hover]:bg-(--surface-chip) [&_button:hover]:text-(--ink-strong)"
      >
        <code tabindex="0" role="tabpanel"></code>
        <button
          data-part="copy"
          type="button"
          data-tip="Copy"
          data-tip-align="end"
          aria-label="Copy the command"
        >
          <svg
            class="size-5 [grid-area:1_/_1] fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round] [transition:opacity_.2s,transform_.35s_cubic-bezier(.2,1.4,.3,1)] [.ok_&]:opacity-0 [.ok_&]:transform-[scale(.5)]"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <rect x="8" y="8" width="12" height="12" rx="3"></rect>
            <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"></path>
          </svg>
          <svg
            class="size-5 [grid-area:1_/_1] fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round] [transition:opacity_.2s,transform_.35s_cubic-bezier(.2,1.4,.3,1)] opacity-0 transform-[scale(.5)] [.ok_&&]:opacity-100 [.ok_&]:transform-none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="m5 12.5 4.5 4.5L19 7.5"></path>
          </svg>
        </button>
      </div>
    </div>
  `,
})
export class InstallTabs {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage, showAs }) => {
      /* The words that change between the package managers, and the ones that stay. */
      var P = "date-fns", RUN = { npm: ["npm", "install"], pnpm: ["pnpm", "add"], yarn: ["yarn", "add"], bun: ["bun", "add"] }, K = "package-manager", w = query("#it"), t = w.querySelector(".x-it-t"), pill = t.firstChild, code = w.querySelector("code"), copy = w.querySelector(".x-it-c button"), now = "npm";
      try { now = RUN[localStorage.getItem(K)] ? localStorage.getItem(K) : now; } catch (e) { /* private window */ }
      t.insertAdjacentHTML("beforeend", Object.keys(RUN).map(function (k) { return '<button data-part="manager" type="button" role="tab" data-k="' + k + '">' + k + "</button>"; }).join(""));
      code.innerHTML = "<span></span> <span></span> <b>" + P + "</b>"; var S = code.querySelectorAll("span");
      function pick(k, still) {
        now = k; [].forEach.call(t.querySelectorAll("button"), function (b) { var on = b.dataset.k === k; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; if (on) { pill.style.width = b.offsetWidth + "px"; pill.style.transform = "translateX(" + b.offsetLeft + "px)"; } });
        [0, 1].forEach(function (i) { if (S[i].textContent === RUN[k][i]) return; if (still) { S[i].textContent = RUN[k][i]; return; } showAs(S[i], "w", "w"); setTimeout(function () { S[i].textContent = RUN[k][i]; showAs(S[i], "", "w"); }, 160); });
        try { localStorage.setItem(K, k); } catch (e) { /* private window */ }
      }
      t.addEventListener("click", function (e) { var b = e.target.closest("[data-k]"); if (b) pick(b.dataset.k); });
      t.addEventListener("keydown", function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], l = Object.keys(RUN); if (!d) return; e.preventDefault(); pick(l[(l.indexOf(now) + d + l.length) % l.length]); t.querySelector('[data-k="' + now + '"]').focus(); });
      copy.addEventListener("click", function () { if (navigator.clipboard) navigator.clipboard.writeText(RUN[now].join(" ") + " " + P).catch(function () {}); copy.classList.add("ok"); copy.setAttribute("data-tip", "Copied"); clearTimeout(copy.t); copy.t = setTimeout(function () { copy.classList.remove("ok"); copy.setAttribute("data-tip", "Copy"); }, 1600); });
      pick(now, true); onPage(window, "resize", function () { pick(now, true); }); if (document.fonts) document.fonts.ready.then(function () { pick(now, true); });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
