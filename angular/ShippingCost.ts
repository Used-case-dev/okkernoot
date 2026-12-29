// @ts-nocheck
/* ShippingCost from Okkernoot, https://okkernoot.dev/lib/#/c/ShippingCost. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-shipping-cost",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ShippingCost" },
  styleUrls: ["./okkernoot.css", "./ShippingCost.css"],
  template: `
    <section
      class="x-sc w-full max-w-140 my-0 mx-auto px-6 pt-12 pb-16 text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_h2_select]:m-0 [&_h2_select]:rounded-none [&_h2_select]:border-0 [&_h2_select]:[font:inherit] [&_h2_select]:appearance-none [&_h2_select]:max-w-full [&_h2_select]:pt-0 [&_h2_select]:pr-[.78em] [&_h2_select]:pb-[.04em] [&_h2_select]:pl-0 [&_h2_select]:[letter-spacing:inherit] [&_h2_select]:text-inherit [&_h2_select]:cursor-pointer [&_h2_select]:[field-sizing:content] [&_input[type=range]]:mx-0 [&_input[type=range]]:appearance-none [&_input[type=range]]:block [&_input[type=range]]:w-full [&_input[type=range]]:h-9 [&_input[type=range]]:mt-0.5 [&_input[type=range]]:mb-0 [&_input[type=range]]:bg-transparent [&_input[type=range]]:bg-none [&_input[type=range]]:cursor-pointer [&&&_select:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&&_select:focus-visible]:[outline-offset:4px] [&&&_input:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&&_input:focus-visible]:[outline-offset:4px] [&_input[type=range]::-webkit-slider-runnable-track]:h-px [&_input[type=range]::-webkit-slider-runnable-track]:bg-[linear-gradient(90deg,var(--ink-strong)_var(--v),var(--surface-hover)_var(--v))] [&_input[type=range]::-webkit-slider-runnable-track]:bg-transparent [&_input[type=range]::-moz-range-track]:h-px [&_input[type=range]::-moz-range-track]:bg-[linear-gradient(90deg,var(--ink-strong)_var(--v),var(--surface-hover)_var(--v))] [&_input[type=range]::-moz-range-track]:bg-transparent [&_input[type=range]::-webkit-slider-thumb]:size-6.5 [&_input[type=range]::-webkit-slider-thumb]:rounded-full [&_input[type=range]::-webkit-slider-thumb]:[-webkit-appearance:none] [&_input[type=range]::-webkit-slider-thumb]:mt-[-12.5px] [&_input[type=range]::-webkit-slider-thumb]:bg-white [&_input[type=range]::-webkit-slider-thumb]:shadow-(--shadow-knob) [&_input[type=range]::-moz-range-thumb]:size-6.5 [&_input[type=range]::-moz-range-thumb]:rounded-full [&_input[type=range]::-moz-range-thumb]:border-0 [&_input[type=range]::-moz-range-thumb]:bg-white [&_input[type=range]::-moz-range-thumb]:shadow-(--shadow-knob) [&&_input[type=range]:focus-visible]:outline-none [&&&_input[type=range]:focus-visible::-webkit-slider-thumb]:[outline:1px_solid_var(--ink-strong)] [&&&_input[type=range]:focus-visible::-webkit-slider-thumb]:[outline-offset:3px] [&&&_input[type=range]:focus-visible::-moz-range-thumb]:[outline:1px_solid_var(--ink-strong)] [&&&_input[type=range]:focus-visible::-moz-range-thumb]:[outline-offset:3px]"
      id="x-sc"
    >
      <h2
        class="mx-0 mt-0 mb-5 font-normal tracking-[-.04em] text-balance text-(--ink-strong) text-[length:clamp(32px,6vw,40px)]/[1.08]"
      >Send it to <select data-part="country" aria-label="Country"></select></h2>
      <div
        class="x-sc-b flex items-baseline justify-between gap-4 [&_b]:text-[32px]/[36px] [&_b]:font-light [&_b]:tracking-[-.035em] [&_b]:tabular-nums [&_b]:text-(--ink-strong)"
      ><label for="x-sc-v">In your bag</label><b></b></div>
      <input data-part="bag" id="x-sc-v" type="range" min="10" max="150" step="5" value="35">
      <p
        class="x-sc-h min-h-[23px] mx-0 mt-0 mb-6 [&_b]:font-medium [&_b]:text-(--ink-strong)"
        aria-live="polite"
      ></p>
      <div
        class="x-sc-l grid gap-0.5 my-0 -mx-4 [&_label]:py-3 [&_label]:px-4 [&_label]:gap-3 [&_label]:rounded-[24px] [&_label]:grid [&_label]:grid-cols-[22px_minmax(0,1fr)_auto] [&_label]:items-center [&_label]:cursor-pointer [&_label]:transition-[background-color] [&_label]:duration-250 [&_label]:ease-[ease] [&_input]:m-0 [&_input]:size-5 [&_input]:rounded-full [&_input]:appearance-none [&_input]:bg-(--surface) [&_input]:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--ink-strong)_34%,transparent)] [&_input]:transition-[box-shadow] [&_input]:duration-250 [&_input]:ease-[ease] [&_b]:text-[16px]/[24px] [&_b]:block [&_b]:font-medium [&_b]:tracking-[-.01em] [&_b]:text-(--ink-strong) [&_em]:text-[20px]/[28px] [&_em]:font-normal [&_em]:tracking-[-.02em] [&_em]:not-italic [&_em]:tabular-nums [&_em]:text-(--ink-strong) [&_label:has(:checked)]:bg-(--surface-sunk) [&_input:checked]:shadow-[inset_0_0_0_6px_var(--action)]"
        role="radiogroup"
        aria-label="How it travels"
      ></div>
    </section>
  `,
})
export class ShippingCost {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#x-sc"), land = w.querySelector("select"), bag = w.querySelector("[type=range]"), sum = w.querySelector(".x-sc-b b"), hint = w.querySelector(".x-sc-h"), list = w.querySelector(".x-sc-l"), how = "slow";
      /* free: from this amount the slow way costs nothing. Days are working days. */
      var L = { "the Netherlands": { free: 50, slow: [4.95, 2], fast: [7.95, 1], shop: [2.95, 2] }, Belgium: { free: 60, slow: [5.95, 2], fast: [11.5, 1], shop: [3.95, 3] }, Germany: { free: 75, slow: [6.95, 3], fast: [14.5, 1], shop: [4.95, 4] }, France: { free: 90, slow: [8.95, 4], fast: [17.5, 2], shop: [5.95, 5] }, Norway: { slow: [16.5, 6], fast: [34, 3] } }, NAME = { slow: "To your door", fast: "As soon as possible", shop: "To a shop near you" };
      Object.keys(L).forEach(function (k) { land.add(new Option(k)); });
      /* No delivery in the weekend and on these days, month and day. Add the holidays of the countries you send to. */
      var OFF = ["01-01", "12-25", "12-26"];
      function closed(d) { return !(d.getDay() % 6) || OFF.indexOf(("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2)) > -1; }
      function day(n) { var d = new Date(); while (n) { d.setDate(d.getDate() + 1); if (!closed(d)) n--; } return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }); } function eur(n) { return n ? "€" + n.toFixed(2) : "Free"; }
      function draw() {
        var c = L[land.value], v = +bag.value, free = c.free && v >= c.free; if (!c[how]) how = "slow"; bag.style.setProperty("--v", (v - bag.min) / (bag.max - bag.min) * 100 + "%"); bag.setAttribute("aria-valuetext", "€" + v); sum.textContent = "€" + v; hint.replaceChildren();
        if (!c.free) hint.textContent = "You may pay import tax when it arrives."; else if (free) hint.textContent = "Sending it is free now."; else { var b = document.createElement("b"); b.textContent = "€" + (c.free - v) + " more"; hint.append(b, " and we send it for free."); }
        var had = document.activeElement && list.contains(document.activeElement);
        list.replaceChildren.apply(list, ["slow", "fast", "shop"].filter(function (k) { return c[k]; }).map(function (k) { var l = document.createElement("label"), i = document.createElement("input"), d = document.createElement("span"), e = document.createElement("em"), t = document.createElement("b"); i.type = "radio"; i.name = "x-sc w-full max-w-140 my-0 mx-auto px-6 pt-12 pb-16 text-[16px]/[24px] font-normal text-(--ink-muted) [&_h2]:mx-0 [&_h2]:text-[length:clamp(32px,6vw,40px)]/[1.08] [&_h2]:mt-0 [&_h2]:mb-5 [&_h2]:font-normal [&_h2]:tracking-[-.04em] [&_h2]:text-balance [&_h2]:text-(--ink-strong) [&_h2_select]:m-0 [&_h2_select]:rounded-none [&_h2_select]:border-0 [&_h2_select]:[font:inherit] [&_h2_select]:appearance-none [&_h2_select]:max-w-full [&_h2_select]:pt-0 [&_h2_select]:pr-[.78em] [&_h2_select]:pb-[.04em] [&_h2_select]:pl-0 [&_h2_select]:[letter-spacing:inherit] [&_h2_select]:text-inherit [&_h2_select]:cursor-pointer [&_h2_select]:[field-sizing:content] [&_h2_option]:text-[16px] [&_h2_option]:tracking-[-.01em] [&_input[type=range]]:mx-0 [&_input[type=range]]:appearance-none [&_input[type=range]]:block [&_input[type=range]]:w-full [&_input[type=range]]:h-9 [&_input[type=range]]:mt-0.5 [&_input[type=range]]:mb-0 [&_input[type=range]]:bg-transparent [&_input[type=range]]:bg-none [&_input[type=range]]:cursor-pointer [&_select:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_select:focus-visible]:[outline-offset:4px] [&_input:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_input:focus-visible]:[outline-offset:4px] [&_input[type=range]::-webkit-slider-runnable-track]:h-px [&_input[type=range]::-webkit-slider-runnable-track]:bg-[linear-gradient(90deg,var(--ink-strong)_var(--v),var(--surface-hover)_var(--v))] [&_input[type=range]::-webkit-slider-runnable-track]:bg-transparent [&_input[type=range]::-moz-range-track]:h-px [&_input[type=range]::-moz-range-track]:bg-[linear-gradient(90deg,var(--ink-strong)_var(--v),var(--surface-hover)_var(--v))] [&_input[type=range]::-moz-range-track]:bg-transparent [&_input[type=range]::-webkit-slider-thumb]:size-6.5 [&_input[type=range]::-webkit-slider-thumb]:rounded-full [&_input[type=range]::-webkit-slider-thumb]:[-webkit-appearance:none] [&_input[type=range]::-webkit-slider-thumb]:mt-[-12.5px] [&_input[type=range]::-webkit-slider-thumb]:bg-white [&_input[type=range]::-webkit-slider-thumb]:shadow-(--shadow-knob) [&_input[type=range]::-moz-range-thumb]:size-6.5 [&_input[type=range]::-moz-range-thumb]:rounded-full [&_input[type=range]::-moz-range-thumb]:border-0 [&_input[type=range]::-moz-range-thumb]:bg-white [&_input[type=range]::-moz-range-thumb]:shadow-(--shadow-knob) [&&_input[type=range]:focus-visible]:outline-none [&_input[type=range]:focus-visible::-webkit-slider-thumb]:[outline:1px_solid_var(--ink-strong)] [&&_input[type=range]:focus-visible::-webkit-slider-thumb]:[outline-offset:3px] [&_input[type=range]:focus-visible::-moz-range-thumb]:[outline:1px_solid_var(--ink-strong)] [&&_input[type=range]:focus-visible::-moz-range-thumb]:[outline-offset:3px]"; i.dataset.part = "way"; i.checked = k === how; i.onchange = function () { how = k; }; t.textContent = NAME[k]; d.append(t, "On " + day(c[k][1])); e.textContent = eur(k !== "fast" && free ? 0 : c[k][0]); l.append(i, d, e); return l; })); if (had) list.querySelector(":checked").focus();
      }
      land.onchange = bag.oninput = draw; draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
