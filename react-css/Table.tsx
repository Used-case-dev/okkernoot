// @ts-nocheck
"use client";
/* Table from Okkernoot, https://okkernoot.dev/lib/#/c/Table. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Table.css";

export function Table() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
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
      var e = t.querySelector(".cf-table__empty");
      if (!n && !e) {
        e = t.tBodies[0].insertRow();
        e.className = "cf-table__empty";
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
          <h2 className="cf-h2" style={{ marginRight: "auto" }}>Customers</h2>
          <label className="cf-search" style={{ width: "200px" }}>
            <svg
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
              className="cf-input"
              aria-label="Search"
              placeholder="Search"
              style={{ height: "32px" }}
            />
          </label>
          <button data-part="filter" className="cf-ib" data-tip="Filter" aria-label="Filter">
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
            className="cf-ib"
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
        <div className="cf-tablewrap">
          <table className="cf-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Plan</th>
                <th>Status</th>
                <th className="num">Revenue</th>
                <th className="num">Since</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="cf-who">
                    <span className="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" /></span>
                    <div>Nora{" "}<div style={{ fontSize: "12.5px", color: "var(--ink-muted)" }}>nora@studionorth.com</div></div>
                  </div>
                </td>
                <td>Pro</td>
                <td><span className="cf-tag cf-tag--dot cf-tag--green">Active</span></td>
                <td className="num">$29</td>
                <td className="num" style={{ color: "var(--ink-muted)" }}>Dec 1</td>
              </tr>
              <tr>
                <td>
                  <div className="cf-who">
                    <span className="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" /></span>
                    <div>Studio{" "}<div style={{ fontSize: "12.5px", color: "var(--ink-muted)" }}>team@studionorth.com</div></div>
                  </div>
                </td>
                <td>Team</td>
                <td><span className="cf-tag cf-tag--dot cf-tag--blue">Trial</span></td>
                <td className="num">$0</td>
                <td className="num" style={{ color: "var(--ink-muted)" }}>Nov 28</td>
              </tr>
              <tr>
                <td>
                  <div className="cf-who">
                    <span className="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" /></span>
                    <div>Mila de Vries{" "}<div style={{ fontSize: "12.5px", color: "var(--ink-muted)" }}>mila@example.com</div></div>
                  </div>
                </td>
                <td>Pro</td>
                <td><span className="cf-tag cf-tag--dot cf-tag--green">Active</span></td>
                <td className="num">$29</td>
                <td className="num" style={{ color: "var(--ink-muted)" }}>Nov 27</td>
              </tr>
              <tr>
                <td>
                  <div className="cf-who">
                    <span className="cf-av cf-av--sm cf-av--chrome" />
                    <div>Guest{" "}<div style={{ fontSize: "12.5px", color: "var(--ink-muted)" }}>no mail</div></div>
                  </div>
                </td>
                <td>Free</td>
                <td><span className="cf-tag cf-tag--dot">Invited</span></td>
                <td className="num">$0</td>
                <td className="num" style={{ color: "var(--ink-muted)" }}>Nov 25</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
