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
            '"><td><span class="cf-check"><input data-part=option type="checkbox" aria-label="' +
            id +
            ' select" data-id="' +
            id +
            '"' +
            (sel[id] ? " checked" : "") +
            '></span></td><td><span class="who"><span class="cf-av cf-av--sm ' +
            (x[6] ? "" : "cf-av--" + G[D.indexOf(x) % 4]) +
            '">' +
            (x[6] ? '<img src="' + M + x[6] + '" alt="">' : "") +
            "</span>" +
            id +
            '</span></td><td class="muted">' +
            x[1] +
            '</td><td><span class="cf-status cf-status--' +
            TAG[x[2]] +
            '">' +
            x[2] +
            '</span></td><td class="r">' +
            x[3] +
            '</td><td class="r">$' +
            x[4].toLocaleString("en-US") +
            '</td><td class="muted">' +
            ago(x[5]) +
            "</td></tr>"
          );
        })
        .join("");
      P.querySelector(".cf-pager__info").innerHTML = all.length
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
          <div className="cf-h1" style={{ marginRight: "auto" }}>Members</div>
          <div className="cf-filters" style={{ margin: "0" }} id="dtf">
            <button data-part="filter" className="cf-filter" type="button" aria-pressed="true" data-f="">All</button>
            <button
              data-part="filter"
              className="cf-filter"
              type="button"
              aria-pressed="false"
              data-f="Active"
            >
              Active
            </button>
            <button data-part="filter" className="cf-filter" type="button" aria-pressed="false" data-f="Trial">Trial</button>
            <button
              data-part="filter"
              className="cf-filter"
              type="button"
              aria-pressed="false"
              data-f="Cancelled"
            >
              Cancelled
            </button>
          </div>
        </div>
        <div className="cf-dtable-wrap">
          <table className="cf-dtable" id="dt">
            <thead>
              <tr>
                <th>
                  <span className="cf-check"><input data-part="select-all" type="checkbox" aria-label="Select all" id="dta" /></span>
                </th>
                <th data-k="0">
                  <button data-part="name" type="button">
                    Name<svg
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
                  <button data-part="city" type="button">
                    City<svg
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
                <th data-k="3" className="r">
                  <button data-part="classes" type="button">
                    Classes<svg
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
                <th data-k="4" className="r" aria-sort="descending">
                  <button data-part="revenue" type="button">
                    Revenue<svg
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
                  <button data-part="latest" type="button">
                    Latest<svg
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
        <div className="cf-pager" id="dtp" style={{ marginTop: "10px" }}>
          <span className="cf-pager__info" />
          <button
            data-part="previous"
            className="cf-ib"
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
            className="cf-ib"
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
