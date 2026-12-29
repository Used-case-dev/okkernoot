// @ts-nocheck
/* MiniAgenda from Okkernoot, https://okkernoot.dev/lib/#/c/MiniAgenda. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-mini-agenda",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "MiniAgenda" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="w-[min(372px,100%)] my-0 mx-auto px-3 pt-5 pb-3 rounded-[32px] bg-(--surface-raised) text-[14px]/[20px] font-normal text-(--ink-muted) shadow-(--shadow-card) [font-feature-settings:normal] [&>header_b]:text-[24px]/[28px] [&>header_b]:font-normal [&>header_b]:tracking-[-.025em] [&>header_b]:text-(--ink-strong)"
      id="ma"
    >
      <header class="flex items-center justify-between py-0 pr-0.5 pl-2">
        <b></b>
        <button
          data-part="plan-something"
          class="relative inline-flex items-center justify-center gap-2 size-11 p-0 rounded-full border-0 bg-transparent bg-none text-[16px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
          type="button"
          aria-label="Plan something"
          data-do="toast:A new appointment"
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
            <path d="M12 5v14M5 12h14"></path>
          </svg>
        </button>
      </header>
      <div
        class="cf-mag-d relative grid grid-cols-7 my-3 mx-0 before:inset-y-0 before:rounded-[16px] before:absolute before:right-auto before:left-[calc(var(--d)_*_100%_/_7_+_1px)] before:w-[calc(100%_/_7_-_2px)] before:bg-(--surface-chip) before:transition-[left] before:duration-420 before:ease-(--spring) [&&&_button]:py-2 [&&&_button]:px-0 [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:relative [&&&_button]:grid [&_button]:justify-items-center [&_button]:bg-transparent [&_button]:bg-none [&&&_button]:font-normal [&&&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&&_button_b]:text-[16px]/[24px] [&&_button_b]:font-medium [&_button_b]:text-(--ink-strong) [&_button_b]:tabular-nums [&_button_span]:gap-0.5 [&_button_span]:flex [&_button_span]:h-[5px] [&_button_span]:mt-0.5 [&&_button_i]:size-[5px] [&&_button_i]:rounded-full [&&_button_i]:bg-(--sd) [&_button:active]:scale-97"
        role="group"
        aria-label="Day"
        style="--d: 1"
      ></div>
      <div
        class="cf-mag-l grid gap-1.5 h-56.5 overflow-y-auto [align-content:start] [scrollbar-width:none] [&_p]:p-3 [&_p]:m-0"
        aria-live="polite"
      ></div>
    </div>
  `,
})
export class MiniAgenda {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#ma"),
        d = w.querySelector(".cf-mag-d"),
        l = w.querySelector(".cf-mag-l"),
        D = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        E = [
          [
            ["Project review", "10:00 to 11:00", "b", ["sanne", "david"]],
            ["Lunch with Joris", "12:00 to 12:45", "p", ["joris"]],
          ],
          [
            ["Call the bakery", "Until 10:45", "o", ["lina"], 1],
            ["Focus time", "13:00 to 15:00", "v", []],
            ["Look at the menu", "15:30 to 16:00", "b", ["sanne", "lina"]],
          ],
          [["Send invoices", "11:00 to 12:00", "o", []]],
          [],
          [["Christmas at home", "All day", "p", ["emma", "david"]]],
          [],
          [["Walk with Emma", "10:30 to 12:00", "g", ["emma"]]],
        ];
      d.innerHTML = D.map(function (n, i) {
        return (
          '<button data-part=day type="button" data-d="' +
          i +
          '" aria-label="' +
          n +
          " " +
          (21 + i) +
          '">' +
          n[0] +
          "<b>" +
          (21 + i) +
          "</b><span>" +
          E[i]
            .map(function (e) {
              return '<i class="[&.cf-tl]:relative [&.cf-tl]:pl-8 [&.cf-tx]:-mx-2 [&.cf-tx]:gap-0.5 [&.cf-tx]:overflow-auto [&.cf-tx]:grid [&.cf-tx]:mt-2 [&.cf-tx]:mb-0 [&.cf-tx]:min-h-0 [&.cf-tx]:flex-1 [&.cf-tx]:[align-content:start] [&.cf-tx]:pb-3 [&.cf-tb]:[--bg:#dfe9ff] [&.cf-tb]:[--fg:#1c4796] [&.cf-tb]:[--sd:#2a64dc] [&.cf-tg]:[--bg:#d8f1e0] [&.cf-tg]:[--fg:#175c38] [&.cf-tg]:[--sd:#1a7d4c] [&.cf-to]:[--bg:#ffe5cc] [&.cf-to]:[--fg:#8a4211] [&.cf-to]:[--sd:#b94d0c] [&.cf-tp]:[--bg:#fcdfea] [&.cf-tp]:[--fg:#96285c] [&.cf-tp]:[--sd:#bf3574] [&.cf-tv]:[--bg:#e6e0fc] [&.cf-tv]:[--fg:#4c369c] [&.cf-tv]:[--sd:#6b52d6] [&.cf-ty]:[--bg:#ffefb8] [&.cf-ty]:[--fg:#6b5104] [&.cf-ty]:[--sd:#8a6500] [&.cf-tn]:[--bg:#ebebee] [&.cf-tn]:[--fg:#3a3a41] [&.cf-tn]:[--sd:#17171a] [&.cf-tl]:before:inset-y-2.5 [&.cf-tl]:before:absolute [&.cf-tl]:before:left-[7px] [&.cf-tl]:before:w-px [&.cf-tl]:before:[background:var(--line)] [&.cf-tx>button]:p-2 [&.cf-tx>button]:gap-3 [&.cf-tx>button]:rounded-[16px] [&.cf-tx>button]:text-[14px]/[20px] [&.cf-tx>button]:flex [&.cf-tx>button]:items-center [&.cf-tx>button]:text-left [&.cf-tx>button]:font-medium [&.cf-tx>button]:text-(--ink-strong) [&.cf-tx_i]:size-10 [&.cf-tx_i]:rounded-[12px] [&.cf-tx_i]:flex-none [&.cf-tx_i]:grid [&.cf-tx_i]:items-center [&.cf-tx_i]:justify-items-center [&.cf-tx_i]:bg-(--surface-sunk) [[data-theme=dark]_&.cf-tb]:[--bg:#1b2b49] [[data-theme=dark]_&.cf-tb]:[--fg:#b9d0ff] [[data-theme=dark]_&.cf-tb]:[--sd:#2f68de] [[data-theme=dark]_&.cf-tg]:[--bg:#17352a] [[data-theme=dark]_&.cf-tg]:[--fg:#a9e3c3] [[data-theme=dark]_&.cf-tg]:[--sd:#1d8050] [[data-theme=dark]_&.cf-to]:[--bg:#41291a] [[data-theme=dark]_&.cf-to]:[--fg:#ffcda3] [[data-theme=dark]_&.cf-to]:[--sd:#b95813] [[data-theme=dark]_&.cf-tp]:[--bg:#431f31] [[data-theme=dark]_&.cf-tp]:[--fg:#ffbdd8] [[data-theme=dark]_&.cf-tp]:[--sd:#be3b78] [[data-theme=dark]_&.cf-tv]:[--bg:#2c2550] [[data-theme=dark]_&.cf-tv]:[--fg:#cfc4ff] [[data-theme=dark]_&.cf-tv]:[--sd:#725ade] [[data-theme=dark]_&.cf-ty]:[--bg:#3a3114] [[data-theme=dark]_&.cf-ty]:[--fg:#ffe08a] [[data-theme=dark]_&.cf-ty]:[--sd:#8c6804] [[data-theme=dark]_&.cf-tn]:[--bg:#2b2b30] [[data-theme=dark]_&.cf-tn]:[--fg:#dcdce2] [[data-theme=dark]_&.cf-tn]:[--sd:#55555d] [&.cf-tx>button:active]:opacity-72 [&.cf-tx>button:hover]:bg-(--surface-sunk) [&.cf-tx>button>span:last-child]:ml-auto [&.cf-tx>button>span:last-child]:font-normal [&.cf-tx>button>span:last-child]:tabular-nums cf-t' + e[2] + '"></i>';
            })
            .join("") +
          "</span></button>"
        );
      }).join("");
      function go(k) {
        d.style.setProperty("--d", k);
        [].forEach.call(d.children, function (b, i) {
          b.setAttribute("aria-pressed", i === k);
        });
        w.querySelector("header b").textContent = k === 1 ? "Today" : D[k];
        l.innerHTML =
          E[k]
            .map(function (e, i) {
              return (
                '<div data-part=event class="relative gap-0.5 min-w-0 pr-2 rounded-[16px] border-0 bg-(--evb) text-[12px]/[16px] text-(--evi) font-normal text-left [--evb:#f1f1f0] [--evi:#62625f] [--evs:#171716] [&.cf-tl]:relative [&.cf-tl]:pl-8 [&.cf-tx]:-mx-2 [&.cf-tx]:gap-0.5 [&.cf-tx]:overflow-auto [&.cf-tx]:grid [&.cf-tx]:mt-2 [&.cf-tx]:mb-0 [&.cf-tx]:min-h-0 [&.cf-tx]:flex-1 [&.cf-tx]:[align-content:start] [&.cf-tx]:pb-3 [&.cf-tb]:[--bg:#dfe9ff] [&.cf-tb]:[--fg:#1c4796] [&.cf-tb]:[--sd:#2a64dc] [&.cf-tg]:[--bg:#d8f1e0] [&.cf-tg]:[--fg:#175c38] [&.cf-tg]:[--sd:#1a7d4c] [&.cf-to]:[--bg:#ffe5cc] [&.cf-to]:[--fg:#8a4211] [&.cf-to]:[--sd:#b94d0c] [&.cf-tp]:[--bg:#fcdfea] [&.cf-tp]:[--fg:#96285c] [&.cf-tp]:[--sd:#bf3574] [&.cf-tv]:[--bg:#e6e0fc] [&.cf-tv]:[--fg:#4c369c] [&.cf-tv]:[--sd:#6b52d6] [&.cf-ty]:[--bg:#ffefb8] [&.cf-ty]:[--fg:#6b5104] [&.cf-ty]:[--sd:#8a6500] [&.cf-tn]:[--bg:#ebebee] [&.cf-tn]:[--fg:#3a3a41] [&.cf-tn]:[--sd:#17171a] [&&&]:py-2 [&&&]:overflow-hidden [&&&]:flex [&&&]:flex-col [&&&]:pl-3 [&.cf-tl]:before:inset-y-2.5 [&.cf-tl]:before:absolute [&.cf-tl]:before:left-[7px] [&.cf-tl]:before:w-px [&.cf-tl]:before:[background:var(--line)] [&.cf-tx>button]:p-2 [&.cf-tx>button]:gap-3 [&.cf-tx>button]:rounded-[16px] [&.cf-tx>button]:text-[14px]/[20px] [&.cf-tx>button]:flex [&.cf-tx>button]:items-center [&.cf-tx>button]:text-left [&.cf-tx>button]:font-medium [&.cf-tx>button]:text-(--ink-strong) [&.cf-tx_i]:size-10 [&.cf-tx_i]:rounded-[12px] [&.cf-tx_i]:flex-none [&.cf-tx_i]:grid [&.cf-tx_i]:items-center [&.cf-tx_i]:justify-items-center [&.cf-tx_i]:bg-(--surface-sunk) [&_b]:overflow-hidden [&_b]:text-[14px]/[20px] [&_b]:flex-none [&_b]:font-medium [&_b]:tracking-normal [&_b]:text-(--evs) [&_b]:[display:-webkit-box] [&_b]:[-webkit-box-orient:vertical] [&_b]:[-webkit-line-clamp:2] [&_span]:gap-1 [&_span]:flex [&_span]:items-center [&_span]:min-w-0 [&_span]:tabular-nums [&_span]:opacity-94 [&_span]:whitespace-nowrap [&_footer]:gap-1.5 [&_footer]:flex [&_footer]:items-center [&_footer]:justify-between [&_footer]:mt-auto [&_footer]:pt-1 [&_b]:before:size-[7px] [&_b]:before:rounded-full [&_b]:before:inline-block [&_b]:before:mr-1.5 [&_b]:before:bg-(--sd) [&_b]:before:[vertical-align:1px] [&_span_svg]:flex-none [&_span_em]:overflow-hidden [&_span_em]:not-italic [&_span_em]:text-ellipsis [[data-theme=dark]_&.cf-tb]:[--bg:#1b2b49] [[data-theme=dark]_&.cf-tb]:[--fg:#b9d0ff] [[data-theme=dark]_&.cf-tb]:[--sd:#2f68de] [[data-theme=dark]_&.cf-tg]:[--bg:#17352a] [[data-theme=dark]_&.cf-tg]:[--fg:#a9e3c3] [[data-theme=dark]_&.cf-tg]:[--sd:#1d8050] [[data-theme=dark]_&.cf-to]:[--bg:#41291a] [[data-theme=dark]_&.cf-to]:[--fg:#ffcda3] [[data-theme=dark]_&.cf-to]:[--sd:#b95813] [[data-theme=dark]_&.cf-tp]:[--bg:#431f31] [[data-theme=dark]_&.cf-tp]:[--fg:#ffbdd8] [[data-theme=dark]_&.cf-tp]:[--sd:#be3b78] [[data-theme=dark]_&.cf-tv]:[--bg:#2c2550] [[data-theme=dark]_&.cf-tv]:[--fg:#cfc4ff] [[data-theme=dark]_&.cf-tv]:[--sd:#725ade] [[data-theme=dark]_&.cf-ty]:[--bg:#3a3114] [[data-theme=dark]_&.cf-ty]:[--fg:#ffe08a] [[data-theme=dark]_&.cf-ty]:[--sd:#8c6804] [[data-theme=dark]_&.cf-tn]:[--bg:#2b2b30] [[data-theme=dark]_&.cf-tn]:[--fg:#dcdce2] [[data-theme=dark]_&.cf-tn]:[--sd:#55555d] active:opacity-72 [[data-theme=dark]_&]:[--evb:#2a2a2c] [[data-theme=dark]_&]:[--evi:#b1b0b4] [[data-theme=dark]_&]:[--evs:#f4f4f3] [&&.is-row]:py-0 [&&.is-row]:px-2 [&.is-row]:gap-1.5 [&.is-row]:rounded-[8px] [&&.is-row]:flex-row [&.is-row]:items-center [&&.is-now]:[--evb:#171716] [&&.is-now]:[--evi:#c9c8c4] [&&.is-now]:[--evs:#fff] [&.is-past]:bg-[color-mix(in_srgb,var(--evb)_55%,var(--surface-raised))] [&.is-maybe]:bg-[repeating-linear-gradient(125deg,var(--line)_0_1px,var(--surface-raised)_1px_7px)] [&&.is-maybe]:bg-transparent [.cf-mag-l_&&]:p-3 [.cf-mag-l_&]:rounded-[24px] [.cf-mag-l_&]:text-[14px]/[20px] [.cf-mag-l_&]:min-h-17.5 [.cf-mag-l_&]:justify-center [.cf-mag-l_&]:animate-[cfEvp_.3s_var(--ease-out)_backwards] [.cf-mag-l_&]:[animation-delay:calc(var(--i)_*_40ms)] motion-reduce:[.cf-mag-l_&&]:animate-none [&.cf-tx>button:active]:opacity-72 [&.cf-tx>button:hover]:bg-(--surface-sunk) [&.is-row_b]:flex-1 [&.is-row_b]:block [&.is-row_b]:whitespace-nowrap [&.is-row_b]:text-ellipsis [&.is-now_span]:opacity-100 [&.is-past_b]:text-(--evi) [&.is-past_img]:opacity-62 [.cf-mag-l_&_b]:text-[16px]/[24px] [.cf-mag-l_&_b]:tracking-[-.01em] [&.cf-tx>button>span:last-child]:ml-auto [&.cf-tx>button>span:last-child]:font-normal [&.cf-tx>button>span:last-child]:tabular-nums [[data-theme=dark]_&.is-now]:[--evb:#f1f0ec] [[data-theme=dark]_&.is-now]:[--evi:#55544f] [[data-theme=dark]_&.is-now]:[--evs:#171716] cf-ecd cf-t' +
                e[2] +
                (e[4] ? " is-now" : "") +
                '" style="--i:' +
                i +
                '"><b>' +
                e[0] +
                "</b><span><em>" +
                e[1] +
                '</em></span><span class="cf-ecd-w flex gap-0! opacity-100! [&_img]:size-[23px] [&_img]:rounded-full [&_img]:object-cover [&_img]:shadow-[0_0_0_2px_var(--evb)] [&_img+img]:-ml-1.5 [.cf-mag-l_&]:absolute [.cf-mag-l_&]:right-3.5 [.cf-mag-l_&]:top-1/2 [.cf-mag-l_&]:[translate:0_-50%] [.cf-mag-l_&_img]:size-8 [.cf-ecd.is-now_&_img]:shadow-[0_0_0_1px_var(--evb)]">' +
                e[3]
                  .map(function (p) {
                    return '<img src="https://okkernoot.dev/lib/media/photos/head-' + p + '.jpg" alt="' + p + '">';
                  })
                  .join("") +
                "</span></div>"
              );
            })
            .join("") || "<p>Nothing planned, enjoy it.</p>";
        l.scrollTop = 0;
      }
      d.onclick = function (e) {
        var b = e.target.closest("[data-d]");
        if (b) go(+b.dataset.d);
      };
      go(1);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
