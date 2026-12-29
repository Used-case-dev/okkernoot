// @ts-nocheck
/* TagInput from Okkernoot, https://okkernoot.dev/lib/#/c/TagInput. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-tag-input",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "TagInput" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 28px; width: 100%; max-width: 440px; margin: 0 auto; box-sizing: border-box">
      <div class="flex flex-col gap-1.5 [&[hidden]]:hidden">
        <label
          class="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
          for="tgi"
        >Keywords</label>
        <div
          class="cf-taginput flex flex-wrap items-center gap-1 min-h-(--control-height) p-1 rounded-(--radius-md) bg-(--surface-chip) cursor-text [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] focus-within:bg-(--surface-raised) focus-within:shadow-[0_0_0_1px_var(--control-line)]"
          id="tgw"
        >
          <input
            class="flex-1 min-w-22.5 h-7 py-0 px-1.5 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) outline-none [font-feature-settings:normal] placeholder:text-(--ink-faint)"
            data-part="keywords"
            id="tgi"
            placeholder="Type and press Enter"
            autocomplete="off"
          >
        </div>
        <div
          class="flex flex-wrap items-center gap-1.5 mt-2 text-[14px]/[20px] font-normal text-(--ink-faint) [font-feature-settings:normal]"
          id="tgs"
        >Used often <button
            data-part="suggestion"
            class="h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
            type="button"
          >beginners</button><button
            data-part="suggestion"
            class="h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
            type="button"
          >meditation</button><button
            data-part="suggestion"
            class="h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
            type="button"
          >breathwork</button></div>
      </div>
    </div>
  `,
})
export class TagInput {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#tgw"),
        i = query("#tgi"),
        s = query("#tgs"),
        tags = ["yoga", "morning class"],
        armed = false;
      var X =
        '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>';
      function draw() {
        w.querySelectorAll(".cf-chipx").forEach(function (c) {
          c.remove();
        });
        tags.forEach(function (t, k) {
          var c = document.createElement("span");
          c.className = "cf-chipx inline-flex items-center gap-1 h-6.5 py-0 pr-1 pl-2 rounded-(--radius-sm) bg-(--surface-raised) text-[14px]/[20px] font-normal text-(--ink-strong) shadow-[0_1px_2px_rgba(10,10,11,.06)] animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] [font-feature-settings:normal] [&_button]:p-0 [&_button]:size-4.5 [&_button]:rounded-[4px] [&_button]:border-0 [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button:active]:scale-97 [&_button:hover]:bg-(--surface-hover) [&_button:hover]:text-(--ink-strong) [.cf-taginput:focus-within_&]:bg-(--surface-chip) [.cf-taginput:focus-within_&]:shadow-none [.cf-taginput_&&.is-mark]:bg-(--surface-hover)" + (armed && k === tags.length - 1 ? " is-mark" : "");
          c.textContent = t;
          var b = document.createElement("button"); b.dataset.part = "take-away";
          b.type = "button";
          b.setAttribute("aria-label", t + " remove");
          b.innerHTML = X;
          b.onclick = function () {
            tags.splice(k, 1);
            ContentFirst.smooth(draw, "#tgs > *");
          };
          c.appendChild(b);
          w.insertBefore(c, i);
        });
        s.querySelectorAll("button").forEach(function (b) {
          b.hidden = tags.indexOf(b.textContent) > -1;
        });
      }
      function add(t) {
        t = t.trim().toLowerCase().replace(/,$/, "");
        if (t && tags.indexOf(t) < 0) tags.push(t);
        i.value = "";
        armed = false;
        ContentFirst.smooth(draw, "#tgs > *");
      }
      w.addEventListener("click", function () {
        i.focus();
      });
      i.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === ",") {
          e.preventDefault();
          add(i.value);
        } else if (e.key === "Backspace" && !i.value && tags.length) {
          if (armed) {
            tags.pop();
            armed = false;
          } else armed = true;
          ContentFirst.smooth(draw, "#tgs > *");
        } else armed = false;
      });
      s.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (b) add(b.textContent);
      });
      draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
