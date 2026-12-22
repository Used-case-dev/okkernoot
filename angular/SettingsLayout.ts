// @ts-nocheck
/* SettingsLayout from Okkernoot, https://okkernoot.dev/lib/#/c/SettingsLayout. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-settings-layout",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css", "./SettingsLayout.css"],
  template: `
    <div
      class="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
      style="min-height: 600px; align-content: start"
    >
      <div
        class="grid grid-cols-[220px_minmax(0,1fr)] gap-11.5 w-[min(880px,100%)] text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal] max-[720px]:gap-5 max-[720px]:grid-cols-[1fr] [&_nav]:gap-0.5 [&_nav]:grid [&_nav]:[align-content:start] [&_h2]:mx-0 [&_h2]:text-[26px]/[32px] [&_h2]:mt-0 [&_h2]:mb-4.5 [&_h2]:font-normal [&_h2]:tracking-[-.04em] [&_h2]:text-(--ink-strong) [&_h2]:[font-feature-settings:normal] max-[720px]:[&&_nav]:flex max-[720px]:[&_nav]:overflow-x-auto max-[720px]:[&_nav]:[scrollbar-width:none] [&_nav_button]:py-2 [&_nav_button]:px-3 [&_nav_button]:gap-[11px] [&_nav_button]:rounded-[12px] [&_nav_button]:flex [&_nav_button]:items-center [&_nav_button]:text-left [&_nav_button]:text-(--ink-muted) max-[720px]:[&_nav_button]:flex-none [&_nav_button:hover]:bg-(--surface-sunk) [&_nav_button[aria-current]]:bg-(--surface-sunk) [&_nav_button[aria-current]]:text-(--ink-strong)"
        id="sl"
      >
        <nav aria-label="Settings"></nav>
        <section aria-live="polite"></section>
      </div>
    </div>
  `,
})
export class SettingsLayout {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var S = {
          Profile: [
            '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.7 3.5-5.5 7-5.500s6.2 1.8 7 5.5"/>',
            [
              ["Name", "Shown to your team", "in:Sophie Miller"],
              ["Profile picture", "PNG or JPG, up to 5 MB", "bt:Change"],
              ["Mail", "You sign in with this", "in:sophie@studionorth.com"],
              ["Show when I am online", "Only to people in your workspace", "sw:1"],
            ],
          ],
          Notifications: [
            '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.500h4"/>',
            [
              ["New booking", "Right away, on your phone", "sw:1"],
              ["Weekly summary", "Mondays at eight, by mail", "sw:1"],
              ["Quiet hours", "No sound in this time", "mn:22:00 to 07:00|21:00 to 08:00|Off"],
            ],
          ],
          Workspace: [
            '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
            [
              ["Name", "Also in your web address", "in:Studio North"],
              ["Language", "For everyone in the workspace", "mn:English|Nederlands|Deutsch"],
              ["Time zone", "For all bookings", "mn:Amsterdam|London|New York"],
            ],
          ],
          Security: [
            '<path d="M12 3.5 5 6v6c0 4.5 3 7.3 7 8.5 4-1.2 7-4 7-8.500V6z"/>',
            [
              ["Two steps to sign in", "With an app on your phone", "sw:0"],
              ["Signed in on", "MacBook in Amsterdam, iPhone", "bt:Sign out elsewhere"],
              ["Download my data", "Ready within a day, by mail", "bt:Request"],
            ],
          ],
          Plan: [
            '<rect x="3.5" y="6" width="17" height="12.5" rx="2.5"/><path d="M3.5 10.500h17M7 15h3"/>',
            [
              ["Studio", "$39 a month, renews January 14", "bt:Change plan"],
              ["Invoices", "12 invoices since 2025", "bt:View"],
            ],
          ],
        },
        w = query("#sl"),
        n = w.querySelector("nav"),
        c = w.querySelector("section");
      n.innerHTML = Object.keys(S)
        .map(function (k) {
          return (
            '<button class="cf-gbtn m-0 p-0 border-0 bg-transparent bg-none text-inherit [font:inherit] appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]" type="button" data-k="' +
            k +
            '"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
            S[k][0] +
            "</svg>" +
            k +
            "</button>"
          );
        })
        .join("");
      function go(k) {
        n.querySelectorAll("button").forEach(function (b) {
          b.dataset.k === k ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current");
        });
        c.innerHTML =
          "<h2>" +
          k +
          "</h2>" +
          S[k][1]
            .map(function (r) {
              var t = r[2].slice(0, 2),
                v = r[2].slice(3);
              return (
                '<div class="cf-sets-r flex items-center gap-4.5 min-h-15.5 max-[720px]:py-1.5 max-[720px]:px-0 max-[720px]:flex-wrap [&_b]:block [&_b]:font-medium [&_b]:text-(--ink-strong) [&_small]:text-[13px]/[18px] [&_small]:font-normal [&_small]:text-(--ink-muted) [&_small]:[font-feature-settings:normal] [&>div:first-child]:mr-auto"><div><b>' +
                r[0] +
                "</b><small>" +
                r[1] +
                "</small></div>" +
                (t === "in"
                  ? '<input class="cf-input w-full h-(--control-height) py-0 px-(--space-3) rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] [.cf-sets-r_&]:w-55 max-[720px]:[.cf-sets-r_&&]:w-full" value="' + v + '" aria-label="' + r[0] + '">'
                  : t === "sw"
                    ? '<button class="cf-toggle relative flex-none w-8.5 h-5 rounded-(--radius-pill) border-0 bg-(--surface-chip) cursor-pointer [transition:background-color_var(--dur-base)_var(--ease-out)] shadow-none after:size-4 after:rounded-full after:absolute after:top-0.5 after:left-0.5 after:bg-(--ink-faint) after:shadow-[0_1px_3px_rgba(10,10,11,.2)] after:[transition:transform_var(--dur-base)_var(--ease-spring),width_var(--dur-fast)_var(--ease-out),background-color_var(--dur-fast)] aria-checked:shadow-none aria-checked:bg-(--action) focus-visible:outline-none [&&]:focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] aria-checked:after:transform-[translateX(14px)] active:after:w-[21px] aria-checked:after:bg-(--on-accent) active:aria-checked:after:transform-[translateX(9px)]" type="button" role="switch" aria-checked="' +
                      (v === "1") +
                      '" aria-label="' +
                      r[0] +
                      '"></button>'
                    : t === "mn"
                      ? '<button class="cf-select inline-flex items-center justify-between gap-2 w-full h-(--control-height) py-0 pr-2.5 pl-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&_svg]:text-(--ink-muted) [&>span]:overflow-hidden [&>span]:text-ellipsis [&>span]:whitespace-nowrap focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] aria-expanded:bg-(--surface-raised) aria-expanded:shadow-[0_0_0_1px_var(--control-line)] [&_svg:last-child]:[transition:transform_var(--dur-base)_var(--ease-out)] [&[aria-expanded=true]_svg:last-child]:transform-[rotate(180deg)]" type="button" style="width:auto" data-do="menu:' +
                        v +
                        '" data-set>' +
                        v.split("|")[0] +
                        ' <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg></button>'
                      : '<button class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_var(--dur-fast)_ease,opacity_var(--dur-fast)_ease,transform_var(--dur-fast)_ease] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]" type="button" data-do="toast:' +
                        v +
                        '">' +
                        v +
                        "</button>") +
                "</div>"
              );
            })
            .join("");
      }
      n.onclick = function (e) {
        var b = e.target.closest("[data-k]");
        if (b)
          ContentFirst.smooth(function () {
            go(b.dataset.k);
          }, ".cf-sets-r");
      };
      c.addEventListener("click", function (e) {
        var t = e.target.closest(".cf-toggle");
        if (t) {
          t.setAttribute("aria-checked", t.getAttribute("aria-checked") !== "true");
          ContentFirst.toast("Saved");
        }
      });
      c.addEventListener("change", function () {
        ContentFirst.toast("Saved");
      });
      go("Profile");
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
