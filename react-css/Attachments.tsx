// @ts-nocheck
"use client";
/* Attachments from Okkernoot, https://okkernoot.dev/lib/#/c/Attachments. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Attachments.css";

export function Attachments() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ repeat }) => {
    var w = document.currentScript.previousElementSibling, u = w.querySelector("ul"), X = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8"/></svg>';
    /* name, size, kind, color. A photo has the address of its picture as kind. */
    var F = [["kitchen.jpg", "", "https://okkernoot.dev/lib/media/photos/living-room.jpg"], ["terrace.jpg", "", "https://okkernoot.dev/lib/media/photos/table.jpg"], ["Offer, signed.pdf", "1.2 MB", "PDF", "#d2412e"], ["Prices 2027.xlsx", "84 KB", "XLS", "#1f7a4d"], ["Floor plan.zip", "38 MB", "ZIP", "#5a5cd6"]];
    u.innerHTML = F.map(function (f, i) { var x = '<button data-part="remove" type="button" aria-label="Remove ' + f[0] + '">' + X + "</button>"; return f[3] ? '<li style="--c:' + f[3] + '"' + (i === 4 ? ' class="up"' : "") + "><i>" + f[2] + "</i><div><b>" + f[0] + "</b><small>" + f[1] + "</small></div>" + x + "</li>" : '<li class="pic"><img src="' + f[2] + '" alt="' + f[0] + '">' + x + "</li>"; }).join("");
    u.addEventListener("click", function (e) { var b = e.target.closest("button"), l = b && b.closest("li"); if (!l) return; l.classList.add("go"); setTimeout(function () { l.remove(); }, 350); });
    /* The last one is still on its way. Put the real progress of your upload in v. */
    var l = u.lastElementChild, s = l.querySelector("small"), v = 12, t = repeat(function () { v = Math.min(100, v + 2.500); l.style.setProperty("--v", v + "%"); s.textContent = v < 100 ? Math.round(38 * v / 100) + " of 38 MB" : "38 MB"; if (v >= 100) { clearInterval(t); l.classList.remove("up"); } }, 160);
  }), []);
  return (
    <div className="okk" data-okk="Attachments" ref={root}>
      <div className="x-at"><ul aria-label="Attached" /></div>
    </div>
  );
}
