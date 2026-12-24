// @ts-nocheck
"use client";
/* ResizablePanels from Okkernoot, https://okkernoot.dev/lib/#/c/ResizablePanels. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ResizablePanels.css";

export function ResizablePanels() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var rz = query("#rz"),
      P = rz.querySelectorAll(".cf-resize__p"),
      H = rz.querySelectorAll(".cf-resize__h"),
      base = [220, 340],
      /* On a phone the panels stand under each other and the line moves up and down. */
      tall = matchMedia("(max-width: 480px)"),
      MIN = 150;
    function size(p) {
      return tall.matches ? p.offsetHeight : p.offsetWidth;
    }
    function setW(i, w) {
      var other = i === 0 ? size(P[2]) : size(P[0]),
        max = (tall.matches ? rz.clientHeight : rz.clientWidth) - other - MIN - 20;
      w = Math.max(MIN, Math.min(max, w));
      P[i === 0 ? 0 : 2].style.flexBasis = w + "px";
    }
    H.forEach(function (h, k) {
      var x0 = 0,
        w0 = 0;
      h.addEventListener("pointerdown", function (e) {
        h.setPointerCapture(e.pointerId);
        h.classList.add("is-drag");
        x0 = tall.matches ? e.clientY : e.clientX;
        w0 = size(k === 0 ? P[0] : P[2]);
      });
      h.addEventListener("pointermove", function (e) {
        if (!h.classList.contains("is-drag")) return;
        var dx = (tall.matches ? e.clientY : e.clientX) - x0;
        setW(k === 0 ? 0 : 2, k === 0 ? w0 + dx : w0 - dx);
      });
      h.addEventListener("pointerup", function () {
        h.classList.remove("is-drag");
      });
      h.addEventListener("dblclick", function () {
        P[0].style.flexBasis = base[0] + "px";
        P[2].style.flexBasis = base[1] + "px";
      });
      h.addEventListener("keydown", function (e) {
        var t = k === 0 ? P[0] : P[2],
          d = /Right|Down/.test(e.key) ? 16 : /Left|Up/.test(e.key) ? -16 : 0;
        if (!d) return;
        e.preventDefault();
        setW(k === 0 ? 0 : 2, size(t) + (k === 0 ? d : -d));
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="ResizablePanels" ref={root}>
      <div className="cf-resizebox" style={{ padding: "20px", height: "420px" }}>
        <div className="cf-resize" id="rz">
          <div className="cf-resize__p" style={{ flexBasis: "220px" }}>
            <div className="cf-meta" style={{ marginBottom: "10px" }}>Files</div>
            <div className="cf-ftree">
              <span>light-room</span>
              <span className="in">app</span>
              <span className="in2 on">schedule.md</span>
              <span className="in2">members.md</span>
              <span className="in">design</span>
              <span className="in2">content-first.css</span>
              <span className="in">docs</span>
              <span className="in2">design.md</span>
            </div>
          </div>
          <div
            className="cf-resize__h"
            data-part="edge"
            data-drag=""
            role="separator"
            aria-orientation="vertical"
            tabIndex={0}
            aria-label="Change width"
          />
          <div className="cf-resize__p" style={{ flex: "1 1 0" }}>
            <div className="cf-meta" style={{ marginBottom: "10px" }}>schedule.md</div>
            <pre
              style={{ margin: "0", font: "400 13px/22px var(--font-mono)", color: "var(--ink)", whiteSpace: "pre-wrap" }}
            >{"# Schedule January\n\n- di 07:30 Vinyasa flow, Sanne\n- di 19:00 Yin yoga, Lina\n- wo 09:00 Hatha for beginners\n- do 18:30 Meditation, 30 min"}</pre>
          </div>
          <div
            className="cf-resize__h"
            data-part="edge"
            data-drag=""
            role="separator"
            aria-orientation="vertical"
            tabIndex={0}
            aria-label="Change width"
          />
          <div className="cf-resize__p cf-resize__p--raised" style={{ flexBasis: "340px" }}>
            <div className="cf-meta" style={{ marginBottom: "10px" }}>Example</div>
            <div className="cf-h1" style={{ marginBottom: "10px" }}>Schedule January</div>
            <div className="cf-rows">
              <div className="cf-item" style={{ minHeight: "44px" }}>
                <div>
                  <div className="cf-item__t">Vinyasa flow</div>
                  <div className="cf-item__s">Tue 07:30, Sanne</div>
                </div>
              </div>
              <div className="cf-item" style={{ minHeight: "44px" }}>
                <div>
                  <div className="cf-item__t">Yin yoga</div>
                  <div className="cf-item__s">Tue 19:00, Lina</div>
                </div>
              </div>
              <div className="cf-item" style={{ minHeight: "44px" }}>
                <div>
                  <div className="cf-item__t">Hatha for beginners</div>
                  <div className="cf-item__s">Wed 09:00</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
