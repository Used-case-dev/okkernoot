// @ts-nocheck
"use client";
/* AmountKeypad from Okkernoot, https://okkernoot.dev/lib/#/c/AmountKeypad. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./AmountKeypad.css";

export function AmountKeypad() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var w = query("#ak"),
      a = w.querySelector(".cf-topup__a"),
      k = w.querySelector(".cf-topup__k"),
      n = w.querySelector("[data-n]"),
      v = "25",
      s = w.querySelector(".cf-s2c"),
      b = s.querySelector("button"),
      pn = w.querySelector(".cf-paid__n"),
      bal = 1284.5,
      x = 0,
      d = null,
      busy = 0;
    function show(add) {
      a.classList.toggle("is-0", !v);
      var t = "$" + (v || "0"),
        h = "";
      for (var i = 0; i < t.length; i++)
        h += "<span" + (add && i === t.length - 1 ? "" : ' style="animation:none"') + ">" + t[i] + "</span>";
      a.innerHTML = h;
    }
    function no(t) {
      a.classList.remove("is-no");
      a.offsetWidth;
      a.classList.add("is-no");
      n.textContent = t;
      n.style.color = "#ff7b72";
      setTimeout(function () {
        n.textContent = "Arrives right away";
        n.style.color = "";
      }, 1800);
    }
    function key(c) {
      if (busy) return;
      if (c === "<") {
        v = v.slice(0, -1);
        return show();
      }
      if (c === ".") {
        if (v.indexOf(".") > -1) return;
        v = (v || "0") + ".";
      } else {
        if (/\.\d\d$/.test(v)) return no("Two digits behind the dot");
        if (parseFloat(v + c) > 2000) return no("At most $2,000 at once");
        v = v === "0" ? c : v + c;
      }
      show(true);
    }
    "1 2 3 4 5 6 7 8 9 . 0 <".split(" ").forEach(function (c) {
      var q = document.createElement("button"); q.dataset.part = "delete";
      q.type = "button";
      if (c === "<") {
        q.setAttribute("aria-label", "Delete");
        q.innerHTML =
          '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h10a1.500 1.500 0 0 1 1.500 1.500v9A1.500 1.500 0 0 1 19 18H9l-5.500-6zM12 9.800l4.500 4.500M16.500 9.800 12 14.300"/></svg>';
      } else q.textContent = c;
      q.onclick = function () {
        key(c);
      };
      k.appendChild(q);
    });
    onPage(document, "keydown", function (e) {
      if (/^[0-9.]$/.test(e.key)) key(e.key);
      if (e.key === "Backspace") key("<");
    });
    function max() {
      return s.clientWidth - b.offsetWidth - 8;
    }
    function put(q) {
      x = Math.max(0, Math.min(max(), q));
      s.style.setProperty("--x", x + "px");
      s.style.setProperty("--p", x / max());
    }
    function back() {
      s.classList.add("is-back");
      put(0);
    }
    function pay() {
      if (!(parseFloat(v) > 0)) {
        back();
        return no("Type an amount first");
      }
      busy = 1;
      put(max());
      w.classList.add("is-pay");
      setTimeout(function () {
        w.classList.add("is-paid");
        var to = bal + parseFloat(v),
          f = bal,
          t0 = performance.now();
        bal = to;
        (function go(t) {
          var p = Math.min(1, (t - t0) / 1300),
            e = 1 - Math.pow(1 - p, 4);
          pn.textContent =
            "$" + (f + (to - f) * e).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          if (p < 1) requestAnimationFrame(go);
        })(t0);
      }, 1350);
    }
    b.addEventListener("pointerdown", function (e) {
      if (busy) return;
      s.classList.remove("is-back");
      b.setPointerCapture(e.pointerId);
      d = e.clientX - x;
    });
    b.addEventListener("pointermove", function (e) {
      if (d === null) return;
      put(e.clientX - d);
      if (x > max() * 0.98) {
        d = null;
        pay();
      }
    });
    ["pointerup", "pointercancel"].forEach(function (t) {
      b.addEventListener(t, function () {
        if (d === null) return;
        d = null;
        x > max() * 0.88 ? pay() : back();
      });
    });
    b.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        pay();
      }
    });
    w.querySelector(".cf-paid button").onclick = function () {
      w.classList.remove("is-paid", "is-pay");
      busy = 0;
      v = "";
      show();
      back();
    };
    show();
  }), []);
  return (
    <div className="okk" data-okk="AmountKeypad" ref={root}>
      <div className="cf-mid" style={{ minHeight: "760px" }}>
        <div className="cf-phn cf-phn--k" id="ak">
          <div className="cf-phn__s" aria-hidden="true">
            <span>9:41</span>
            <svg viewBox="0 0 78 13" fill="currentColor">
              <path
                d="M1 8.5h2.600a.8.8 0 0 1 .8.8v2.400a.8.8 0 0 1-.8.8H1a.8.8 0 0 1-.8-.8V9.300a.8.8 0 0 1 .8-.8zM6.300 6h2.600a.8.8 0 0 1 .8.8v4.900a.8.8 0 0 1-.8.8H6.300a.8.8 0 0 1-.8-.8V6.800a.8.8 0 0 1 .8-.8zM11.700 3.300h2.600a.8.8 0 0 1 .8.8v7.600a.8.8 0 0 1-.8.8h-2.600a.8.8 0 0 1-.8-.8V4.100a.8.8 0 0 1 .8-.8zM17 .5h2.600a.8.8 0 0 1 .8.8v10.400a.8.8 0 0 1-.8.8H17a.8.8 0 0 1-.8-.8V1.300a.8.8 0 0 1 .8-.8zM34.500 2.600c2.300 0 4.400.9 6 2.400l1.200-1.200A10.300 10.300 0 0 0 34.500.9c-2.800 0-5.300 1.100-7.200 2.900l1.200 1.200c1.600-1.500 3.700-2.400 6-2.400zm0 3.900c1.200 0 2.400.5 3.200 1.300l1.200-1.200a6.300 6.300 0 0 0-8.800 0l1.200 1.200c.8-.8 2-1.300 3.200-1.300zm0 3.900c-.7 0-1.200.3-1.600.7l1.600 1.600 1.600-1.600c-.4-.4-.9-.7-1.600-.7z"
              />
              <rect
                x="50.500"
                y="1"
                width="22"
                height="11"
                rx="3.300"
                fill="none"
                stroke="currentColor"
                opacity=".4"
              />
              <rect x="52" y="2.500" width="19" height="8" rx="2" />
              <path d="M74 4.700v3.600c.8-.3 1.300-1 1.300-1.800s-.5-1.500-1.300-1.800z" opacity=".5" />
            </svg>
          </div>
          <i className="cf-phn__h" aria-hidden="true" />
          <div className="cf-topup">
            <div style={{ textAlign: "center", font: "500 16px/22px var(--font-sans)" }}>Add money</div>
            <div className="cf-topup__a is-0" aria-live="polite" />
            <div style={{ textAlign: "center", color: "rgba(255, 255, 255, 0.5)" }} data-n="">Arrives right away</div>
            <div className="cf-topup__k" />
            <div className="cf-s2c">
              <div className="cf-s2c__f" style={{ background: "#fff" }} />
              <div className="cf-s2c__t">
                <span>Slide to add</span>
                <span />
              </div>
              <button
                data-part="slide-add-money"
                className="cf-s2c__k"
                type="button"
                aria-label="Slide to add the money"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12.5 4.5 4.500L19 7.5" />
                </svg>
              </button>
            </div>
          </div>
          <div className="cf-glowup" />
          <div className="cf-paid">
            <span
              style={{ "--i": "0", font: "500 14px/20px var(--font-sans)", color: "#46d38f", display: "flex", gap: "6px", alignItems: "center" }}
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
                <path d="m5 12.5 4.5 4.500L19 7.5" />
              </svg>Added
            </span>
            <div className="cf-paid__c" style={{ "--i": "1" }}>
              <i />
              <b>North</b>
              <small>4417</small>
            </div>
            <div className="cf-paid__n" style={{ "--i": "2" }} />
            <span style={{ "--i": "3", color: "rgba(255, 255, 255, 0.55)" }}>New balance</span>
            <button data-part="done" type="button" style={{ "--i": "4" }}>Done</button>
          </div>
        </div>
      </div>
    </div>
  );
}
