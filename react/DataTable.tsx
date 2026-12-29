// @ts-nocheck
"use client";
/* DataTable from Okkernoot, https://okkernoot.dev/lib/#/c/DataTable. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./DataTable.css";

export function DataTable() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var M = "https://okkernoot.dev/lib/media/photos/",
      D = [
        ["Sanne Visser", "Utrecht", "Active", 148, 4820, 1, "head-sanne.jpg"],
        ["Joris de Vries", "Haarlem", "Active", 61, 2310, 3, "head-joris.jpg"],
        ["Lina Bakker", "Leiden", "Trial", 3, 0, 0, "head-lina.jpg"],
        ["Arjun Mehta", "Utrecht", "Active", 92, 3140, 2, "head-arjun.jpg"],
        ["David Smit", "Leiden", "Cancelled", 22, 960, 41, "head-david.jpg"],
        ["Emma Jansen", "Zwolle", "Active", 40, 1140, 6, "head-emma.jpg"],
        ["Fleur de Boer", "Utrecht", "Active", 57, 1890, 1],
        ["Tim Kok", "Amersfoort", "Trial", 2, 0, 4],
        ["Iris Mulder", "Utrecht", "Active", 113, 3620, 0],
        ["Bram Peters", "Zeist", "Cancelled", 9, 310, 88],
        ["Yara El Amrani", "Utrecht", "Active", 36, 1260, 5],
        ["Daan Hendriks", "Nieuwegein", "Active", 18, 640, 12],
        ["Mila Bos", "Utrecht", "Trial", 1, 0, 2],
        ["Sem Vos", "Houten", "Active", 74, 2480, 7],
      ];
    var T = query("#dt"),
      B = T.tBodies[0],
      P = query("#dtp"),
      f = "",
      k = 4,
      dir = -1,
      pg = 0,
      N = 7,
      sel = {};
    var TAG = { Active: "green", Trial: "blue", Cancelled: "red" },
      G = ["g1", "g2", "g3", "g4"];
    function ago(d) {
      return d === 0 ? "today" : d === 1 ? "yesterday" : d < 14 ? d + " days ago" : Math.round(d / 7) + " weeks ago";
    }
    function rows() {
      return D.filter(function (r) {
        return !f || r[2] === f;
      }).sort(function (a, b) {
        var x = a[k],
          y = b[k];
        return (typeof x === "string" ? x.localeCompare(y) : x - y) * dir;
      });
    }
    function draw() {
      var all = rows(),
        last = Math.max(0, Math.ceil(all.length / N) - 1);
      pg = Math.min(pg, last);
      var r = all.slice(pg * N, pg * N + N);
      B.innerHTML = r
        .map(function (x, i) {
          var id = x[0];
          return (
            '<tr class="' +
            (sel[id] ? "is-sel" : "") +
            '"><td><span class="cf-check flex items-center gap-2 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&_input]:m-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"><input data-part=option type="checkbox" aria-label="' +
            id +
            ' select" data-id="' +
            id +
            '"' +
            (sel[id] ? " checked" : "") +
            '></span></td><td><span class="who [.cf-dtable_&]:gap-2 [.cf-dtable_&]:flex [.cf-dtable_&]:items-center [.cf-dtable_&]:text-(--ink-strong)"><span class="cf-av--sm relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip) [&.cf-av--lg]:size-14 [&.cf-av--sm]:size-6 [&.cf-av--g1]:bg-[radial-gradient(90%_90%_at_28%_22%,#fdfdfe,#d9d9df_58%,#b3b3bd)] [&.cf-av--g1]:bg-transparent [&.cf-av--g2]:bg-[radial-gradient(90%_90%_at_70%_24%,#fdfdfe,#d9d9df_58%,#b3b3bd)] [&.cf-av--g2]:bg-transparent [&.cf-av--g3]:bg-[radial-gradient(90%_90%_at_30%_78%,#fdfdfe,#d9d9df_58%,#b3b3bd)] [&.cf-av--g3]:bg-transparent [&.cf-av--g4]:bg-[radial-gradient(90%_90%_at_72%_72%,#fdfdfe,#d9d9df_58%,#b3b3bd)] [&.cf-av--g4]:bg-transparent [&.cf-av--chrome]:bg-(--surface-chip) [&_img]:size-full [&_img]:object-cover [&_img]:block [&.cf-av--chrome]:before:size-[34%] [&.cf-av--chrome]:before:rounded-full [&.cf-av--chrome]:before:absolute [&.cf-av--chrome]:before:left-1/2 [&.cf-av--chrome]:before:top-[22%] [&.cf-av--chrome]:before:transform-[translateX(-50%)] [&.cf-av--chrome]:before:bg-[#a9a9b3] [&.cf-av--chrome]:before:opacity-80 [&.cf-av--chrome]:after:rounded-t-[50%] [&.cf-av--chrome]:after:rounded-b-none [&.cf-av--chrome]:after:absolute [&.cf-av--chrome]:after:left-1/2 [&.cf-av--chrome]:after:bottom-[-18%] [&.cf-av--chrome]:after:w-[72%] [&.cf-av--chrome]:after:h-[52%] [&.cf-av--chrome]:after:transform-[translateX(-50%)] [&.cf-av--chrome]:after:bg-[#a9a9b3] [&.cf-av--chrome]:after:opacity-80 [&_img]:rounded-full ' +
            (x[6] ? "" : "cf-av--" + G[D.indexOf(x) % 4]) +
            '">' +
            (x[6] ? '<img src="' + M + x[6] + '" alt="">' : "") +
            "</span>" +
            id +
            '</span></td><td class="muted [.cf-dtable_&]:text-(--ink-muted)">' +
            x[1] +
            '</td><td><span class="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12px]/[16px] text-(--ink) font-medium whitespace-nowrap [font-feature-settings:normal] [&.cf-status--green]:[--c:var(--success)] [&.cf-status--orange]:[--c:var(--chart-mark)] [&.cf-status--red]:[--c:var(--danger)] [&.cf-status--blue]:[--c:var(--accent)] before:size-1.5 before:rounded-full before:[background:var(--c,var(--ink-faint))] cf-status--' +
            TAG[x[2]] +
            '">' +
            x[2] +
            '</span></td><td class="r [.cf-dtable_&]:text-right [.cf-dtable_&_button]:flex-row-reverse">' +
            x[3] +
            '</td><td class="r [.cf-dtable_&]:text-right [.cf-dtable_&_button]:flex-row-reverse">$' +
            x[4].toLocaleString("en-US") +
            '</td><td class="muted [.cf-dtable_&]:text-(--ink-muted)">' +
            ago(x[5]) +
            "</td></tr>"
          );
        })
        .join("");
      P.querySelector(".cf-pager-info").innerHTML = all.length
        ? "<b>" + (pg * N + 1) + "</b> to <b>" + Math.min(all.length, pg * N + N) + "</b> of " + all.length
        : "No members with this status";
      P.querySelectorAll(".cf-ib")[0].disabled = pg === 0;
      P.querySelectorAll(".cf-ib")[1].disabled = pg >= last;
      var a = query("#dta"),
        ids = r.map(function (x) {
          return x[0];
        }),
        n = ids.filter(function (i) {
          return sel[i];
        }).length;
      a.checked = n && n === ids.length;
      a.indeterminate = n > 0 && n < ids.length;
    }
    T.tHead.addEventListener("click", function (e) {
      var b = e.target.closest("th[data-k] button");
      if (!b) return;
      var th = b.parentNode,
        nk = +th.dataset.k;
      dir = nk === k ? -dir : nk === 0 || nk === 1 ? 1 : -1;
      k = nk;
      T.tHead.querySelectorAll("th").forEach(function (x) {
        x.removeAttribute("aria-sort");
      });
      th.setAttribute("aria-sort", dir > 0 ? "ascending" : "descending");
      ContentFirst.smooth(draw, "#dt tbody tr, #dt thead, #dtp");
    });
    T.addEventListener("change", function (e) {
      var c = e.target;
      if (c.id === "dta") {
        B.querySelectorAll("input").forEach(function (x) {
          sel[x.dataset.id] = c.checked;
        });
      } else if (c.dataset.id) sel[c.dataset.id] = c.checked;
      ContentFirst.smooth(draw, "#dt tbody tr, #dt thead, #dtp");
    });
    P.addEventListener("click", function (e) {
      var b = e.target.closest("[data-m]");
      if (b && !b.disabled) {
        pg += +b.dataset.m;
        ContentFirst.smooth(draw, "#dt tbody tr, #dt thead, #dtp");
      }
    });
    query("#dtf").addEventListener("click", function (e) {
      var b = e.target.closest("[data-f]");
      if (!b) return;
      this.querySelectorAll("[data-f]").forEach(function (x) {
        x.setAttribute("aria-pressed", x === b);
      });
      f = b.dataset.f;
      pg = 0;
      ContentFirst.smooth(draw, "#dt tbody tr, #dt thead, #dtp");
    });
    draw();
  }), []);
  return (
    <div className="okk" data-okk="DataTable" ref={root}>
      <div style={{ padding: "22px 28px" }}>
        <div
          style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px", flexWrap: "wrap" }}
        >
          <div
            className="m-0 text-[24px]/[28px] font-normal tracking-[-.025em] text-(--ink-strong) [font-feature-settings:normal]"
            style={{ marginRight: "auto" }}
          >
            Members
          </div>
          <div className="flex flex-wrap gap-1.5 mx-0 mt-3 mb-1.5" style={{ margin: "0" }} id="dtf">
            <button
              data-part="filter"
              className="h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
              type="button"
              aria-pressed="true"
              data-f=""
            >
              All
            </button>
            <button
              data-part="filter"
              className="h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
              type="button"
              aria-pressed="false"
              data-f="Active"
            >
              Active
            </button>
            <button
              data-part="filter"
              className="h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
              type="button"
              aria-pressed="false"
              data-f="Trial"
            >
              Trial
            </button>
            <button
              data-part="filter"
              className="h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
              type="button"
              aria-pressed="false"
              data-f="Cancelled"
            >
              Cancelled
            </button>
          </div>
        </div>
        <div className="my-0 -mx-1 py-0 px-1 overflow-x-auto">
          <table
            className="cf-dtable w-full border-collapse text-[14px]/[20px] font-normal text-(--ink) tabular-nums [font-feature-settings:normal] [&_th]:px-3 [&_th]:text-[12px]/[16px] [&_th]:pt-0 [&_th]:pb-2 [&_th]:text-left [&_th]:font-medium [&_th]:text-(--ink-muted) [&_th]:whitespace-nowrap [&_th]:[font-feature-settings:normal] [&_td]:py-0 [&_td]:px-3 [&_td]:h-12 [&_td]:shadow-[inset_0_1px_0_var(--line)] [&_td]:whitespace-nowrap [&_tbody_tr]:[transition:background-color_var(--dur-fast)] [&_td:first-child]:pl-1 [&_td:first-child]:w-7 [&_th:first-child]:pl-1 [&_th:first-child]:w-7 max-[480px]:[&_th:nth-child(3)]:hidden max-[480px]:[&_td:nth-child(3)]:hidden [&_tbody_tr:hover]:bg-(--surface-hover) [&&_tbody_tr.is-sel]:bg-(--surface-sunk)"
            id="dt"
          >
            <thead>
              <tr>
                <th>
                  <span
                    className="cf-check flex items-center gap-2 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer normal-nums [&_input]:m-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
                  >
                    <input data-part="select-all" type="checkbox" aria-label="Select all" id="dta" />
                  </span>
                </th>
                <th data-k="0">
                  <button
                    className="inline-flex items-center gap-1 h-7 my-0 -mx-2 py-0 px-2 rounded-[4px] border-0 bg-transparent bg-none text-inherit [font:inherit] cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) [th[aria-sort]_&]:text-(--ink-strong)"
                    data-part="name"
                    type="button"
                  >
                    Name<svg
                      className="opacity-0 [transition:opacity_var(--dur-fast),transform_var(--dur-base)_var(--ease-out)] [th[aria-sort]_&]:opacity-100 [th[aria-sort=descending]_&]:transform-[rotate(180deg)]"
                      viewBox="0 0 24 24"
                      width="13"
                      height="13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 15 6-6 6 6" />
                    </svg>
                  </button>
                </th>
                <th data-k="1">
                  <button
                    className="inline-flex items-center gap-1 h-7 my-0 -mx-2 py-0 px-2 rounded-[4px] border-0 bg-transparent bg-none text-inherit [font:inherit] cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) [th[aria-sort]_&]:text-(--ink-strong)"
                    data-part="city"
                    type="button"
                  >
                    City<svg
                      className="opacity-0 [transition:opacity_var(--dur-fast),transform_var(--dur-base)_var(--ease-out)] [th[aria-sort]_&]:opacity-100 [th[aria-sort=descending]_&]:transform-[rotate(180deg)]"
                      viewBox="0 0 24 24"
                      width="13"
                      height="13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 15 6-6 6 6" />
                    </svg>
                  </button>
                </th>
                <th>Status</th>
                <th data-k="3" className="r [&&]:text-right">
                  <button
                    className="inline-flex flex-row-reverse items-center gap-1 h-7 my-0 -mx-2 py-0 px-2 rounded-[4px] border-0 bg-transparent bg-none text-inherit [font:inherit] cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) [th[aria-sort]_&]:text-(--ink-strong)"
                    data-part="classes"
                    type="button"
                  >
                    Classes<svg
                      className="opacity-0 [transition:opacity_var(--dur-fast),transform_var(--dur-base)_var(--ease-out)] [th[aria-sort]_&]:opacity-100 [th[aria-sort=descending]_&]:transform-[rotate(180deg)]"
                      viewBox="0 0 24 24"
                      width="13"
                      height="13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 15 6-6 6 6" />
                    </svg>
                  </button>
                </th>
                <th data-k="4" className="r [&&]:text-right" aria-sort="descending">
                  <button
                    className="inline-flex flex-row-reverse items-center gap-1 h-7 my-0 -mx-2 py-0 px-2 rounded-[4px] border-0 bg-transparent bg-none text-inherit [font:inherit] cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) [th[aria-sort]_&]:text-(--ink-strong)"
                    data-part="revenue"
                    type="button"
                  >
                    Revenue<svg
                      className="opacity-0 [transition:opacity_var(--dur-fast),transform_var(--dur-base)_var(--ease-out)] [th[aria-sort]_&]:opacity-100 [th[aria-sort=descending]_&]:transform-[rotate(180deg)]"
                      viewBox="0 0 24 24"
                      width="13"
                      height="13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 15 6-6 6 6" />
                    </svg>
                  </button>
                </th>
                <th data-k="5">
                  <button
                    className="inline-flex items-center gap-1 h-7 my-0 -mx-2 py-0 px-2 rounded-[4px] border-0 bg-transparent bg-none text-inherit [font:inherit] cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) [th[aria-sort]_&]:text-(--ink-strong)"
                    data-part="latest"
                    type="button"
                  >
                    Latest<svg
                      className="opacity-0 [transition:opacity_var(--dur-fast),transform_var(--dur-base)_var(--ease-out)] [th[aria-sort]_&]:opacity-100 [th[aria-sort=descending]_&]:transform-[rotate(180deg)]"
                      viewBox="0 0 24 24"
                      width="13"
                      height="13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 15 6-6 6 6" />
                    </svg>
                  </button>
                </th>
              </tr>
            </thead>
            <tbody />
          </table>
        </div>
        <div
          className="flex items-center gap-1 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          id="dtp"
          style={{ marginTop: "10px" }}
        >
          <span className="cf-pager-info mr-auto tabular-nums [&_b]:font-normal [&_b]:text-(--ink-strong)" />
          <button
            data-part="previous"
            className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
            type="button"
            data-tip="Previous"
            aria-label="Previous"
            data-m="-1"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m14 6-6 6 6 6" />
            </svg>
          </button>
          <button
            data-part="next"
            className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
            type="button"
            data-tip="Next"
            data-tip-align="end"
            aria-label="Next"
            data-m="1"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m10 6 6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
