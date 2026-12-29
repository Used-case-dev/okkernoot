// @ts-nocheck
"use client";
/* SharpButtons from Okkernoot, https://okkernoot.dev/lib/#/c/SharpButtons. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./SharpButtons.css";

export function SharpButtons() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage, repeat }) => {
    var w = query("#sb"), pickOne = function (q) { return w.querySelector(q); }, send = pickOne(".send"), bar = send.querySelector("i"), menu = pickOne(".split ul"), more = pickOne("[data-part=export-kind]"), hold = pickOne(".hold"), p = 0, t = 0;
    for (var i = 0; i < 10; i++) { var u = document.createElement("u"); u.style.setProperty("--i", i); bar.appendChild(u); }
    send.onclick = function () { var s = send.querySelector("span"); if (send.classList.contains("is-on")) return; send.classList.add("is-on"); s.textContent = "Sending"; setTimeout(function () { s.textContent = "Sent"; }, 1350); setTimeout(function () { send.classList.remove("is-on"); s.textContent = "Send €1,240.00"; }, 3000); };
    function open(on) { menu.hidden = !on; more.setAttribute("aria-expanded", on); }
    more.onclick = function () { open(menu.hidden); };
    menu.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; pickOne("[data-part=export]").textContent = "Export as " + b.dataset.k; open(false); more.focus(); };
    onPage(document, "click", function (e) { if (!e.target.closest || !e.target.closest(".x-sb .split")) open(false); }); w.addEventListener("keydown", function (e) { if (e.key === "Escape") open(false); });
    pickOne(".seg").onclick = function (e) { var b = e.target.closest("button"); if (b) [].forEach.call(this.children, function (x) { x.setAttribute("aria-checked", x === b); }); };
    pickOne(".cmd").onclick = function () { var s = this.querySelector("span"); if (navigator.clipboard) navigator.clipboard.writeText("npm i @quay/sdk").catch(function () {}); s.textContent = "Copied"; setTimeout(function () { s.textContent = "Copy"; }, 1500); };
    /* Ten steps in a bit over a second. Let go too early and it is empty again; press once more and the card works again. */
    function step() { p++; hold.style.setProperty("--p", p); if (p >= 10) { stop(); hold.classList.add("is-done"); hold.querySelector("span").textContent = "The card is frozen"; } }
    function start(e) { if (e.type === "keydown" && (e.repeat || (e.key !== " " && e.key !== "Enter"))) return; if (hold.classList.contains("is-done")) { hold.classList.remove("is-done"); hold.querySelector("span").textContent = "Hold to freeze the card"; p = 0; hold.style.setProperty("--p", 0); return; } stop(); t = repeat(step, 120); }
    function stop() { clearInterval(t); t = 0; if (p < 10) { p = 0; hold.style.setProperty("--p", 0); } }
    hold.addEventListener("pointerdown", start); hold.addEventListener("keydown", start); ["pointerup", "pointerleave", "pointercancel", "keyup", "blur"].forEach(function (n) { hold.addEventListener(n, stop); });
  }), []);
  return (
    <div className="okk" data-okk="SharpButtons" ref={root}>
      <div className="x-sb" id="sb">
        <div>
          <button className="b go" type="button" data-part="open-an-account">Open an account<i aria-hidden="true"><b /></i></button>
        </div>
        <div>
          <button className="b send" type="button" data-part="send">
            <span aria-live="polite">Send €1,240.00</span>
            <i aria-hidden="true" />
          </button>
        </div>
        <div>
          <div className="split">
            <button className="b b--2" type="button" data-part="export">Export as CSV</button>
            <button
              className="b b--2"
              type="button"
              data-part="export-kind"
              aria-label="Another kind of file"
              aria-expanded="false"
            >
              <svg
                viewBox="0 0 12 12"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M2 4.500l4 4 4-4" />
              </svg>
            </button>
            <ul hidden>
              <li><button type="button" data-part="kind" data-k="CSV">CSV<small>.csv</small></button></li>
              <li><button type="button" data-part="kind" data-k="Excel">Excel<small>.xlsx</small></button></li>
              <li><button type="button" data-part="kind" data-k="PDF">PDF<small>.pdf</small></button></li>
            </ul>
          </div>
        </div>
        <div>
          <div className="seg" role="radiogroup" aria-label="Period">
            <button type="button" role="radio" data-part="period" aria-checked="false">Day</button>
            <button type="button" role="radio" data-part="period" aria-checked="true">Week</button>
            <button type="button" role="radio" data-part="period" aria-checked="false">Month</button>
            <button type="button" role="radio" data-part="period" aria-checked="false">Year</button>
          </div>
        </div>
        <div>
          <button className="cmd" type="button" data-part="copy-command">npm i @quay/sdk<span aria-live="polite">Copy</span></button>
        </div>
        <div>
          <button className="b b--2 hold" type="button" data-part="hold-to-freeze">
            <i aria-hidden="true" />
            <span aria-live="polite">Hold to freeze the card</span>
          </button>
        </div>
      </div>
    </div>
  );
}
