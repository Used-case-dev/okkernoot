// @ts-nocheck
"use client";
/* InstallTabs from Okkernoot, https://okkernoot.dev/lib/#/c/InstallTabs. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./InstallTabs.css";

export function InstallTabs() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    /* The words that change between the package managers, and the ones that stay. */
    var P = "date-fns", RUN = { npm: ["npm", "install"], pnpm: ["pnpm", "add"], yarn: ["yarn", "add"], bun: ["bun", "add"] }, K = "package-manager", w = query("#it"), t = w.querySelector(".x-it__t"), pill = t.firstChild, code = w.querySelector("code"), copy = w.querySelector(".x-it__c button"), now = "npm";
    try { now = RUN[localStorage.getItem(K)] ? localStorage.getItem(K) : now; } catch (e) { /* private window */ }
    t.insertAdjacentHTML("beforeend", Object.keys(RUN).map(function (k) { return '<button data-part="manager" type="button" role="tab" data-k="' + k + '">' + k + "</button>"; }).join(""));
    code.innerHTML = "<span></span> <span></span> <b>" + P + "</b>"; var S = code.querySelectorAll("span");
    function pick(k, still) {
      now = k; [].forEach.call(t.querySelectorAll("button"), function (b) { var on = b.dataset.k === k; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; if (on) { pill.style.width = b.offsetWidth + "px"; pill.style.transform = "translateX(" + b.offsetLeft + "px)"; } });
      [0, 1].forEach(function (i) { if (S[i].textContent === RUN[k][i]) return; if (still) { S[i].textContent = RUN[k][i]; return; } S[i].className = "w"; setTimeout(function () { S[i].textContent = RUN[k][i]; S[i].className = ""; }, 160); });
      try { localStorage.setItem(K, k); } catch (e) { /* private window */ }
    }
    t.addEventListener("click", function (e) { var b = e.target.closest("[data-k]"); if (b) pick(b.dataset.k); });
    t.addEventListener("keydown", function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], l = Object.keys(RUN); if (!d) return; e.preventDefault(); pick(l[(l.indexOf(now) + d + l.length) % l.length]); t.querySelector('[data-k="' + now + '"]').focus(); });
    copy.addEventListener("click", function () { if (navigator.clipboard) navigator.clipboard.writeText(RUN[now].join(" ") + " " + P).catch(function () {}); copy.classList.add("ok"); copy.setAttribute("data-tip", "Copied"); clearTimeout(copy.t); copy.t = setTimeout(function () { copy.classList.remove("ok"); copy.setAttribute("data-tip", "Copy"); }, 1600); });
    pick(now, true); onPage(window, "resize", function () { pick(now, true); }); if (document.fonts) document.fonts.ready.then(function () { pick(now, true); });
  }), []);
  return (
    <div className="okk" data-okk="InstallTabs" ref={root}>
      <div className="x-it" id="it">
        <div className="x-it__t" role="tablist" aria-label="Package manager"><i /></div>
        <div className="x-it__c">
          <code tabIndex={0} role="tabpanel" />
          <button
            data-part="copy"
            type="button"
            data-tip="Copy"
            data-tip-align="end"
            aria-label="Copy the command"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="8" y="8" width="12" height="12" rx="3" />
              <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
