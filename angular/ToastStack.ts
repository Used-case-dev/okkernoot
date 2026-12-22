// @ts-nocheck
/* ToastStack from Okkernoot, https://okkernoot.dev/lib/#/c/ToastStack. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-toast-stack",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="position: relative; height: 380px; padding: 24px 28px">
      <button
        class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_var(--dur-fast)_ease,opacity_var(--dur-fast)_ease,transform_var(--dur-fast)_ease] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
        type="button"
        id="tsb"
      >Show a message</button>
      <div class="absolute right-5 bottom-5 w-85 h-16" id="ts" aria-live="polite"></div>
    </div>
  `,
})
export class ToastStack {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, repeat }) => {
      var S = query("#ts"),
        list = [],
        open = false,
        n = 0;
      var I = {
        ok: '<path d="m5 12 4 4 10-10"/>',
        up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
        arch: '<rect x="3" y="5" width="18" height="4" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>',
      };
      function el(t) {
        var d = document.createElement("div");
        d.className = "cf-tstack-t absolute inset-x-0 bottom-0 flex items-center gap-3 min-h-13 py-2.5 pr-4.5 pl-4 rounded-[16px] bg-[color-mix(in_srgb,var(--action),var(--surface)_calc(var(--d,0)_*_16%))] text-[13.5px]/[20px] text-(--on-action) font-normal shadow-(--shadow-pop) [transition:transform_420ms_var(--ease-out),opacity_300ms,background-color_300ms] origin-[bottom_center] [font-feature-settings:normal] animate-[cf-toast-in_var(--dur-slow)_var(--ease-out)_backwards] [&>*]:transition-opacity [&>*]:duration-200 [&>*]:ease-[ease] [&:has(button)]:pr-2.5 [&>svg]:opacity-70 [&>div]:flex-1 [&>div]:min-w-0 [&_b]:block [&_b]:font-medium [&_small]:opacity-70 [&_small]:text-[12.5px] [&_button]:py-0 [&_button]:px-2.5 [&_button]:rounded-[7px] [&_button]:border-0 [&_button]:text-[13px]/[20px] [&_button]:h-7.5 [&_button]:bg-transparent [&_button]:text-inherit [&_button]:opacity-75 [&_button]:font-medium [&_button]:cursor-pointer [&_button]:[font-feature-settings:normal] [&_button:hover]:opacity-100 [&_button:hover]:bg-[rgba(127,127,127,.2)] [&.is-back>*]:opacity-0!";
        d.innerHTML =
          '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          I[t.i] +
          "</svg><div><b>" +
          t.t +
          "</b>" +
          (t.p != null ? '<div class="cf-pbar-track flex gap-0.5 h-1.5 overflow-hidden rounded-[3px] bg-(--surface-chip) [&_i]:rounded-[3px] [&_i]:block [&_i]:h-full [&_i]:bg-(--ink-strong) [&_i]:transition-[width] [&_i]:duration-600 [&_i]:ease-(--ease-out) [.cf-tstack-t_&]:h-[3px] [.cf-tstack-t_&]:mt-1.5 [.cf-tstack-t_&]:bg-[color-mix(in_srgb,var(--on-action)_20%,transparent)] [.cf-tstack-t_&_i]:bg-(--on-action) [&&_i.b]:bg-(--ink-muted)"><i style="width:' + t.p + '%"></i></div>' : "") +
          (t.s ? "<small>" + t.s + "</small>" : "") +
          "</div>" +
          (t.a ? '<button type="button">' + t.a + "</button>" : "");
        return d;
      }
      function lay() {
        list.forEach(function (x, i) {
          var y = open ? -i * 62 : -i * 10,
            s = open ? 1 : 1 - i * 0.05;
          x.style.transform = "translateY(" + y + "px) scale(" + s + ")";
          x.style.opacity = i > 2 ? 0 : 1;
          x.style.zIndex = 50 - i;
          x.style.setProperty("--d", open ? 0 : i);
          x.classList.toggle("is-back", !open && i > 0);
        });
      }
      function add(t) {
        var d = el(t);
        S.appendChild(d);
        list.unshift(d);
        if (list.length > 4) {
          var old = list.pop();
          old.remove();
        }
        lay();
        if (t.p != null) {
          var p = t.p,
            bar = d.querySelector("i"),
            iv = repeat(function () {
              p = Math.min(100, p + 6);
              bar.style.width = p + "%";
              if (p >= 100) {
                clearInterval(iv);
                d.querySelector("b").textContent = "schedule-january.pdf uploaded";
                d.querySelector(".cf-pbar-track").remove();
              }
            }, 260);
        }
      }
      S.addEventListener("mouseenter", function () {
        open = true;
        lay();
      });
      S.addEventListener("mouseleave", function () {
        open = false;
        lay();
      });
      S.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (b) {
          var d = b.closest(".cf-tstack-t");
          list.splice(list.indexOf(d), 1);
          d.remove();
          lay();
        }
      });
      var T = [
        { i: "ok", t: "Link copied" },
        { i: "arch", t: "Task archived", a: "Undo" },
        { i: "up", t: "schedule-january.pdf uploading", p: 20 },
        { i: "ok", t: "Invitation sent", s: "to emma@lightroom.com" },
      ];
      query("#tsb").onclick = function () {
        add(T[n++ % T.length]);
      };
      add(T[0]);
      add(T[1]);
      add(T[2]);
      n = 3;
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
