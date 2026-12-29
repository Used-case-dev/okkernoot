// @ts-nocheck
/* Calendar from Okkernoot, https://okkernoot.dev/lib/#/c/Calendar. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-calendar",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Calendar" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid grid-cols-[minmax(0,1fr)_316px] gap-8 w-full max-w-290 my-0 mx-auto py-5 px-6 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[860px]:p-3 max-[860px]:gap-5 max-[860px]:grid-cols-[minmax(0,1fr)] [&_h2]:my-0 [&_h2]:text-[length:clamp(24px,3.2vw,32px)]/[1.15] [&_h2]:mr-auto [&_h2]:ml-1 [&_h2]:font-normal [&_h2]:tracking-[-.035em] [&_h2]:text-(--ink-strong) [&>div>header]:gap-1 [&>div>header]:flex [&>div>header]:items-center [&>div>header]:mb-3"
      id="cl"
    >
      <div>
        <header>
          <h2></h2>
          <button
            data-part="month-before"
            class="relative inline-flex items-center justify-center gap-2 size-11 p-0 rounded-full border-0 bg-transparent bg-none text-[16px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
            type="button"
            aria-label="Month before"
            data-m="-1"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m14 6-6 6 6 6"></path>
            </svg>
          </button>
          <button
            data-part="today"
            class="relative inline-flex items-center justify-center gap-1.5 h-9 py-0 px-4 rounded-full border-0 bg-transparent bg-none font-medium text-(--ink-strong) whitespace-nowrap text-[14px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:text-(--ink-muted) disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
            type="button"
            data-t
          >Today</button>
          <button
            data-part="next-month"
            class="relative inline-flex items-center justify-center gap-2 size-11 p-0 rounded-full border-0 bg-transparent bg-none text-[16px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
            type="button"
            aria-label="Next month"
            data-m="1"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m10 6 6 6-6 6"></path>
            </svg>
          </button>
        </header>
        <div
          class="cf-mcd-g grid grid-cols-7 gap-1 max-[860px]:gap-0.5 [&>span]:pt-0 [&>span]:pr-0 [&>span]:pb-1.5 [&>span]:pl-2 [&>span]:text-[14px] [&&>button]:p-1.5 [&&>button]:gap-0.5 [&>button]:overflow-hidden [&>button]:rounded-[16px] [&>button]:border-0 [&>button]:text-[14px]/[20px] [&&>button]:grid [&>button]:[align-content:start] [&>button]:h-23 [&>button]:bg-(--surface-sunk) [&&>button]:font-normal [&>button]:text-(--ink-strong) [&>button]:text-left [&>button]:cursor-pointer [&>button]:[transition:background-color_.2s,scale_.3s_var(--spring)] [&&&_small]:text-[12px]/[inherit] [&_small]:pl-1.5 [&&&_small]:[font-weight:inherit] [&_small]:[font-family:inherit] [&_small]:text-(--ink-muted) max-[860px]:[&&&>button]:py-1 max-[860px]:[&&&>button]:px-0 max-[860px]:[&>button]:rounded-[16px] max-[860px]:[&&>button]:h-13.5 max-[860px]:[&>button]:justify-items-center max-[860px]:[&&>button]:bg-transparent max-[860px]:[&>button]:bg-none max-[860px]:[&&>span]:px-0 max-[860px]:[&>span]:pt-0 max-[860px]:[&&>span]:pb-1 max-[860px]:[&>span]:text-center max-[860px]:[&&&_small]:hidden [&>button>strong]:rounded-[50%] [&>button>strong]:text-[14px]/[20px] [&>button>strong]:grid [&>button>strong]:items-center [&>button>strong]:justify-items-center [&>button>strong]:justify-self-start [&>button>strong]:min-w-6.5 [&>button>strong]:h-6.5 [&>button>strong]:font-medium [&>button>strong]:tabular-nums max-[860px]:[&&>button>strong]:justify-self-center max-[860px]:[&&>button>strong]:min-w-7.5 max-[860px]:[&&>button>strong]:h-7.5 max-[860px]:[&&>button>strong]:text-[16px] [&>button:active]:scale-97 [&&>button:hover]:bg-(--surface-chip) [&&&>button.is-out]:bg-transparent [&>button.is-out]:bg-none [&>button.is-out]:text-(--ink-faint) [&&&&>button.is-at]:bg-(--surface-raised) [&>button.is-at]:shadow-[0_0_0_1px_var(--ink-strong)]"
        ></div>
      </div>
      <div
        class="cf-mcd-l [&_h3]:mx-0 [&_h3]:text-[24px]/[32px] [&_h3]:mt-2 [&_h3]:mb-4 [&_h3]:font-normal [&_h3]:tracking-[-.025em] [&_h3]:text-(--ink-strong) [&&>div]:gap-2 [&&&>div]:grid [&>div>p]:py-8 [&>div>p]:px-4 [&>div>p]:m-0 [&>div>p]:rounded-[24px] [&>div>p]:bg-(--surface-sunk) [&>div>p]:text-center"
        aria-live="polite"
      >
        <h3></h3>
        <div></div>
      </div>
    </div>
  `,
})
export class Calendar {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#cl"),
        g = w.querySelector(".cf-mcd-g"),
        l = w.querySelector(".cf-mcd-l > div"),
        M = "January February March April May June July August September October November December".split(" "),
        D = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        now = new Date(2026, 11, 10),
        at = new Date(now),
        mo = new Date(2026, 11, 1),
        IC = {
          c: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 7.500V12l3 2"/></svg>',
          p: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
        },
        F = {
          e: "photos/head-emma",
          d: "photos/head-david",
          s: "photos/head-sanne",
          l: "photos/head-lina",
          j: "photos/head-joris",
          a: "photos/head-arjun",
          k: "people/faces/12",
        };
      var E = {
        "11-1": [["9:30", "Standup", "g", "eds"]],
        "11-3": [["14:00", "Demo for Harbor Bikes", "o", "jd", "Their workshop", "", "photos/bike-shop"]],
        "11-7": [
          ["10:00", "Look at the new menu", "b", "sl"],
          ["16:00", "New site goes live", "o", "ds", "", "zoom"],
        ],
        "11-10": [
          ["11:00", "Lunch with Joris", "p", "j", "Café Fifth", "", "photos/cafe-latte"],
          ["15:30", "Call with Emma", "g", "e", "", "zoom"],
          ["17:00", "Run along the river", "v", "", "From the bridge"],
        ],
        "11-12": [["19:00", "Dinner at Lina’s", "p", "lej", "Canal Street 8", "", "photos/table"]],
        "11-15": [["9:00", "Dentist", "v", "", "Reed Lane 12"]],
        "11-16": [["13:00", "Photos in the shop", "b", "sl", "Bakery Smith", "", "photos/bread"]],
        "11-18": [["12:00", "Offer has to be out", "o", "k"]],
        "11-22": [
          ["9:00", "Write", "v", "", "Quiet room"],
          ["14:00", "Mrs. Kaya chooses colors", "o", "ks", "Canal house", "", "photos/canal-house"],
        ],
        "11-24": [["17:00", "Everyone home", "p", "ljd"]],
        "11-29": [["10:00", "Winter walk", "p", "ae", "", "", "photos/venice-winter"]],
        "10-26": [["10:00", "Plan the winter", "g", "eds"]],
        "0-4": [["9:00", "Back to work", "g", "edsl"]],
        "0-14": [["11:00", "Open day", "o", "eds", "The whole studio", "", "photos/ceramics"]],
      };
      function ev(d) {
        return E[d.getMonth() + "-" + d.getDate()] || [];
      }
      function same(a, b) {
        return a.toDateString() === b.toDateString();
      }
      function list() {
        var L = ev(at);
        w.querySelector("h3").textContent = D[at.getDay()] + ", " + M[at.getMonth()] + " " + at.getDate();
        l.innerHTML =
          L.map(function (e, i) {
            return (
              '<div data-part=event class="relative gap-0.5 min-w-0 pr-2 rounded-[16px] border-0 bg-(--evb) text-[12px]/[16px] text-(--evi) font-normal text-left [--evb:#f1f1f0] [--evi:#62625f] [--evs:#171716] [&.cf-tl]:relative [&.cf-tl]:pl-8 [&.cf-tx]:-mx-2 [&.cf-tx]:gap-0.5 [&.cf-tx]:overflow-auto [&.cf-tx]:grid [&.cf-tx]:mt-2 [&.cf-tx]:mb-0 [&.cf-tx]:min-h-0 [&.cf-tx]:flex-1 [&.cf-tx]:[align-content:start] [&.cf-tx]:pb-3 [&.cf-tb]:[--bg:#dfe9ff] [&.cf-tb]:[--fg:#1c4796] [&.cf-tb]:[--sd:#2a64dc] [&.cf-tg]:[--bg:#d8f1e0] [&.cf-tg]:[--fg:#175c38] [&.cf-tg]:[--sd:#1a7d4c] [&.cf-to]:[--bg:#ffe5cc] [&.cf-to]:[--fg:#8a4211] [&.cf-to]:[--sd:#b94d0c] [&.cf-tp]:[--bg:#fcdfea] [&.cf-tp]:[--fg:#96285c] [&.cf-tp]:[--sd:#bf3574] [&.cf-tv]:[--bg:#e6e0fc] [&.cf-tv]:[--fg:#4c369c] [&.cf-tv]:[--sd:#6b52d6] [&.cf-ty]:[--bg:#ffefb8] [&.cf-ty]:[--fg:#6b5104] [&.cf-ty]:[--sd:#8a6500] [&.cf-tn]:[--bg:#ebebee] [&.cf-tn]:[--fg:#3a3a41] [&.cf-tn]:[--sd:#17171a] [&&&]:py-2 [&&&]:overflow-hidden [&&&]:flex [&&&]:flex-col [&&&]:pl-3 [&.cf-tl]:before:inset-y-2.5 [&.cf-tl]:before:absolute [&.cf-tl]:before:left-[7px] [&.cf-tl]:before:w-px [&.cf-tl]:before:[background:var(--line)] [&.cf-tx>button]:p-2 [&.cf-tx>button]:gap-3 [&.cf-tx>button]:rounded-[16px] [&.cf-tx>button]:text-[14px]/[20px] [&.cf-tx>button]:flex [&.cf-tx>button]:items-center [&.cf-tx>button]:text-left [&.cf-tx>button]:font-medium [&.cf-tx>button]:text-(--ink-strong) [&.cf-tx_small]:text-[12px]/[16px] [&.cf-tx_small]:block [&.cf-tx_small]:font-normal [&.cf-tx_small]:text-(--ink-muted) [&.cf-tx_i]:size-10 [&.cf-tx_i]:rounded-[12px] [&.cf-tx_i]:flex-none [&.cf-tx_i]:grid [&.cf-tx_i]:items-center [&.cf-tx_i]:justify-items-center [&.cf-tx_i]:bg-(--surface-sunk) [&_b]:overflow-hidden [&_b]:text-[14px]/[20px] [&_b]:flex-none [&_b]:font-medium [&_b]:tracking-normal [&_b]:text-(--evs) [&_b]:[display:-webkit-box] [&_b]:[-webkit-box-orient:vertical] [&_b]:[-webkit-line-clamp:2] [&_span]:gap-1 [&_span]:flex [&_span]:items-center [&_span]:min-w-0 [&_span]:tabular-nums [&_span]:opacity-94 [&_span]:whitespace-nowrap [&_footer]:gap-1.5 [&_footer]:flex [&_footer]:items-center [&_footer]:justify-between [&_footer]:mt-auto [&_footer]:pt-1 [&_b]:before:size-[7px] [&_b]:before:rounded-full [&_b]:before:inline-block [&_b]:before:mr-1.5 [&_b]:before:bg-(--sd) [&_b]:before:[vertical-align:1px] [&_span_svg]:flex-none [&_span_em]:overflow-hidden [&_span_em]:not-italic [&_span_em]:text-ellipsis [[data-theme=dark]_&.cf-tb]:[--bg:#1b2b49] [[data-theme=dark]_&.cf-tb]:[--fg:#b9d0ff] [[data-theme=dark]_&.cf-tb]:[--sd:#2f68de] [[data-theme=dark]_&.cf-tg]:[--bg:#17352a] [[data-theme=dark]_&.cf-tg]:[--fg:#a9e3c3] [[data-theme=dark]_&.cf-tg]:[--sd:#1d8050] [[data-theme=dark]_&.cf-to]:[--bg:#41291a] [[data-theme=dark]_&.cf-to]:[--fg:#ffcda3] [[data-theme=dark]_&.cf-to]:[--sd:#b95813] [[data-theme=dark]_&.cf-tp]:[--bg:#431f31] [[data-theme=dark]_&.cf-tp]:[--fg:#ffbdd8] [[data-theme=dark]_&.cf-tp]:[--sd:#be3b78] [[data-theme=dark]_&.cf-tv]:[--bg:#2c2550] [[data-theme=dark]_&.cf-tv]:[--fg:#cfc4ff] [[data-theme=dark]_&.cf-tv]:[--sd:#725ade] [[data-theme=dark]_&.cf-ty]:[--bg:#3a3114] [[data-theme=dark]_&.cf-ty]:[--fg:#ffe08a] [[data-theme=dark]_&.cf-ty]:[--sd:#8c6804] [[data-theme=dark]_&.cf-tn]:[--bg:#2b2b30] [[data-theme=dark]_&.cf-tn]:[--fg:#dcdce2] [[data-theme=dark]_&.cf-tn]:[--sd:#55555d] active:opacity-72 [[data-theme=dark]_&]:[--evb:#2a2a2c] [[data-theme=dark]_&]:[--evi:#b1b0b4] [[data-theme=dark]_&]:[--evs:#f4f4f3] [&&.is-row]:py-0 [&&.is-row]:px-2 [&&.is-row]:gap-1.5 [&.is-row]:rounded-[8px] [&&.is-row]:flex-row [&.is-row]:items-center [&&.is-now]:[--evb:#171716] [&&.is-now]:[--evi:#c9c8c4] [&&.is-now]:[--evs:#fff] [&.is-past]:bg-[color-mix(in_srgb,var(--evb)_55%,var(--surface-raised))] [&.is-maybe]:bg-[repeating-linear-gradient(125deg,var(--line)_0_1px,var(--surface-raised)_1px_7px)] [&&.is-maybe]:bg-transparent [.cf-mcd-g_&&]:py-0 [.cf-mcd-g_&&]:px-1.5 [.cf-mcd-g_&]:rounded-[8px] [.cf-mcd-g_&]:h-5.5 [.cf-mcd-l_&&]:p-3 [.cf-mcd-l_&]:rounded-[24px] [.cf-mcd-l_&]:text-[14px]/[20px] [.cf-mcd-l_&]:min-h-23 [.cf-mcd-l_&]:animate-[cfEvp_.34s_var(--ease-out)_backwards] [.cf-mcd-l_&]:[animation-delay:calc(var(--i)_*_45ms)] max-[860px]:[.cf-mcd-g_&&&]:hidden [&.cf-tx>button:active]:opacity-72 [&.cf-tx>button:hover]:bg-(--surface-sunk) [&.is-row_b]:flex-1 [&.is-row_b]:block [&.is-row_b]:whitespace-nowrap [&.is-row_b]:text-ellipsis [&.is-now_span]:opacity-100 [&.is-past_b]:text-(--evi) [&.is-past_img]:opacity-62 [.cf-mcd-g_&_b]:text-[12px]/[16px] [.cf-mcd-g_&_b]:tracking-normal [.cf-mcd-l_&_b]:text-[16px]/[20px] [.cf-mcd-l_&_b]:tracking-[-.01em] [&.cf-tx>button>span:last-child]:ml-auto [&.cf-tx>button>span:last-child]:font-normal [&.cf-tx>button>span:last-child]:tabular-nums [.cf-mcd-g_&:not(.is-now)]:[--evb:var(--surface-raised)] [[data-theme=dark]_&.is-now]:[--evb:#f1f0ec] [[data-theme=dark]_&.is-now]:[--evi:#55544f] [[data-theme=dark]_&.is-now]:[--evs:#171716] motion-reduce:[.cf-mcd-l_&]:animate-none! cf-ecd cf-t' +
              e[2] +
              '" style="--i:' +
              i +
              '">' +
              (e[6] ? '<img class="cf-mcd-v block h-29.5 w-[calc(100%_+_24px)] -mx-3 -mt-3 mb-2 object-cover" src="https://okkernoot.dev/lib/media/' + e[6] + '.jpg" alt="">' : "") +
              "<b>" +
              e[1] +
              "</b><span>" +
              IC.c +
              "<em>" +
              e[0] +
              "</em></span>" +
              (e[4] ? "<span>" + IC.p + "<em>" + e[4] + "</em></span>" : "") +
              (e[3] || e[5]
                ? '<footer><span class="cf-ecd-w flex gap-0! opacity-100! [&_img]:size-[23px] [&_img]:rounded-full [&_img]:object-cover [&_img]:shadow-[0_0_0_2px_var(--evb)] [&_img+img]:-ml-1.5 [.cf-mcd-l_&_img]:size-7 [.cf-ecd.is-now_&_img]:shadow-[0_0_0_1px_var(--evb)]">' +
                  e[3]
                    .split("")
                    .map(function (k) {
                      return F[k] ? '<img src="https://okkernoot.dev/lib/media/' + F[k] + '.jpg" alt="">' : "";
                    })
                    .join("") +
                  "</span>" +
                  (e[5] ? '<img class="cf-ecd-l size-[21px] rounded-[8px] object-contain [.cf-mcd-l_&]:size-6.5 [.cf-mcd-l_&]:rounded-[8px]" src="https://okkernoot.dev/lib/media/brands-color/' + e[5] + '.svg" alt="Zoom call">' : "") +
                  "</footer>"
                : "") +
              "</div>"
            );
          }).join("") || "<p>Nothing planned. A free day.</p>";
      }
      function draw() {
        w.querySelector("h2").textContent = M[mo.getMonth()] + " " + mo.getFullYear();
        var h = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
            .map(function (x) {
              return "<span>" + x + "</span>";
            })
            .join(""),
          o = (mo.getDay() + 6) % 7,
          n = Math.ceil((o + new Date(mo.getFullYear(), mo.getMonth() + 1, 0).getDate()) / 7) * 7;
        for (var i = 0; i < n; i++) {
          var d = new Date(mo.getFullYear(), mo.getMonth(), 1 - o + i),
            L = ev(d);
          h +=
            '<button data-part=day type="button" data-d="' +
            d.getTime() +
            '" class="[&.cf-ecd.is-now]:[--evb:#171716] [&.cf-ecd.is-now]:[--evi:#c9c8c4] [&.cf-ecd.is-now]:[--evs:#fff] [&.cf-ecd.is-now_span]:opacity-100 [.cf-mcd-g>&.is-now:is(button)>strong]:bg-(--action) [.cf-mcd-g>&.is-now:is(button)>strong]:text-(--on-action) [[data-theme=dark]_&.cf-ecd.is-now]:[--evb:#f1f0ec] [[data-theme=dark]_&.cf-ecd.is-now]:[--evi:#55544f] [[data-theme=dark]_&.cf-ecd.is-now]:[--evs:#171716] ' +
            (d.getMonth() !== mo.getMonth() ? "is-out " : "") +
            (same(d, now) ? "is-now " : "") +
            (same(d, at) ? "is-at" : "") +
            '" aria-label="' +
            M[d.getMonth()] +
            " " +
            d.getDate() +
            ", " +
            L.length +
            ' planned"><strong>' +
            d.getDate() +
            '</strong><span class="dots min-[861px]:[.cf-mcd-g_&]:hidden max-[860px]:[.cf-mcd-g>button_&]:gap-0.5 max-[860px]:[.cf-mcd-g>button_&]:flex max-[860px]:[.cf-mcd-g>button_&_i]:size-[5px] max-[860px]:[.cf-mcd-g>button_&_i]:rounded-full max-[860px]:[.cf-mcd-g>button_&_i]:bg-(--sd)">' +
            L.map(function (e) {
              return '<i class="[&.cf-tl]:relative [&.cf-tl]:pl-8 [&.cf-tx]:-mx-2 [&.cf-tx]:gap-0.5 [&.cf-tx]:overflow-auto [&.cf-tx]:grid [&.cf-tx]:mt-2 [&.cf-tx]:mb-0 [&.cf-tx]:min-h-0 [&.cf-tx]:flex-1 [&.cf-tx]:[align-content:start] [&.cf-tx]:pb-3 [&.cf-tb]:[--bg:#dfe9ff] [&.cf-tb]:[--fg:#1c4796] [&.cf-tb]:[--sd:#2a64dc] [&.cf-tg]:[--bg:#d8f1e0] [&.cf-tg]:[--fg:#175c38] [&.cf-tg]:[--sd:#1a7d4c] [&.cf-to]:[--bg:#ffe5cc] [&.cf-to]:[--fg:#8a4211] [&.cf-to]:[--sd:#b94d0c] [&.cf-tp]:[--bg:#fcdfea] [&.cf-tp]:[--fg:#96285c] [&.cf-tp]:[--sd:#bf3574] [&.cf-tv]:[--bg:#e6e0fc] [&.cf-tv]:[--fg:#4c369c] [&.cf-tv]:[--sd:#6b52d6] [&.cf-ty]:[--bg:#ffefb8] [&.cf-ty]:[--fg:#6b5104] [&.cf-ty]:[--sd:#8a6500] [&.cf-tn]:[--bg:#ebebee] [&.cf-tn]:[--fg:#3a3a41] [&.cf-tn]:[--sd:#17171a] [&.cf-tl]:before:inset-y-2.5 [&.cf-tl]:before:absolute [&.cf-tl]:before:left-[7px] [&.cf-tl]:before:w-px [&.cf-tl]:before:[background:var(--line)] [&.cf-tx>button]:p-2 [&.cf-tx>button]:gap-3 [&.cf-tx>button]:rounded-[16px] [&.cf-tx>button]:text-[14px]/[20px] [&.cf-tx>button]:flex [&.cf-tx>button]:items-center [&.cf-tx>button]:text-left [&.cf-tx>button]:font-medium [&.cf-tx>button]:text-(--ink-strong) [&.cf-tx_small]:text-[12px]/[16px] [&.cf-tx_small]:block [&.cf-tx_small]:font-normal [&.cf-tx_small]:text-(--ink-muted) [&.cf-tx_i]:size-10 [&.cf-tx_i]:rounded-[12px] [&.cf-tx_i]:flex-none [&.cf-tx_i]:grid [&.cf-tx_i]:items-center [&.cf-tx_i]:justify-items-center [&.cf-tx_i]:bg-(--surface-sunk) [[data-theme=dark]_&.cf-tb]:[--bg:#1b2b49] [[data-theme=dark]_&.cf-tb]:[--fg:#b9d0ff] [[data-theme=dark]_&.cf-tb]:[--sd:#2f68de] [[data-theme=dark]_&.cf-tg]:[--bg:#17352a] [[data-theme=dark]_&.cf-tg]:[--fg:#a9e3c3] [[data-theme=dark]_&.cf-tg]:[--sd:#1d8050] [[data-theme=dark]_&.cf-to]:[--bg:#41291a] [[data-theme=dark]_&.cf-to]:[--fg:#ffcda3] [[data-theme=dark]_&.cf-to]:[--sd:#b95813] [[data-theme=dark]_&.cf-tp]:[--bg:#431f31] [[data-theme=dark]_&.cf-tp]:[--fg:#ffbdd8] [[data-theme=dark]_&.cf-tp]:[--sd:#be3b78] [[data-theme=dark]_&.cf-tv]:[--bg:#2c2550] [[data-theme=dark]_&.cf-tv]:[--fg:#cfc4ff] [[data-theme=dark]_&.cf-tv]:[--sd:#725ade] [[data-theme=dark]_&.cf-ty]:[--bg:#3a3114] [[data-theme=dark]_&.cf-ty]:[--fg:#ffe08a] [[data-theme=dark]_&.cf-ty]:[--sd:#8c6804] [[data-theme=dark]_&.cf-tn]:[--bg:#2b2b30] [[data-theme=dark]_&.cf-tn]:[--fg:#dcdce2] [[data-theme=dark]_&.cf-tn]:[--sd:#55555d] [&.cf-tx>button:active]:opacity-72 [&.cf-tx>button:hover]:bg-(--surface-sunk) [&.cf-tx>button>span:last-child]:ml-auto [&.cf-tx>button>span:last-child]:font-normal [&.cf-tx>button>span:last-child]:tabular-nums cf-t' + e[2] + '"></i>';
            }).join("") +
            "</span>" +
            L.slice(0, L.length > 2 ? 1 : 2)
              .map(function (e) {
                return '<div data-part=event class="relative items-center min-w-0 rounded-[8px] border-0 bg-(--evb) text-[12px]/[16px] text-(--evi) font-normal text-left [--evb:#f1f1f0] [--evi:#62625f] [--evs:#171716] [&.cf-tl]:relative [&.cf-tl]:pl-8 [&.cf-tx]:-mx-2 [&.cf-tx]:gap-0.5 [&.cf-tx]:overflow-auto [&.cf-tx]:grid [&.cf-tx]:mt-2 [&.cf-tx]:mb-0 [&.cf-tx]:min-h-0 [&.cf-tx]:flex-1 [&.cf-tx]:[align-content:start] [&.cf-tx]:pb-3 [&.cf-tb]:[--bg:#dfe9ff] [&.cf-tb]:[--fg:#1c4796] [&.cf-tb]:[--sd:#2a64dc] [&.cf-tg]:[--bg:#d8f1e0] [&.cf-tg]:[--fg:#175c38] [&.cf-tg]:[--sd:#1a7d4c] [&.cf-to]:[--bg:#ffe5cc] [&.cf-to]:[--fg:#8a4211] [&.cf-to]:[--sd:#b94d0c] [&.cf-tp]:[--bg:#fcdfea] [&.cf-tp]:[--fg:#96285c] [&.cf-tp]:[--sd:#bf3574] [&.cf-tv]:[--bg:#e6e0fc] [&.cf-tv]:[--fg:#4c369c] [&.cf-tv]:[--sd:#6b52d6] [&.cf-ty]:[--bg:#ffefb8] [&.cf-ty]:[--fg:#6b5104] [&.cf-ty]:[--sd:#8a6500] [&.cf-tn]:[--bg:#ebebee] [&.cf-tn]:[--fg:#3a3a41] [&.cf-tn]:[--sd:#17171a] [&&&]:overflow-hidden [&&&]:flex [&.cf-tl]:before:inset-y-2.5 [&.cf-tl]:before:absolute [&.cf-tl]:before:left-[7px] [&.cf-tl]:before:w-px [&.cf-tl]:before:[background:var(--line)] [&.cf-tx>button]:p-2 [&.cf-tx>button]:gap-3 [&.cf-tx>button]:rounded-[16px] [&.cf-tx>button]:text-[14px]/[20px] [&.cf-tx>button]:flex [&.cf-tx>button]:items-center [&.cf-tx>button]:text-left [&.cf-tx>button]:font-medium [&.cf-tx>button]:text-(--ink-strong) [&.cf-tx_small]:text-[12px]/[16px] [&.cf-tx_small]:block [&.cf-tx_small]:font-normal [&.cf-tx_small]:text-(--ink-muted) [&.cf-tx_i]:size-10 [&.cf-tx_i]:rounded-[12px] [&.cf-tx_i]:flex-none [&.cf-tx_i]:grid [&.cf-tx_i]:items-center [&.cf-tx_i]:justify-items-center [&.cf-tx_i]:bg-(--surface-sunk) [&_b]:overflow-hidden [&_b]:text-[14px]/[20px] [&_b]:font-medium [&_b]:tracking-normal [&_b]:text-(--evs) [&_b]:[-webkit-box-orient:vertical] [&_b]:[-webkit-line-clamp:2] [&_span]:gap-1 [&_span]:flex [&_span]:items-center [&_span]:min-w-0 [&_span]:tabular-nums [&_span]:opacity-94 [&_span]:whitespace-nowrap [&_footer]:gap-1.5 [&_footer]:flex [&_footer]:items-center [&_footer]:justify-between [&_footer]:mt-auto [&_footer]:pt-1 [&_b]:before:size-[7px] [&_b]:before:rounded-full [&_b]:before:inline-block [&_b]:before:mr-1.5 [&_b]:before:bg-(--sd) [&_b]:before:[vertical-align:1px] [&_span_svg]:flex-none [&_span_em]:overflow-hidden [&_span_em]:not-italic [&_span_em]:text-ellipsis [[data-theme=dark]_&.cf-tb]:[--bg:#1b2b49] [[data-theme=dark]_&.cf-tb]:[--fg:#b9d0ff] [[data-theme=dark]_&.cf-tb]:[--sd:#2f68de] [[data-theme=dark]_&.cf-tg]:[--bg:#17352a] [[data-theme=dark]_&.cf-tg]:[--fg:#a9e3c3] [[data-theme=dark]_&.cf-tg]:[--sd:#1d8050] [[data-theme=dark]_&.cf-to]:[--bg:#41291a] [[data-theme=dark]_&.cf-to]:[--fg:#ffcda3] [[data-theme=dark]_&.cf-to]:[--sd:#b95813] [[data-theme=dark]_&.cf-tp]:[--bg:#431f31] [[data-theme=dark]_&.cf-tp]:[--fg:#ffbdd8] [[data-theme=dark]_&.cf-tp]:[--sd:#be3b78] [[data-theme=dark]_&.cf-tv]:[--bg:#2c2550] [[data-theme=dark]_&.cf-tv]:[--fg:#cfc4ff] [[data-theme=dark]_&.cf-tv]:[--sd:#725ade] [[data-theme=dark]_&.cf-ty]:[--bg:#3a3114] [[data-theme=dark]_&.cf-ty]:[--fg:#ffe08a] [[data-theme=dark]_&.cf-ty]:[--sd:#8c6804] [[data-theme=dark]_&.cf-tn]:[--bg:#2b2b30] [[data-theme=dark]_&.cf-tn]:[--fg:#dcdce2] [[data-theme=dark]_&.cf-tn]:[--sd:#55555d] active:opacity-72 [[data-theme=dark]_&]:[--evb:#2a2a2c] [[data-theme=dark]_&]:[--evi:#b1b0b4] [[data-theme=dark]_&]:[--evs:#f4f4f3] [&&&]:py-0 [&&&]:px-2 [&&&]:gap-1.5 [&&&]:flex-row [&&.is-now]:[--evb:#171716] [&&.is-now]:[--evi:#c9c8c4] [&&.is-now]:[--evs:#fff] [&.is-past]:bg-[color-mix(in_srgb,var(--evb)_55%,var(--surface-raised))] [&.is-maybe]:bg-[repeating-linear-gradient(125deg,var(--line)_0_1px,var(--surface-raised)_1px_7px)] [&&.is-maybe]:bg-transparent [.cf-mcd-g_&]:py-0 [.cf-mcd-g_&&]:px-1.5 [.cf-mcd-g_&]:rounded-[8px] [.cf-mcd-g_&]:h-5.5 [.cf-mcd-l_&&]:p-3 [.cf-mcd-l_&]:rounded-[24px] [.cf-mcd-l_&]:text-[14px]/[20px] [.cf-mcd-l_&]:min-h-23 [.cf-mcd-l_&]:animate-[cfEvp_.34s_var(--ease-out)_backwards] [.cf-mcd-l_&]:[animation-delay:calc(var(--i)_*_45ms)] max-[860px]:[.cf-mcd-g_&&&]:hidden [&.cf-tx>button:active]:opacity-72 [&.cf-tx>button:hover]:bg-(--surface-sunk) [&&_b]:flex-1 [&&_b]:block [&_b]:whitespace-nowrap [&_b]:text-ellipsis [&.is-now_span]:opacity-100 [&.is-past_b]:text-(--evi) [&.is-past_img]:opacity-62 [.cf-mcd-g_&_b]:text-[12px]/[16px] [.cf-mcd-g_&_b]:tracking-normal [.cf-mcd-l_&_b]:text-[16px]/[20px] [.cf-mcd-l_&_b]:tracking-[-.01em] [&.cf-tx>button>span:last-child]:ml-auto [&.cf-tx>button>span:last-child]:font-normal [&.cf-tx>button>span:last-child]:tabular-nums [.cf-mcd-g_&:not(.is-now)]:[--evb:var(--surface-raised)] [[data-theme=dark]_&.is-now]:[--evb:#f1f0ec] [[data-theme=dark]_&.is-now]:[--evi:#55544f] [[data-theme=dark]_&.is-now]:[--evs:#171716] motion-reduce:[.cf-mcd-l_&]:animate-none! cf-ecd is-row cf-t' + e[2] + '"><b>' + e[1] + "</b></div>";
              })
              .join("") +
            (L.length > 2 ? "<small>" + (L.length - 1) + " more</small>" : "") +
            "</button>";
        }
        g.innerHTML = h;
        list();
      }
      g.onclick = function (e) {
        var b = e.target.closest("[data-d]");
        if (!b) return;
        at = new Date(+b.dataset.d);
        if (at.getMonth() !== mo.getMonth()) mo = new Date(at.getFullYear(), at.getMonth(), 1);
        draw();
      };
      g.addEventListener("keydown", function (e) {
        var k = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
        if (!k) return;
        e.preventDefault();
        at = new Date(at.getFullYear(), at.getMonth(), at.getDate() + k);
        if (at.getMonth() !== mo.getMonth()) mo = new Date(at.getFullYear(), at.getMonth(), 1);
        draw();
        var b = g.querySelector(".is-at");
        if (b) b.focus();
      });
      w.querySelector("header").onclick = function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.m) {
          mo = new Date(mo.getFullYear(), mo.getMonth() + +b.dataset.m, 1);
          draw();
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
            g.animate(
              [
                { opacity: 0, translate: b.dataset.m * 24 + "px 0" },
                { opacity: 1, translate: "0 0" },
              ],
              { duration: 340, easing: "cubic-bezier(.22,1,.36,1)" },
            );
        } else {
          at = new Date(now);
          mo = new Date(2026, 11, 1);
          draw();
        }
      };
      draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
