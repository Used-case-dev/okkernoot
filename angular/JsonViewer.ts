// @ts-nocheck
/* JsonViewer from Okkernoot, https://okkernoot.dev/lib/#/c/JsonViewer. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-json-viewer",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "JsonViewer" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 22px 28px; width: 100%; max-width: 640px; margin: 0 auto; box-sizing: border-box">
      <div
        class="text-[14px]/[20px] font-normal font-(family-name:--font-sans) tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        style="margin-bottom: 8px"
      >booking.created</div>
      <div
        class="cf-json relative py-3 px-4 overflow-auto rounded-(--radius-lg) bg-(--surface-sunk) text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink) [font-feature-settings:normal] [&_ul]:m-0 [&_ul]:list-none [&_ul]:pl-4 [&>ul]:pl-0"
        id="jv"
      >
        <button
          data-part="copy"
          class="cf-ib absolute right-2 top-2 inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
          type="button"
          data-tip="Copy"
          data-tip-align="end"
          aria-label="Copy"
        >
          <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="8" y="8" width="12" height="12" rx="2.5"></rect>
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
          </svg>
        </button>
        <div id="jvb"></div>
      </div>
    </div>
  `,
})
export class JsonViewer {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var J = {
        id: "evt_3Q8x2",
        type: "booking.created",
        created: "2026-12-21T09:12:44Z",
        livemode: true,
        data: {
          booking: {
            id: "bk_118",
            class: "Vinyasa flow",
            starts_at: "2026-12-22T07:30:00+01:00",
            spots_left: 3,
            paid: true,
            member: { name: "Fleur de Boer", email: "fleur@example.com", cards_left: 7 },
            tags: ["morning", "beginner"],
            note: null,
          },
        },
      };
      function esc(s) {
        return String(s).replace(/[&<>]/g, function (c) {
          return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c];
        });
      }
      function val(v) {
        if (v === null) return '<span class="z [.cf-json_&]:text-(--ink-faint)">null</span>';
        if (typeof v === "string") return '<span class="s [.cf-json_&]:text-(--tag-green-ink)">"' + esc(v) + '"</span>';
        if (typeof v === "number") return '<span class="n [.cf-json_&]:text-(--tag-orange-ink)">' + v + "</span>";
        if (typeof v === "boolean") return '<span class="b [.cf-json_&]:text-(--tag-blue-ink)">' + v + "</span>";
        return node(v);
      }
      function node(o) {
        var arr = Array.isArray(o),
          ks = Object.keys(o),
          op = arr ? "[" : "{",
          cl = arr ? "]" : "}";
        return (
          '<button data-part=expand-or-collapse class="tg [.cf-json_&]:p-0 [.cf-json_&]:border-0 [.cf-json_&]:[font:inherit] [.cf-json_&]:inline-block [.cf-json_&]:mr-1 [.cf-json_&]:text-(--ink-faint) [.cf-json_&]:cursor-pointer [.cf-json_&]:bg-transparent [.cf-json_&]:bg-none [.cf-json_&]:[transition:transform_var(--dur-fast)] [.cf-json_&[aria-expanded=false]]:transform-[rotate(-90deg)] [.cf-json_&:hover]:text-(--ink-strong)" type="button" aria-label="Expand or collapse" aria-expanded="true">▾</button>' +
          op +
          '<span class="dots [.cf-json_&]:hidden [.cf-json_&]:text-(--ink-faint)"> ' +
          ks.length +
          (arr ? " items " : " fields ") +
          "</span><ul>" +
          ks
            .map(function (k, i) {
              return (
                "<li>" +
                (arr ? "" : '<span class="k [.cf-json_&]:text-(--ink-strong)">"' + k + '"</span>: ') +
                val(o[k]) +
                (i < ks.length - 1 ? "," : "") +
                "</li>"
              );
            })
            .join("") +
          "</ul>" +
          cl
        );
      }
      var b = query("#jvb");
      b.innerHTML = "<ul><li>" + node(J) + "</li></ul>";
      function tog(t) {
        var c = t.getAttribute("aria-expanded") === "true";
        t.setAttribute("aria-expanded", !c);
        t.nextElementSibling.style.display = c ? "inline" : "none";
        t.nextElementSibling.nextElementSibling.style.display = c ? "none" : "";
      }
      b.addEventListener("click", function (e) {
        var t = e.target.closest(".tg");
        if (t) tog(t);
      });
      var tags = b.querySelectorAll(".tg");
      tog(tags[3]);
      tog(tags[4]);
      var c = query("#jv .cf-ib"),
        ic = c.innerHTML;
      c.onclick = function () {
        try {
          navigator.clipboard.writeText(JSON.stringify(J, null, 2));
        } catch (x) {}
        c.dataset.tip = "Copied";
        c.classList.add("is-tip");
        setTimeout(function () {
          c.dataset.tip = "Copy";
          c.classList.remove("is-tip");
        }, 1400);
      };
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
