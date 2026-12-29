// @ts-nocheck
/* EditableField from Okkernoot, https://okkernoot.dev/lib/#/c/EditableField. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-editable-field",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "EditableField" },
  styleUrls: ["./okkernoot.css", "./EditableField.css"],
  template: `
    <div
      class="flex flex-col gap-5 max-w-140"
      style="padding: 28px; width: 100%; max-width: 560px; margin: 0 auto; box-sizing: border-box"
    >
      <div class="cf-edit flex flex-col gap-0.5 min-w-0">
        <span
          class="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        >Name</span>
        <div class="flex items-center gap-1.5 min-h-10 min-w-0">
          <span
            class="cf-edit-value min-w-0 text-[16px]/[24px] font-normal text-(--ink-strong) [overflow-wrap:anywhere] [font-feature-settings:normal] empty:before:content-[attr(data-empty)] empty:before:text-(--ink-faint) [.cf-edit.is-editing_&]:hidden [.cf-edit:not(.is-editing)_&]:transition-[opacity,translate,filter] [.cf-edit:not(.is-editing)_&]:duration-260 [.cf-edit:not(.is-editing)_&]:ease-(--ease-out)"
            data-empty="Still empty"
          >Light Room</span>
          <input
            data-part="name"
            class="cf-edit-field hidden flex-1 w-full h-(--control-height) min-w-0 py-0 px-(--space-3) rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] [.cf-edit.is-editing_&]:block [.cf-edit.is-editing_&]:animate-[cf-edit-in_var(--dur-base)_var(--ease-out)_backwards] [.cf-edit.is-editing_&]:transition-[opacity,translate,filter] [.cf-edit.is-editing_&]:duration-260 [.cf-edit.is-editing_&]:ease-(--ease-out)"
            type="text"
            aria-label="Name"
          >
          <button
            data-part="edit-name"
            type="button"
            class="cf-ib cf-edit-pen relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] [.cf-edit.is-editing_&]:hidden hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
            data-tip="Edit"
            aria-label="Edit name"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M4 20h4L19 9l-4-4L4 16z"></path>
              <path d="m13.5 6.5 4 4"></path>
            </svg>
          </button>
          <span
            class="inline-grid items-center justify-items-center text-(--accent) opacity-0 transform-[scale(.6)] [transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-spring)] [.cf-edit.is-saved_&]:opacity-100 [.cf-edit.is-saved_&]:transform-none"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="m5 12 4 4 10-10"></path>
            </svg>
          </span>
        </div>
      </div>
      <div class="cf-edit flex flex-col gap-0.5 min-w-0">
        <span
          class="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        >Mail</span>
        <div class="flex items-center gap-1.5 min-h-10 min-w-0">
          <span
            class="cf-edit-value min-w-0 text-[16px]/[24px] font-normal text-(--ink-strong) [overflow-wrap:anywhere] [font-feature-settings:normal] empty:before:content-[attr(data-empty)] empty:before:text-(--ink-faint) [.cf-edit.is-editing_&]:hidden [.cf-edit:not(.is-editing)_&]:transition-[opacity,translate,filter] [.cf-edit:not(.is-editing)_&]:duration-260 [.cf-edit:not(.is-editing)_&]:ease-(--ease-out)"
            data-empty="Still empty"
          >hello&#64;lightroom.com</span>
          <input
            data-part="mail"
            class="cf-edit-field hidden flex-1 w-full h-(--control-height) min-w-0 py-0 px-(--space-3) rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] [.cf-edit.is-editing_&]:block [.cf-edit.is-editing_&]:animate-[cf-edit-in_var(--dur-base)_var(--ease-out)_backwards] [.cf-edit.is-editing_&]:transition-[opacity,translate,filter] [.cf-edit.is-editing_&]:duration-260 [.cf-edit.is-editing_&]:ease-(--ease-out)"
            type="email"
            aria-label="Mail"
          >
          <button
            data-part="edit-mail"
            type="button"
            class="cf-ib cf-edit-pen relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] [.cf-edit.is-editing_&]:hidden hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
            data-tip="Edit"
            aria-label="Edit mail"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M4 20h4L19 9l-4-4L4 16z"></path>
              <path d="m13.5 6.5 4 4"></path>
            </svg>
          </button>
          <span
            class="inline-grid items-center justify-items-center text-(--accent) opacity-0 transform-[scale(.6)] [transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-spring)] [.cf-edit.is-saved_&]:opacity-100 [.cf-edit.is-saved_&]:transform-none"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="m5 12 4 4 10-10"></path>
            </svg>
          </span>
        </div>
      </div>
      <div class="cf-edit flex flex-col gap-0.5 min-w-0">
        <span
          class="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        >About the studio</span>
        <div class="flex items-center gap-1.5 min-h-10 min-w-0">
          <span
            class="cf-edit-value min-w-0 text-[16px]/[24px] font-normal text-(--ink-strong) [overflow-wrap:anywhere] [font-feature-settings:normal] empty:before:content-[attr(data-empty)] empty:before:text-(--ink-faint) [.cf-edit.is-editing_&]:hidden [.cf-edit:not(.is-editing)_&]:transition-[opacity,translate,filter] [.cf-edit:not(.is-editing)_&]:duration-260 [.cf-edit:not(.is-editing)_&]:ease-(--ease-out)"
            data-empty="Still empty"
          >Yoga and meditation in Utrecht. Classes in the morning and the evening.</span>
          <textarea
            data-part="about-the-studio"
            class="cf-edit-field hidden flex-1 w-full min-w-0 min-h-22 h-auto py-2 px-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] resize-y placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] [.cf-edit.is-editing_&]:block [.cf-edit.is-editing_&]:animate-[cf-edit-in_var(--dur-base)_var(--ease-out)_backwards] [.cf-edit.is-editing_&]:transition-[opacity,translate,filter] [.cf-edit.is-editing_&]:duration-260 [.cf-edit.is-editing_&]:ease-(--ease-out)"
            aria-label="About the studio"
            rows="3"
          ></textarea>
          <button
            data-part="edit-about-studio"
            type="button"
            class="cf-ib cf-edit-pen relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] [.cf-edit.is-editing_&]:hidden hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
            data-tip="Edit"
            aria-label="Edit about the studio"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M4 20h4L19 9l-4-4L4 16z"></path>
              <path d="m13.5 6.5 4 4"></path>
            </svg>
          </button>
          <span
            class="inline-grid items-center justify-items-center text-(--accent) opacity-0 transform-[scale(.6)] [transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-spring)] [.cf-edit.is-saved_&]:opacity-100 [.cf-edit.is-saved_&]:transform-none"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="m5 12 4 4 10-10"></path>
            </svg>
          </span>
        </div>
      </div>
    </div>
  `,
})
export class EditableField {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ queryAll }) => {
      queryAll(".cf-edit").forEach(function (ed) {
        var v = ed.querySelector(".cf-edit-value"),
          f = ed.querySelector(".cf-edit-field"),
          pen = ed.querySelector(".cf-edit-pen"),
          t;
        function open() {
          f.value = v.textContent;
          ed.classList.add("is-editing");
          ed.classList.remove("is-saved");
          f.focus();
          if (f.select) f.select();
        }
        function close(save) {
          if (!ed.classList.contains("is-editing")) return;
          var changed = save && f.value.trim() !== v.textContent;
          if (save) v.textContent = f.value.trim();
          ed.classList.remove("is-editing");
          if (changed) {
            ed.classList.add("is-saved");
            clearTimeout(t);
            t = setTimeout(function () {
              ed.classList.remove("is-saved");
            }, 1600);
          }
          pen.focus();
        }
        pen.addEventListener("click", function () {
          ContentFirst.smooth(open, ".cf-edit");
        });
        f.addEventListener("blur", function () {
          close(true);
        });
        f.addEventListener("keydown", function (e) {
          if (e.key === "Escape") {
            e.preventDefault();
            close(false);
          }
          if (e.key === "Enter" && (f.tagName !== "TEXTAREA" || e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            close(true);
          }
        });
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
