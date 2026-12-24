// @ts-nocheck
"use client";
/* TeamSwitcher from Okkernoot, https://okkernoot.dev/lib/#/c/TeamSwitcher. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./TeamSwitcher.css";

export function TeamSwitcher() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var w = query("#ts"),
      b = w.querySelector("button"),
      T = [
        ["Bakery Smith", "bread", "4 people", "3 new"],
        ["Light Room", "head-sanne", "2 people", ""],
        ["Harbor Bikes", "bike-shop", "7 people", "1 new"],
        ["Only me", "firs", "Private", ""],
      ],
      k = 0,
      p = null,
      at = 0;
    function top() {
      b.innerHTML =
        '<img src="https://okkernoot.dev/lib/media/photos/' +
        T[k][1] +
        '.jpg" alt=""><span><b>' +
        T[k][0] +
        "</b>" +
        T[k][2] +
        '</span><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>';
    }
    function mark() {
      [].forEach.call(p.children, function (x, i) {
        x.classList.toggle("at", i === at);
      });
    }
    function open(o, f) {
      if (p) {
        p.remove();
        p = null;
      }
      b.setAttribute("aria-expanded", !!o);
      if (!o) return;
      p = document.createElement("div");
      p.className = "cf-tsw__p";
      p.setAttribute("role", "menu");
      p.innerHTML =
        T.map(function (t, i) {
          return (
            '<button data-part=menu-item type="button" role="menuitem" data-i="' +
            i +
            '"><img src="https://okkernoot.dev/lib/media/photos/' +
            t[1] +
            '.jpg" alt=""><span><b>' +
            t[0] +
            "</b>" +
            (t[3] || t[2]) +
            "</span>" +
            (i === k
              ? '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.500L19 7.5"/></svg>'
              : "<kbd>" + (i + 1) + "</kbd>") +
            "</button>"
          );
        }).join("") +
        '<button data-part=new-company type="button" role="menuitem" data-n><span><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span><span><b>A new company</b></span></button>';
      w.appendChild(p);
      at = k;
      if (f) {
        mark();
        p.children[at].focus();
      }
    }
    function go(i) {
      k = i;
      top();
      open(0);
      b.focus();
    }
    b.onclick = function () {
      open(!p, 1);
    };
    w.addEventListener("click", function (e) {
      var x = e.target.closest(".cf-tsw__p button");
      if (!x) return;
      if ("n" in x.dataset) {
        open(0);
        ContentFirst.toast("What is it called?");
      } else go(+x.dataset.i);
    });
    w.addEventListener("keydown", function (e) {
      if (!p) return;
      if (e.key === "Escape") {
        open(0);
        b.focus();
      } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        at = (at + (e.key === "ArrowDown" ? 1 : -1) + p.children.length) % p.children.length;
        mark();
        p.children[at].focus();
      } else if (/^[1-4]$/.test(e.key)) go(+e.key - 1);
    });
    onPage(document, "pointerdown", function (e) {
      if (p && !w.contains(e.target)) open(0);
    });
    top();
    open(1);
  }), []);
  return (
    <div className="okk" data-okk="TeamSwitcher" ref={root}>
      <div className="cf-tsw" id="ts"><button data-part="open" type="button" aria-haspopup="menu" aria-expanded="true" /></div>
    </div>
  );
}
