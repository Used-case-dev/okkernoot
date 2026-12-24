// @ts-nocheck
"use client";
/* SortableList from Okkernoot, https://okkernoot.dev/lib/#/c/SortableList. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./SortableList.css";

export function SortableList() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var I = [
        ["Schedule", "8 classes this week"],
        ["Book a class", ""],
        ["Class card", "$120 for 10"],
        ["Teachers", "4"],
        ["Contact", ""],
      ],
      L = query("#sl");
    var H =
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/></svg>';
    L.innerHTML = I.map(function (x) {
      return (
        '<div class="cf-sortitem"><button data-part=move class="cf-sortitem__h" type="button" aria-label="' +
        x[0] +
        ' move">' +
        H +
        '</button><span class="cf-sortitem__n"></span><span>' +
        x[0] +
        "</span><small>" +
        x[1] +
        "</small></div>"
      );
    }).join("");
    function nums() {
      L.querySelectorAll(".cf-sortitem__n").forEach(function (n, i) {
        n.textContent = i + 1;
      });
    }
    function flip(fn) {
      var its = [].slice.call(L.children),
        r0 = its.map(function (x) {
          return x.getBoundingClientRect().top;
        });
      fn();
      its.forEach(function (x, i) {
        if (x.classList.contains("is-drag")) return;
        var d = r0[i] - x.getBoundingClientRect().top;
        if (!d) return;
        x.style.transition = "none";
        x.style.transform = "translateY(" + d + "px)";
        x.offsetWidth;
        x.style.transition = "transform 260ms var(--ease-out)";
        x.style.transform = "";
      });
      nums();
    }
    L.addEventListener("pointerdown", function (e) {
      var h = e.target.closest(".cf-sortitem__h");
      if (!h) return;
      var it = h.parentNode,
        y0 = e.clientY,
        top0 = it.offsetTop;
      h.setPointerCapture(e.pointerId);
      it.classList.add("is-drag");
      function mv(ev) {
        var dy = ev.clientY - y0;
        it.style.transform = "translateY(" + dy + "px)";
        var mid = top0 + dy + it.offsetHeight / 2,
          sib = [].slice.call(L.children).filter(function (x) {
            return x !== it;
          });
        var tgt = sib
          .filter(function (x) {
            return x.offsetTop + x.offsetHeight / 2 < mid;
          })
          .pop();
        var want = tgt ? tgt.nextElementSibling : L.firstElementChild;
        if ((want !== it && want !== it.nextElementSibling) || (!tgt && L.firstElementChild !== it)) {
          var before = it.offsetTop;
          flip(function () {
            L.insertBefore(it, tgt ? tgt.nextElementSibling : L.firstElementChild);
          });
          y0 += it.offsetTop - before;
          top0 = it.offsetTop;
          it.style.transform = "translateY(" + (ev.clientY - y0) + "px)";
        }
      }
      function up() {
        h.removeEventListener("pointermove", mv);
        h.removeEventListener("pointerup", up);
        it.style.transition = "transform 200ms var(--ease-out)";
        it.style.transform = "";
        setTimeout(function () {
          it.classList.remove("is-drag");
          it.style.transition = "";
        }, 200);
      }
      h.addEventListener("pointermove", mv);
      h.addEventListener("pointerup", up);
    });
    L.addEventListener("keydown", function (e) {
      var h = e.target.closest(".cf-sortitem__h");
      if (!h) return;
      var it = h.parentNode;
      if (e.key === "ArrowUp" && it.previousElementSibling) {
        e.preventDefault();
        flip(function () {
          L.insertBefore(it, it.previousElementSibling);
        });
        h.focus();
      }
      if (e.key === "ArrowDown" && it.nextElementSibling) {
        e.preventDefault();
        flip(function () {
          L.insertBefore(it.nextElementSibling, it);
        });
        h.focus();
      }
    });
    nums();
  }), []);
  return (
    <div className="okk" data-okk="SortableList" ref={root}>
      <div
        style={{ padding: "22px 28px", width: "100%", maxWidth: "496px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-h2" style={{ marginBottom: "4px" }}>Order in the menu</div>
        <p className="cf-item__s" style={{ margin: "0 0 14px" }}>Drag by the handle.</p>
        <div className="cf-sortlist" id="sl" />
      </div>
    </div>
  );
}
