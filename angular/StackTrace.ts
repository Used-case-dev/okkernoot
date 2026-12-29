// @ts-nocheck
/* StackTrace from Okkernoot, https://okkernoot.dev/lib/#/c/StackTrace. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-stack-trace",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "StackTrace" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <section
      class="x-st w-full max-w-205 my-0 mx-auto px-8 pt-12 pb-16 text-[16px]/[24px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal] max-[480px]:px-5 max-[480px]:pt-8 max-[480px]:pb-10 [&_h2]:mx-0 [&_h2]:text-[length:clamp(24px,4.2vw,40px)]/[1.12] [&_h2]:mt-0 [&_h2]:mb-2 [&_h2]:font-normal [&_h2]:font-(family-name:--font-sans) [&_h2]:tracking-[-.04em] [&_h2]:text-balance [&_h2]:text-(--ink-strong) [&_details]:my-0 [&_details]:-mx-4 [&_details]:rounded-[24px] [&_summary]:py-2 [&_summary]:px-4 [&_summary]:rounded-[24px] [&_summary]:flex [&_summary]:flex-wrap [&_summary]:items-baseline [&_summary]:gap-y-0.5 [&_summary]:gap-x-3 [&_summary]:list-none [&_summary]:cursor-pointer [&_pre]:px-0 [&_pre]:m-0 [&_pre]:text-[14px]/[24px] [&_pre]:pt-1 [&_pre]:pb-4 [&_pre]:overflow-x-auto [&_pre]:font-normal [&_pre]:font-(family-name:--font-mono) [&_pre]:text-(--ink-muted) [&_pre]:[tab-size:2] [&_summary::-webkit-details-marker]:hidden [&_summary_b]:text-[16px]/[24px] [&_summary_b]:font-medium [&_summary_b]:font-(family-name:--font-sans) [&_summary_b]:tracking-[-.01em] [&_summary_b]:text-(--ink-strong) [&_summary_span]:text-[14px]/[20px] [&_summary_span]:font-normal [&_summary_span]:font-(family-name:--font-mono) [&_summary_span]:[overflow-wrap:anywhere] [&_pre_code]:block [&_pre_code]:w-max [&_pre_code]:min-w-full [&_pre_code_span]:py-0 [&_pre_code_span]:px-4 [&_pre_code_span]:block [&_pre_code_span]:before:content-[attr(data-l)] [&_pre_code_span]:before:inline-block [&_pre_code_span]:before:w-7.5 [&_pre_code_span]:before:mr-4 [&_pre_code_span]:before:text-right [&_pre_code_span]:before:opacity-60 [&_summary:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_summary:focus-visible]:[outline-offset:2px] [&_details[open]]:bg-(--surface-sunk) [&_pre_code_span.is-hit]:bg-[rgba(214,84,58,.13)] [&_pre_code_span.is-hit]:text-(--ink-strong)"
      id="x-st"
    >
      <h2>We couldn't work out the total</h2>
      <p
        class="x-st-m m-0 text-[14px]/[20px] font-normal font-(family-name:--font-mono) text-[#b3452f] [overflow-wrap:anywhere] [[data-theme=dark]_&]:text-[#f0937e]"
      >TypeError: Cannot read properties of undefined (reading 'price')</p>
      <div class="x-st-a flex flex-wrap gap-2 mx-0 mt-5 mb-8">
        <button
          class="h-11 py-0 px-5 rounded-full border-0 bg-(--surface-chip) text-[16px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink-strong) cursor-pointer [transition:background-color_.2s,opacity_.2s,scale_.3s_var(--spring)] max-[480px]:flex-[1_1_auto] active:scale-97 first:bg-(--action) first:text-(--on-action) focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] first:hover:opacity-86 [&:not(:first-child):hover]:bg-(--surface-hover)"
          data-part="copy-for-ai"
          type="button"
        >Copy for your AI</button>
        <button
          class="h-11 py-0 px-5 rounded-full border-0 bg-(--surface-chip) text-[16px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink-strong) cursor-pointer [transition:background-color_.2s,opacity_.2s,scale_.3s_var(--spring)] max-[480px]:flex-[1_1_auto] active:scale-97 first:bg-(--action) first:text-(--on-action) focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] first:hover:opacity-86 [&:not(:first-child):hover]:bg-(--surface-hover)"
          data-part="copy-trace"
          type="button"
        >Copy the trace</button>
      </div>
      <div class="x-st-l"></div>
    </section>
  `,
})
export class StackTrace {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, showAs }) => {
      var w = query("#x-st"), l = w.querySelector(".x-st-l"), b = w.querySelectorAll(".x-st-a button"), title = w.querySelector("h2").textContent, msg = w.querySelector(".x-st-m").textContent;
      /* Put frames of your own code in with their lines, and pack frames from node_modules in one group. */
      var F = [{ fn: "total", at: "src/bag/total.ts:14", l: 12, hit: 14, code: ["export function total(lines: Line[]) {", "  return lines.reduce((sum, line) => {", "    return sum + line.product.price * line.count", "  }, 0)", "}"] }, { fn: "PayPage", at: "src/pages/pay.tsx:31", l: 29, hit: 31, code: ["export function PayPage() {", "  const bag = useBag()", "  const amount = total(bag.lines)", "", "  return <Pay amount={amount} />"] }, { lib: "react-dom", n: ["renderWithHooks  react-dom.js:15486", "updateFunctionComponent  react-dom.js:19612", "beginWork  react-dom.js:21635", "performUnitOfWork  react-dom.js:27426"] }, { fn: "openPay", at: "src/bag/bag.tsx:58", l: 56, hit: 58, code: ["async function openPay() {", "  await save(bag)", "  router.push(\"/pay\")", "}"] }];
      F.forEach(function (f, i) { var d = document.createElement("details"), s = document.createElement("summary"), n = document.createElement("b"), a = document.createElement("span"); s.dataset.part = f.lib ? "library-frames" : "frame"; if (f.lib) { showAs(d, "is-lib", "is-lib is-hit", "[.x-st_&.is-lib:is(details)_summary]:text-[16px] [.x-st_&.is-lib:is(details)_p]:px-4 [.x-st_&.is-lib:is(details)_p]:m-0 [.x-st_&.is-lib:is(details)_p]:text-[14px]/[20px] [.x-st_&.is-lib:is(details)_p]:pt-0 [.x-st_&.is-lib:is(details)_p]:pb-3 [.x-st_&.is-lib:is(details)_p]:font-normal [.x-st_&.is-lib:is(details)_p]:font-(family-name:--font-mono) [.x-st_&.is-lib:is(details)_p]:[overflow-wrap:anywhere]"); s.textContent = f.n.length + " steps in " + f.lib; var p = document.createElement("p"); f.n.forEach(function (x, k) { if (k) p.append(document.createElement("br")); p.append(x); }); d.append(s, p); } else { n.textContent = f.fn; a.textContent = f.at; s.append(n, a); var pre = document.createElement("pre"), c = document.createElement("code"); pre.tabIndex = 0; pre.setAttribute("aria-label", f.at); f.code.forEach(function (t, k) { var r = document.createElement("span"); r.dataset.l = f.l + k; r.textContent = t || " "; if (f.l + k === f.hit) showAs(r, "is-hit", "is-lib is-hit"); c.append(r); }); pre.append(c); d.append(s, pre); d.open = !i; } l.append(d); });
      function trace() { return msg + "\n" + F.map(function (f) { return f.lib ? f.n.map(function (x) { return "    at " + x; }).join("\n") : "    at " + f.fn + " (" + f.at + ")"; }).join("\n"); }
      /* What a model needs and nothing more: what went wrong, where, and the code around it. */
      function forAi() { return title + ".\n\n" + msg + "\n\n" + F.filter(function (f) { return !f.lib; }).map(function (f) { return f.at + "\n" + f.code.map(function (t, k) { return (f.l + k === f.hit ? "> " : "  ") + (f.l + k) + "  " + t; }).join("\n"); }).join("\n\n") + "\n\nFind the cause and fix it there. Don't just hide the error."; }
      b[0].onclick = function () { ContentFirst.copy(forAi()); }; b[1].onclick = function () { ContentFirst.copy(trace()); };
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
