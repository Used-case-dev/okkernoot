// @ts-nocheck
/* NotificationPrefs from Okkernoot, https://okkernoot.dev/lib/#/c/NotificationPrefs. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-notification-prefs",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "NotificationPrefs" },
  styleUrls: ["./okkernoot.css", "./NotificationPrefs.css"],
  template: `
    <div style="padding: 22px 28px; width: 100%; max-width: 640px; margin: 0 auto; box-sizing: border-box">
      <div
        class="m-0 text-[28px]/[34px] font-normal tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
        style="margin-bottom: 14px"
      >Notifications</div>
      <table class="w-full border-collapse text-[13.5px]/[20px] font-normal [font-feature-settings:normal]">
        <tbody>
          <tr>
            <th
              class="w-19 px-1.5 pt-0 pb-2.5 text-[12.5px]/[16px] font-medium text-(--ink-muted) first:w-auto first:text-left first:pl-0"
            >When</th>
            <th
              class="w-19 px-1.5 pt-0 pb-2.5 text-[12.5px]/[16px] font-medium text-(--ink-muted) first:w-auto first:text-left first:pl-0"
            >Mail</th>
            <th
              class="w-19 px-1.5 pt-0 pb-2.5 text-[12.5px]/[16px] font-medium text-(--ink-muted) first:w-auto first:text-left first:pl-0"
            >Phone</th>
            <th
              class="w-19 px-1.5 pt-0 pb-2.5 text-[12.5px]/[16px] font-medium text-(--ink-muted) first:w-auto first:text-left first:pl-0"
            >In the app</th>
          </tr>
          <tr>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >A class gets booked</td>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >
              <span
                class="cf-check flex items-center justify-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer"
              >
                <input
                  class="relative flex-none size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute [&&]:checked:bg-(--action) checked:shadow-[inset_0_0_0_1px_var(--action)] indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)]"
                  data-part="option"
                  type="checkbox"
                  aria-label="Mail"
                >
              </span>
            </td>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >
              <span
                class="cf-check flex items-center justify-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer"
              >
                <input
                  class="relative flex-none size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute [&&]:checked:bg-(--action) checked:shadow-[inset_0_0_0_1px_var(--action)] indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)]"
                  data-part="option"
                  type="checkbox"
                  checked
                  aria-label="Phone"
                >
              </span>
            </td>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >
              <span
                class="cf-check flex items-center justify-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer"
              >
                <input
                  class="relative flex-none size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute [&&]:checked:bg-(--action) checked:shadow-[inset_0_0_0_1px_var(--action)] indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)]"
                  data-part="option"
                  type="checkbox"
                  checked
                  aria-label="In the app"
                >
              </span>
            </td>
          </tr>
          <tr>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >Someone cancels</td>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >
              <span
                class="cf-check flex items-center justify-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer"
              >
                <input
                  class="relative flex-none size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute [&&]:checked:bg-(--action) checked:shadow-[inset_0_0_0_1px_var(--action)] indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)]"
                  data-part="option"
                  type="checkbox"
                  checked
                  aria-label="Mail"
                >
              </span>
            </td>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >
              <span
                class="cf-check flex items-center justify-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer"
              >
                <input
                  class="relative flex-none size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute [&&]:checked:bg-(--action) checked:shadow-[inset_0_0_0_1px_var(--action)] indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)]"
                  data-part="option"
                  type="checkbox"
                  checked
                  aria-label="Phone"
                >
              </span>
            </td>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >
              <span
                class="cf-check flex items-center justify-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer"
              >
                <input
                  class="relative flex-none size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute [&&]:checked:bg-(--action) checked:shadow-[inset_0_0_0_1px_var(--action)] indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)]"
                  data-part="option"
                  type="checkbox"
                  checked
                  aria-label="In the app"
                >
              </span>
            </td>
          </tr>
          <tr>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >A payment fails</td>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >
              <span
                class="cf-check flex items-center justify-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer"
              >
                <input
                  class="relative flex-none size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute [&&]:checked:bg-(--action) checked:shadow-[inset_0_0_0_1px_var(--action)] indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)]"
                  data-part="option"
                  type="checkbox"
                  checked
                  aria-label="Mail"
                >
              </span>
            </td>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >
              <span
                class="cf-check flex items-center justify-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer"
              >
                <input
                  class="relative flex-none size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute [&&]:checked:bg-(--action) checked:shadow-[inset_0_0_0_1px_var(--action)] indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)]"
                  data-part="option"
                  type="checkbox"
                  aria-label="Phone"
                >
              </span>
            </td>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >
              <span
                class="cf-check flex items-center justify-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer"
              >
                <input
                  class="relative flex-none size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute [&&]:checked:bg-(--action) checked:shadow-[inset_0_0_0_1px_var(--action)] indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)]"
                  data-part="option"
                  type="checkbox"
                  checked
                  aria-label="In the app"
                >
              </span>
            </td>
          </tr>
          <tr>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >Someone mentions you</td>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >
              <span
                class="cf-check flex items-center justify-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer"
              >
                <input
                  class="relative flex-none size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute [&&]:checked:bg-(--action) checked:shadow-[inset_0_0_0_1px_var(--action)] indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)]"
                  data-part="option"
                  type="checkbox"
                  aria-label="Mail"
                >
              </span>
            </td>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >
              <span
                class="cf-check flex items-center justify-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer"
              >
                <input
                  class="relative flex-none size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute [&&]:checked:bg-(--action) checked:shadow-[inset_0_0_0_1px_var(--action)] indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)]"
                  data-part="option"
                  type="checkbox"
                  checked
                  aria-label="Phone"
                >
              </span>
            </td>
            <td
              class="h-11.5 text-center shadow-[inset_0_1px_0_var(--line)] first:py-[11px] first:pr-2 first:pl-0 first:text-left first:text-(--ink-strong)"
            >
              <span
                class="cf-check flex items-center justify-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer"
              >
                <input
                  class="relative flex-none size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute [&&]:checked:bg-(--action) checked:shadow-[inset_0_0_0_1px_var(--action)] indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)]"
                  data-part="option"
                  type="checkbox"
                  checked
                  aria-label="In the app"
                >
              </span>
            </td>
          </tr>
        </tbody>
      </table>
      <div style="margin-top: 18px">
        <div
          class="cf-setrow flex flex-wrap items-center gap-y-2 gap-x-4 min-h-14 py-1.5 px-0 [.cf-setrow+&]:shadow-[0_-1px_0_var(--line)]"
        >
          <div class="flex-1 min-w-50"><b class="block text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]">Quiet hours</b><small class="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]">No notifications on your phone between 22:00 and 07:00</small></div>
          <button
            data-part="quiet-hours"
            class="cf-toggle relative flex-none w-8.5 h-5 rounded-(--radius-pill) border-0 bg-(--surface-chip) cursor-pointer [transition:background-color_var(--dur-base)_var(--ease-out)] shadow-none after:size-4 after:rounded-full after:absolute after:top-0.5 after:left-0.5 after:bg-(--ink-faint) after:shadow-[0_1px_3px_rgba(10,10,11,.2)] after:[transition:transform_var(--dur-base)_var(--ease-spring),width_var(--dur-fast)_var(--ease-out),background-color_var(--dur-fast)] aria-checked:shadow-none aria-checked:bg-(--action) focus-visible:outline-none [&&]:focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] aria-checked:after:transform-[translateX(14px)] active:after:w-[21px] aria-checked:after:bg-(--on-accent) active:aria-checked:after:transform-[translateX(9px)]"
            type="button"
            role="switch"
            aria-checked="true"
            aria-label="Quiet hours"
          ></button>
        </div>
        <div
          class="cf-setrow flex flex-wrap items-center gap-y-2 gap-x-4 min-h-14 py-1.5 px-0 shadow-[0_-1px_0_var(--line)]"
        >
          <div class="flex-1 min-w-50"><b class="block text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]">Overview by mail</b><small
              class="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              id="npd"
            >Every Monday at 08:00</small></div>
          <div
            class="relative inline-flex flex-1 justify-self-start w-fit min-w-50 p-[3px] rounded-(--radius-pill) bg-(--surface-chip) max-[720px]:max-w-full max-[720px]:overflow-x-auto max-[720px]:[scrollbar-width:none] [&_button]:py-0 [&_button]:px-3.5 [&_button]:border-0 [&_button]:text-[13px]/[20px] [&_button]:relative [&_button]:z-1 [&_button]:font-medium [&_button]:h-7.5 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:color_var(--dur-base)] [&_button]:[font-feature-settings:normal] [&_button]:rounded-(--radius-pill) max-[720px]:[&_button]:whitespace-nowrap max-[720px]:[&_button]:flex-none [&_button:focus-visible]:outline-none [&_button:focus-visible]:shadow-[0_0_0_1px_var(--ink-strong)] [&_button[aria-pressed=true]]:text-(--accent-ink)"
            role="group"
            id="nps"
          >
            <button data-part="option" aria-pressed="false" data-t="Every morning at 08:00">Daily</button>
            <button data-part="option" aria-pressed="true" data-t="Every Monday at 08:00">Weekly</button>
            <button data-part="option" aria-pressed="false" data-t="No overview">Off</button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class NotificationPrefs {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, queryAll }) => {
      queryAll(".cf-toggle").forEach(function (t) {
        t.onclick = function () {
          t.setAttribute("aria-checked", t.getAttribute("aria-checked") !== "true");
        };
      });
      var seg = query("#nps"),
        d = query("#npd"),
        pill = document.createElement("span");
      pill.className = "absolute inset-y-[3px] inset-x-0 rounded-(--radius-pill) bg-(--surface-raised) shadow-none [clip-path:inset(0_var(--pil-r)_0_var(--pil-l)_round_var(--radius-pill))] [transition:--pil-l_320ms_var(--ease-out),--pil-r_240ms_var(--ease-out)] [[data-theme=dark]_&]:bg-[#3a3a41] motion-reduce:transition-none!";
      seg.prepend(pill);
      function place() {
        var on = seg.querySelector('[aria-pressed="true"]');
        pill.style.setProperty("--pil-l", on.offsetLeft + "px");
        pill.style.setProperty("--pil-r", seg.clientWidth - on.offsetLeft - on.offsetWidth + "px");
      }
      seg.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        seg.querySelectorAll("button").forEach(function (x) {
          x.setAttribute("aria-pressed", x === b);
        });
        d.textContent = b.dataset.t;
        place();
      });
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(place);
      place();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
