// @ts-nocheck
/* Textarea from Okkernoot, https://okkernoot.dev/lib/#/c/Textarea. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-textarea",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Textarea" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="w-[min(480px,100%)] my-0 mx-auto p-8 text-[16px]/[24px] font-normal tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal] [&_textarea]:px-4 [&_textarea]:border-0 [&_textarea]:[font:inherit] [&_textarea]:block [&_textarea]:w-full [&_textarea]:min-h-26 [&_textarea]:max-h-80 [&_textarea]:pt-4 [&_textarea]:pb-1.5 [&_textarea]:outline-none [&_textarea]:bg-transparent [&_textarea]:bg-none [&_textarea]:[letter-spacing:inherit] [&_textarea]:text-inherit [&_textarea]:resize-none [&_textarea]:[field-sizing:content] [&_textarea]:placeholder:text-(--ink-faint) [&_div.is-over]:shadow-[0_0_0_1px_var(--danger)]"
    >
      <label class="block mb-2 font-medium" for="ta-1">What went well?</label>
      <div
        class="rounded-[16px] bg-(--surface-sunk) transition-[background-color,box-shadow] duration-200 ease-[ease] focus-within:bg-(--surface-raised) focus-within:shadow-[0_0_0_1px_var(--ink-strong)]"
      >
        <textarea
          class="[.is-over_&:is(p,svg_circle+circle)]:text-(--danger) [.is-over_&:is(p,svg_circle+circle)]:stroke-(--danger)"
          data-part="text"
          id="ta-1"
          maxlength="400"
          data-max="280"
          aria-describedby="ta-2"
          placeholder="Write it as you would say it"
        >The new menu. Three tables asked for the soup again, and one wanted to take it home.</textarea>
        <p
          class="flex items-center justify-end gap-2 m-0 px-4 pt-1 pb-3 text-[14px]/[20px] text-(--ink-muted) tabular-nums [.is-over_&:is(p,svg_circle+circle)]:text-(--danger) [.is-over_&:is(p,svg_circle+circle)]:stroke-(--danger)"
          id="ta-2"
        ><svg
            class="size-4.5 -rotate-90 fill-none stroke-(--surface-chip) stroke-1 [.is-over_&:is(p,svg_circle+circle)]:text-(--danger) [.is-over_&:is(p,svg_circle+circle)]:stroke-(--danger)"
            viewBox="0 0 18 18"
            aria-hidden="true"
          >
            <circle
              class="[.is-over_&:is(p,svg_circle+circle)]:text-(--danger) [.is-over_&:is(p,svg_circle+circle)]:stroke-(--danger)"
              cx="9"
              cy="9"
              r="7"
            ></circle>
            <circle
              class="stroke-(--ink-strong) [stroke-dasharray:var(--p,0)_100] [stroke-linecap:round] transition-[stroke-dasharray] duration-200 ease-[ease] [.is-over_&:is(p,svg_circle+circle)]:text-(--danger) [.is-over_&:is(p,svg_circle+circle)]:stroke-(--danger)"
              cx="9"
              cy="9"
              r="7"
              pathLength="100"
            ></circle>
          </svg><span
            class="[.is-over_&:is(p,svg_circle+circle)]:text-(--danger) [.is-over_&:is(p,svg_circle+circle)]:stroke-(--danger)"
          ></span></p>
      </div>
    </div>
  `,
})
export class Textarea {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, () => {
      var w = document.currentScript.previousElementSibling, t = w.querySelector("textarea"), n = w.querySelector("span"), max = +t.dataset.max;
      /* It grows with what you write. The count only speaks when it gets close. */
      function fit() { if (!CSS.supports("field-sizing", "content")) { t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; } var left = max - t.value.length; t.parentNode.classList.toggle("is-over", left < 0); t.parentNode.style.setProperty("--p", Math.min(100, t.value.length / max * 100)); n.textContent = left < 0 ? -left + " too many" : left <= 60 ? left + " left" : ""; }
      t.addEventListener("input", fit); fit();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
