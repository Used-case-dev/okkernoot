// @ts-nocheck
"use client";
/* Table from Okkernoot, https://okkernoot.dev/lib/#/c/Table. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Table.css";

export function Table() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, showAs }) => {
    var t = query(".cf-table"),
      q = query(".cf-search input"),
      f = query('[aria-label="Filter"]'),
      st = "All",
      rows = [].slice.call(t.tBodies[0].rows);
    function draw() {
      var v = q.value.trim().toLowerCase(),
        n = 0;
      rows.forEach(function (r) {
        var ok = r.innerText.toLowerCase().indexOf(v) > -1 && (st === "All" || r.cells[2].innerText.trim() === st);
        r.hidden = !ok;
        n += ok;
      });
      var e = t.querySelector(".cf-table-empty");
      if (!n && !e) {
        e = t.tBodies[0].insertRow();
        showAs(e, "cf-table-empty", "cf-table-empty");
        e.innerHTML = '<td colspan="5" style="color:var(--ink-muted)">No customers found</td>';
      } else if (n && e) e.remove();
    }
    q.addEventListener("input", draw);
    f.addEventListener("click", function (e) {
      e.stopPropagation();
      ContentFirst.menu(f, ["All", "Active", "Trial", "Invited"], function (x) {
        st = x;
        f.setAttribute("aria-pressed", x !== "All");
        draw();
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="Table" ref={root}>
      <div style={{ padding: "24px 28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "18px" }}>
          <h2
            className="m-0 text-[20px]/[28px] font-medium tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
            style={{ marginRight: "auto" }}
          >
            Customers
          </h2>
          <label className="cf-search relative block cursor-pointer" style={{ width: "200px" }}>
            <svg
              className="absolute left-2.5 top-1/2 z-1 text-(--ink-muted) transform-[translateY(-50%)] pointer-events-none [transition:transform_var(--dur-base)_var(--ease-out),color_var(--dur-fast)] [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown):hover_&]:text-(--ink-strong)"
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="6.5" />
              <path d="m20 20-4-4" />
            </svg>
            <input
              data-part="search"
              className="cf-input w-full h-(--control-height) py-0 pr-(--space-3) pl-8 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [font-feature-settings:normal] [clip-path:inset(0_0_0_0_round_var(--radius-md))] [transition:clip-path_var(--dur-base)_var(--ease-out),background-color_var(--dur-base),box-shadow_var(--dur-base)] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] placeholder:[transition:opacity_var(--dur-fast)] [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:bg-transparent [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:cursor-pointer [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:placeholder:text-(--ink-muted)"
              aria-label="Search"
              placeholder="Search"
              style={{ height: "36px" }}
            />
          </label>
          <button
            data-part="filter"
            className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
            data-tip="Filter"
            aria-label="Filter"
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 6h16M7 12h10M10 18h4" />
            </svg>
          </button>
          <button
            data-part="export"
            className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
            data-tip="Export"
            aria-label="Export"
            data-do="toast:4 customers downloaded as CSV"
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 4v11M8 11l4 4 4-4M5 19h14" />
            </svg>
          </button>
        </div>
        <div className="overflow-x-auto">
          <table
            className="cf-table w-full border-collapse text-[14px]/[20px] font-normal [font-feature-settings:normal] [&_td]:p-3 [&_td]:shadow-[inset_0_1px_0_var(--line)] [&_td]:text-(--ink) [&_td]:whitespace-nowrap [&_td:first-child]:pl-0 [&_tr:hover_td]:bg-(--surface-hover) [&_tr:hover_td:first-child]:pl-0"
          >
            <thead>
              <tr>
                <th
                  className="px-3 pt-0 pb-2 text-[12px]/[16px] text-left font-medium text-(--ink-faint) whitespace-nowrap first:pl-0"
                >
                  Name
                </th>
                <th
                  className="px-3 pt-0 pb-2 text-[12px]/[16px] text-left font-medium text-(--ink-faint) whitespace-nowrap first:pl-0"
                >
                  Plan
                </th>
                <th
                  className="px-3 pt-0 pb-2 text-[12px]/[16px] text-left font-medium text-(--ink-faint) whitespace-nowrap first:pl-0"
                >
                  Status
                </th>
                <th
                  className="px-3 pt-0 pb-2 text-[12px]/[16px] font-medium text-(--ink-faint) whitespace-nowrap text-right tabular-nums first:pl-0"
                >
                  Revenue
                </th>
                <th
                  className="px-3 pt-0 pb-2 text-[12px]/[16px] font-medium text-(--ink-faint) whitespace-nowrap text-right tabular-nums first:pl-0"
                >
                  Since
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="flex items-center gap-3 py-3 px-1.5 text-(--ink-strong)">
                    <span
                      className="relative flex-none block size-6 overflow-hidden rounded-full bg-(--surface-chip)"
                    >
                      <img
                        className="block size-full rounded-full object-cover"
                        src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                        alt=""
                      />
                    </span>
                    <div className="first:mr-auto">
                      Nora{" "}<div style={{ fontSize: "12px", color: "var(--ink-muted)" }}>nora@studionorth.com</div>
                    </div>
                  </div>
                </td>
                <td>Pro</td>
                <td>
                  <span
                    className="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-green-bg) text-[12px]/[16px] font-medium whitespace-nowrap text-(--tag-gray-ink) [--dot:var(--tag-green-ink)] before:size-1.5 before:rounded-full before:[background:var(--dot,var(--ink-faint))]"
                  >
                    Active
                  </span>
                </td>
                <td className="text-right tabular-nums">$29</td>
                <td className="text-right tabular-nums" style={{ color: "var(--ink-muted)" }}>Dec 1</td>
              </tr>
              <tr>
                <td>
                  <div className="flex items-center gap-3 py-3 px-1.5 text-(--ink-strong)">
                    <span
                      className="relative flex-none block size-6 overflow-hidden rounded-full bg-(--surface-chip)"
                    >
                      <img
                        className="block size-full rounded-full object-cover"
                        src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
                        alt=""
                      />
                    </span>
                    <div className="first:mr-auto">
                      Studio{" "}<div style={{ fontSize: "12px", color: "var(--ink-muted)" }}>team@studionorth.com</div>
                    </div>
                  </div>
                </td>
                <td>Team</td>
                <td>
                  <span
                    className="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-blue-bg) text-[12px]/[16px] font-medium whitespace-nowrap text-(--tag-gray-ink) [--dot:var(--tag-blue-ink)] before:size-1.5 before:rounded-full before:[background:var(--dot,var(--ink-faint))]"
                  >
                    Trial
                  </span>
                </td>
                <td className="text-right tabular-nums">$0</td>
                <td className="text-right tabular-nums" style={{ color: "var(--ink-muted)" }}>Nov 28</td>
              </tr>
              <tr>
                <td>
                  <div className="flex items-center gap-3 py-3 px-1.5 text-(--ink-strong)">
                    <span
                      className="relative flex-none block size-6 overflow-hidden rounded-full bg-(--surface-chip)"
                    >
                      <img
                        className="block size-full rounded-full object-cover"
                        src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
                        alt=""
                      />
                    </span>
                    <div className="first:mr-auto">
                      Mila de Vries{" "}<div style={{ fontSize: "12px", color: "var(--ink-muted)" }}>mila@example.com</div>
                    </div>
                  </div>
                </td>
                <td>Pro</td>
                <td>
                  <span
                    className="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-green-bg) text-[12px]/[16px] font-medium whitespace-nowrap text-(--tag-gray-ink) [--dot:var(--tag-green-ink)] before:size-1.5 before:rounded-full before:[background:var(--dot,var(--ink-faint))]"
                  >
                    Active
                  </span>
                </td>
                <td className="text-right tabular-nums">$29</td>
                <td className="text-right tabular-nums" style={{ color: "var(--ink-muted)" }}>Nov 27</td>
              </tr>
              <tr>
                <td>
                  <div className="flex items-center gap-3 py-3 px-1.5 text-(--ink-strong)">
                    <span
                      className="relative flex-none block size-6 overflow-hidden rounded-full bg-(--surface-chip) before:size-[34%] before:rounded-full before:absolute before:left-1/2 before:top-[22%] before:transform-[translateX(-50%)] before:bg-[#a9a9b3] before:opacity-80 after:rounded-t-[50%] after:rounded-b-none after:absolute after:left-1/2 after:bottom-[-18%] after:w-[72%] after:h-[52%] after:transform-[translateX(-50%)] after:bg-[#a9a9b3] after:opacity-80"
                    />
                    <div className="first:mr-auto">
                      Guest{" "}<div style={{ fontSize: "12px", color: "var(--ink-muted)" }}>no mail</div>
                    </div>
                  </div>
                </td>
                <td>Free</td>
                <td>
                  <span
                    className="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12px]/[16px] font-medium text-(--tag-gray-ink) whitespace-nowrap before:size-1.5 before:rounded-full before:[background:var(--dot,var(--ink-faint))]"
                  >
                    Invited
                  </span>
                </td>
                <td className="text-right tabular-nums">$0</td>
                <td className="text-right tabular-nums" style={{ color: "var(--ink-muted)" }}>Nov 25</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
