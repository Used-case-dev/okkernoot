// @ts-nocheck
/* ExpandableText from Okkernoot, https://okkernoot.dev/lib/#/c/ExpandableText. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-expandable-text",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ExpandableText" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 28px; width: 100%; max-width: 609px; margin: 0 auto; box-sizing: border-box">
      <div class="cf-more max-w-140 [&>button]:mt-1" id="mr">
        <div
          class="m-0 text-[19px]/[26px] font-medium tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
          style="margin-bottom: 8px"
        >About Light Room</div>
        <div
          class="cf-more-text relative overflow-hidden text-[15px]/[25px] font-normal text-(--ink) transition-[height] duration-380 ease-(--ease-out) [font-feature-settings:normal] after:inset-x-0 after:absolute after:bottom-0 after:h-12.5 after:bg-[linear-gradient(to_bottom,transparent,var(--surface))] after:[transition:opacity_var(--dur-base)] after:pointer-events-none [.cf-more.is-open_&]:after:opacity-0"
        >
          <p class="mx-0 mt-0 mb-3">Light Room is a yoga studio on the Oudegracht in Utrecht, in an old warehouse with windows up to the ceiling. We teach every day, from seven in the morning to nine at night.</p>
          <p class="mx-0 mt-0 mb-3">Classes are small, with fourteen people at most, so the teacher sees everyone. New here? Start with Hatha for beginners on Wednesday morning. Mats, blocks and blankets are ready.</p>
          <p class="mx-0 mt-0 mb-3">After class there is tea in the hall. Your class card stays valid for a year.</p>
        </div>
        <button
          data-part="read-more"
          class="inline-flex items-center gap-(--space-2) h-auto py-0.5 px-0 rounded-(--radius-pill) border-0 bg-transparent bg-none text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-transparent hover:bg-none hover:[text-decoration:underline] hover:[text-underline-offset:3px] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
          type="button"
          aria-expanded="false"
        >Read more</button>
      </div>
    </div>
  `,
})
export class ExpandableText {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#mr"),
        t = w.querySelector(".cf-more-text"),
        b = w.querySelector("button"),
        closed = 75;
      t.style.height = closed + "px";
      b.addEventListener("click", function () {
        var o = !w.classList.contains("is-open");
        w.classList.toggle("is-open", o);
        t.style.height = (o ? t.scrollHeight : closed) + "px";
        b.textContent = o ? "Show less" : "Read more";
        b.setAttribute("aria-expanded", o);
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
