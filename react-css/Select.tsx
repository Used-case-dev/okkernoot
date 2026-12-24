// @ts-nocheck
"use client";
/* Select from Okkernoot, https://okkernoot.dev/lib/#/c/Select. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Select.css";

export function Select() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll, onPage }) => {
    queryAll("[data-select]").forEach(function (dd) {
      var b = dd.querySelector(".cf-select"),
        p = dd.querySelector(".cf-pop"),
        v = b.querySelector("span"),
        opts = [].slice.call(p.querySelectorAll("[role=option]")),
        ai = -1;
      function mark() {
        opts.forEach(function (x, i) {
          x.classList.toggle("is-active", i === ai);
        });
        if (opts[ai]) opts[ai].scrollIntoView({ block: "nearest" });
      }
      function open(o) {
        p.hidden = !o;
        b.setAttribute("aria-expanded", o);
        if (o) {
          ai = opts.findIndex(function (x) {
            return x.getAttribute("aria-selected") === "true";
          });
          mark();
        }
      }
      function pick(o) {
        opts.forEach(function (x) {
          x.setAttribute("aria-selected", x === o);
        });
        v.textContent = o.dataset.v;
        open(false);
        b.focus();
      }
      b.addEventListener("click", function () {
        open(p.hidden);
      });
      p.addEventListener("click", function (e) {
        var o = e.target.closest("[role=option]");
        if (o) pick(o);
      });
      dd.addEventListener("keydown", function (e) {
        if (p.hidden) {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            open(true);
          }
          return;
        }
        if (e.key === "ArrowDown") {
          e.preventDefault();
          ai = Math.min(opts.length - 1, ai + 1);
          mark();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          ai = Math.max(0, ai - 1);
          mark();
        } else if (e.key === "Enter" && opts[ai]) {
          e.preventDefault();
          pick(opts[ai]);
        } else if (e.key === "Escape") {
          open(false);
          b.focus();
        }
      });
      onPage(document, "click", function (e) {
        if (!dd.contains(e.target)) open(false);
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="Select" ref={root}>
      <div
        style={{ padding: "28px", display: "flex", gap: "40px", alignItems: "flex-start", flexWrap: "wrap", width: "100%", maxWidth: "616px", margin: "0 auto", boxSizing: "border-box", minHeight: "262px" }}
      >
        <div className="cf-field" style={{ width: "260px" }}>
          <label id="sl1">Time zone</label>
          <div className="cf-dd" data-select="">
            <button
              data-part="city"
              className="cf-select"
              type="button"
              aria-haspopup="listbox"
              aria-expanded="false"
              aria-labelledby="sl1"
            >
              <span>Amsterdam</span>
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
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div className="cf-pop" role="listbox" hidden>
              <div className="cf-pop__scroll">
                <div className="cf-listbox__g">Europe</div>
                <button
                  data-part="option"
                  className="cf-listbox__o"
                  role="option"
                  aria-selected="false"
                  data-v="Londen"
                >
                  <svg
                    className="ck"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4 10-10" />
                  </svg>London{" "}<small>GMT</small>
                </button>
                <button
                  data-part="option"
                  className="cf-listbox__o"
                  role="option"
                  aria-selected="true"
                  data-v="Amsterdam"
                >
                  <svg
                    className="ck"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4 10-10" />
                  </svg>Amsterdam{" "}<small>CET</small>
                </button>
                <button
                  data-part="option"
                  className="cf-listbox__o"
                  role="option"
                  aria-selected="false"
                  data-v="Berlijn"
                >
                  <svg
                    className="ck"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4 10-10" />
                  </svg>Berlin{" "}<small>CET</small>
                </button>
                <button
                  data-part="option"
                  className="cf-listbox__o"
                  role="option"
                  aria-selected="false"
                  data-v="Helsinki"
                >
                  <svg
                    className="ck"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4 10-10" />
                  </svg>Helsinki{" "}<small>EET</small>
                </button>
                <div className="cf-listbox__g">America</div>
                <button
                  data-part="option"
                  className="cf-listbox__o"
                  role="option"
                  aria-selected="false"
                  data-v="New York"
                >
                  <svg
                    className="ck"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4 10-10" />
                  </svg>New York{" "}<small>EST</small>
                </button>
                <button
                  data-part="option"
                  className="cf-listbox__o"
                  role="option"
                  aria-selected="false"
                  data-v="San Francisco"
                >
                  <svg
                    className="ck"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4 10-10" />
                  </svg>San Francisco{" "}<small>PST</small>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="cf-field" style={{ width: "260px" }}>
          <label id="sl2">Role</label>
          <div className="cf-dd" data-select="">
            <button
              data-part="role"
              className="cf-select"
              type="button"
              aria-haspopup="listbox"
              aria-expanded="true"
              aria-labelledby="sl2"
            >
              <span>Editor</span>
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
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div className="cf-pop" role="listbox">
              <button
                data-part="option"
                className="cf-listbox__o"
                role="option"
                aria-selected="false"
                data-v="Eigenaar"
              >
                <svg
                  className="ck"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4 10-10" />
                </svg>Owner{" "}<small>payments too</small>
              </button>
              <button
                data-part="option"
                className="cf-listbox__o"
                role="option"
                aria-selected="false"
                data-v="Beheerder"
              >
                <svg
                  className="ck"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4 10-10" />
                </svg>Admin{" "}<small>members and settings</small>
              </button>
              <button
                data-part="option"
                className="cf-listbox__o"
                role="option"
                aria-selected="true"
                data-v="Bewerker"
              >
                <svg
                  className="ck"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4 10-10" />
                </svg>Editor{" "}<small>make and change</small>
              </button>
              <button
                data-part="option"
                className="cf-listbox__o"
                role="option"
                aria-selected="false"
                data-v="Lezer"
              >
                <svg
                  className="ck"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4 10-10" />
                </svg>Viewer{" "}<small>only look</small>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
