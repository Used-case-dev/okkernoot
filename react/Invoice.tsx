// @ts-nocheck
"use client";
/* Invoice from Okkernoot, https://okkernoot.dev/lib/#/c/Invoice. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";

export function Invoice() {
  return (
    <div className="okk" data-okk="Invoice">
      <div
        style={{ padding: "28px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}
      >
        <div
          style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", width: "min(720px, 100%)" }}
        >
          <span
            className="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12.5px]/[20px] text-(--ink) font-medium whitespace-nowrap [font-feature-settings:normal] [--c:var(--chart-mark)] before:size-1.5 before:rounded-full before:[background:var(--c,var(--ink-faint))]"
            style={{ marginRight: "auto" }}
          >
            Open, due January 4
          </span>
          <button
            data-part="download-pdf"
            className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[13.5px]/[20px] font-medium text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            data-do="busy:Downloaded"
          >
            Download PDF
          </button>
          <button
            data-part="send"
            className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            data-do="busy:Sent"
          >
            Send
          </button>
        </div>
        <article
          className="max-w-180 py-10 px-11 rounded-(--radius-xl) bg-(--surface-raised) text-[13.5px]/[20px] font-normal text-(--ink) shadow-[0_0_0_1px_var(--line),0_18px_40px_rgba(10,10,11,.05)] [font-feature-settings:normal] max-[560px]:py-6 max-[560px]:px-5 max-[480px]:py-6.5 max-[480px]:px-5 max-[480px]:w-full"
        >
          <div className="flex flex-wrap justify-between gap-6 mb-8">
            <div>
              <span
                className="inline-flex items-baseline gap-[.16em] max-w-full min-w-0 text-[1em]/none font-semibold tracking-[-.042em] text-inherit whitespace-nowrap"
                style={{ margin: "0" }}
              >
                <b className="min-w-0 overflow-hidden text-ellipsis [font:inherit]">Studio North</b>
                <i
                  className="relative inline-block flex-none w-[1.85em] h-[.3em] transform-[translateY(-.1em)] origin-[0_50%] before:absolute before:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] after:absolute after:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] before:inset-0 before:[-webkit-mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] before:[mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] after:inset-y-[-.22em] after:inset-x-0 [&&]:after:[background-size:100%_.3em] [&&]:after:[background-position:0_50%] after:[filter:blur(.09em)] after:[-webkit-mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] after:[mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] motion-reduce:animate-none! motion-reduce:transition-none!"
                />
              </span>
              <h2
                className="mx-0 mt-2.5 mb-0 text-[30px]/[36px] font-normal tracking-[-.03em] text-(--ink-strong)"
              >
                Invoice
              </h2>
            </div>
            <dl className="grid grid-cols-[auto_auto] gap-y-1 gap-x-4.5 text-left [align-content:start]">
              <dt className="text-(--ink-muted)">Number</dt>
              <dd className="m-0 text-(--ink-strong) tabular-nums">2026-118</dd>
              <dt className="text-(--ink-muted)">Date</dt>
              <dd className="m-0 text-(--ink-strong) tabular-nums">December 21, 2026</dd>
              <dt className="text-(--ink-muted)">Due</dt>
              <dd className="m-0 text-(--ink-strong) tabular-nums">January 4, 2027</dd>
            </dl>
          </div>
          <div className="grid grid-cols-[1fr_1fr] gap-6 mb-7 max-[560px]:grid-cols-[1fr]">
            <div><small className="block mb-1 text-(--ink-faint)">To</small>Light Room<br />Oudegracht 112<br />3511 AW Utrecht</div>
            <div><small className="block mb-1 text-(--ink-faint)">From</small>Studio North<br />Reg. 12345678<br />VAT NL001234567B01</div>
          </div>
          <table className="w-full border-collapse tabular-nums">
            <tbody>
              <tr>
                <th
                  className="px-0 pt-0 pb-2.5 text-left font-medium text-[12.5px] text-(--ink-muted) max-[480px]:text-[12.5px]"
                >
                  Description
                </th>
                <th
                  className="px-0 pt-0 pb-2.5 font-medium text-[12.5px] text-(--ink-muted) text-right max-[480px]:text-[12.5px] max-[480px]:pl-2.5 max-[480px]:whitespace-nowrap"
                >
                  Quantity
                </th>
                <th
                  className="px-0 pt-0 pb-2.5 font-medium text-[12.5px] text-(--ink-muted) text-right max-[480px]:text-[12.5px] max-[480px]:pl-2.5 max-[480px]:whitespace-nowrap"
                >
                  Price
                </th>
                <th
                  className="px-0 pt-0 pb-2.5 font-medium text-[12.5px] text-(--ink-muted) text-right max-[480px]:text-[12.5px] max-[480px]:pl-2.5 max-[480px]:whitespace-nowrap"
                >
                  Amount
                </th>
              </tr>
              <tr>
                <td
                  className="py-3 px-0 text-(--ink-strong) shadow-[inset_0_1px_0_var(--line)] max-[480px]:text-[12.5px]"
                >
                  New website<small className="block text-(--ink-muted)">Design and build, 5 pages</small>
                </td>
                <td
                  className="py-3 px-0 text-(--ink-strong) text-right shadow-[inset_0_1px_0_var(--line)] max-[480px]:text-[12.5px] max-[480px]:pl-2.5 max-[480px]:whitespace-nowrap"
                >
                  1
                </td>
                <td
                  className="py-3 px-0 text-(--ink-strong) text-right shadow-[inset_0_1px_0_var(--line)] max-[480px]:text-[12.5px] max-[480px]:pl-2.5 max-[480px]:whitespace-nowrap"
                >
                  $2,400.00
                </td>
                <td
                  className="py-3 px-0 text-(--ink-strong) text-right shadow-[inset_0_1px_0_var(--line)] max-[480px]:text-[12.5px] max-[480px]:pl-2.5 max-[480px]:whitespace-nowrap"
                >
                  $2,400.00
                </td>
              </tr>
              <tr>
                <td
                  className="py-3 px-0 text-(--ink-strong) shadow-[inset_0_1px_0_var(--line)] max-[480px]:text-[12.5px]"
                >
                  Photography<small className="block text-(--ink-muted)">Half a day in the studio</small>
                </td>
                <td
                  className="py-3 px-0 text-(--ink-strong) text-right shadow-[inset_0_1px_0_var(--line)] max-[480px]:text-[12.5px] max-[480px]:pl-2.5 max-[480px]:whitespace-nowrap"
                >
                  1
                </td>
                <td
                  className="py-3 px-0 text-(--ink-strong) text-right shadow-[inset_0_1px_0_var(--line)] max-[480px]:text-[12.5px] max-[480px]:pl-2.5 max-[480px]:whitespace-nowrap"
                >
                  $450.00
                </td>
                <td
                  className="py-3 px-0 text-(--ink-strong) text-right shadow-[inset_0_1px_0_var(--line)] max-[480px]:text-[12.5px] max-[480px]:pl-2.5 max-[480px]:whitespace-nowrap"
                >
                  $450.00
                </td>
              </tr>
              <tr>
                <td
                  className="py-3 px-0 text-(--ink-strong) shadow-[inset_0_1px_0_var(--line)] max-[480px]:text-[12.5px]"
                >
                  Texts<small className="block text-(--ink-muted)">Per page</small>
                </td>
                <td
                  className="py-3 px-0 text-(--ink-strong) text-right shadow-[inset_0_1px_0_var(--line)] max-[480px]:text-[12.5px] max-[480px]:pl-2.5 max-[480px]:whitespace-nowrap"
                >
                  5
                </td>
                <td
                  className="py-3 px-0 text-(--ink-strong) text-right shadow-[inset_0_1px_0_var(--line)] max-[480px]:text-[12.5px] max-[480px]:pl-2.5 max-[480px]:whitespace-nowrap"
                >
                  $85.00
                </td>
                <td
                  className="py-3 px-0 text-(--ink-strong) text-right shadow-[inset_0_1px_0_var(--line)] max-[480px]:text-[12.5px] max-[480px]:pl-2.5 max-[480px]:whitespace-nowrap"
                >
                  $425.00
                </td>
              </tr>
            </tbody>
          </table>
          <div
            className="grid grid-cols-[1fr_auto] gap-y-1.5 gap-x-8 w-[min(300px,100%)] mt-4.5 mr-0 mb-0 ml-auto tabular-nums"
          >
            <span className="odd:text-(--ink-muted) even:text-right even:text-(--ink-strong)">Subtotal</span>
            <span className="odd:text-(--ink-muted) even:text-right even:text-(--ink-strong)">$3,275.00</span>
            <span className="odd:text-(--ink-muted) even:text-right even:text-(--ink-strong)">VAT 21%</span>
            <span className="odd:text-(--ink-muted) even:text-right even:text-(--ink-strong)">$687.75</span>
            <span
              className="mt-1 pt-2.5 text-[26px]/[30px] font-light tracking-[-.02em] text-(--ink-strong)! shadow-[inset_0_1px_0_var(--line)] normal-nums odd:text-(--ink-muted) even:text-right even:text-(--ink-strong)"
            >
              Total
            </span>
            <span
              className="mt-1 pt-2.5 text-[26px]/[30px] font-light tracking-[-.02em] text-(--ink-strong)! shadow-[inset_0_1px_0_var(--line)] normal-nums odd:text-(--ink-muted) even:text-right even:text-(--ink-strong)"
            >
              $3,962.75
            </span>
          </div>
          <div className="mt-8 pt-4.5 text-(--ink-muted) text-[12.5px] shadow-[inset_0_1px_0_var(--line)]">
            Pay within 14 days with the link in the mail, or by bank transfer with number 2026-118.
          </div>
        </article>
      </div>
    </div>
  );
}
