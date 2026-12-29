// @ts-nocheck
/* Toast from Okkernoot, https://okkernoot.dev/lib/#/c/Toast. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-toast",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Toast" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      style="padding:32px 24px;display:flex;gap:12px;flex-wrap:wrap;width:100%;max-width:320px;margin:0 auto;box-sizing:border-box"
    >
      <div
        class="cf-toast inline-flex items-center justify-center gap-3 h-10 py-0 px-4 rounded-(--radius-md) bg-(--action) text-[14px]/[20px] text-(--on-action) font-normal shadow-(--shadow-pop) animate-[cf-toast-in_var(--dur-slow)_var(--ease-out)_backwards] [font-feature-settings:normal] [&:has(button)]:pr-1.5"
      >Task archived<button
          class="h-7 py-0 px-2 rounded-[4px] border-0 bg-transparent text-[14px]/[20px] font-medium text-(--on-action) opacity-70 cursor-pointer active:scale-97 hover:opacity-100 hover:bg-[rgba(127,127,127,.18)]"
          data-part="undo"
          type="button"
        >Undo</button></div>
      <div
        class="cf-toast inline-flex items-center justify-center gap-3 h-10 py-0 px-4 rounded-(--radius-md) bg-(--action) text-[14px]/[20px] text-(--on-action) font-normal shadow-(--shadow-pop) animate-[cf-toast-in_var(--dur-slow)_var(--ease-out)_backwards] [font-feature-settings:normal] [&:has(button)]:pr-1.5"
        style="animation-delay:.2s"
      >Link copied</div>
    </div>
  `,
})
export class Toast {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      query('.cf-toast button').addEventListener('click',function(){this.parentNode.firstChild.data='Task restored';this.remove()});
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
