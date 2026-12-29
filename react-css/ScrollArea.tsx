// @ts-nocheck
"use client";
/* ScrollArea from Okkernoot, https://okkernoot.dev/lib/#/c/ScrollArea. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ScrollArea.css";

export function ScrollArea() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#x-sa"), v = w.querySelector(".x-sa__v"), bar = w.querySelector(".x-sa__b"), k = bar.firstChild, ul = w.querySelector("ul"), hide, from = null, now = new Date();
    ["Pacific/Honolulu", "America/Anchorage", "America/Los_Angeles", "America/Denver", "America/Chicago", "America/New_York", "America/Sao_Paulo", "Atlantic/Azores", "Europe/Lisbon", "Europe/London", "Europe/Amsterdam", "Europe/Athens", "Europe/Istanbul", "Africa/Cairo", "Africa/Nairobi", "Asia/Dubai", "Asia/Karachi", "Asia/Kolkata", "Asia/Bangkok", "Asia/Singapore", "Asia/Tokyo", "Australia/Sydney", "Pacific/Auckland"].forEach(function (z) { var li = document.createElement("li"), s = document.createElement("span"); s.textContent = now.toLocaleTimeString("en-GB", { timeZone: z, hour: "2-digit", minute: "2-digit" }); li.append(z.split("/")[1].replace("_", " "), s); ul.append(li); });
    function draw() { var h = v.clientHeight, all = v.scrollHeight, room = bar.clientHeight, size = Math.max(32, room * h / all), max = all - h, t = v.scrollTop; bar.hidden = max < 1; k.style.height = size + "px"; k.style.transform = "translateY(" + (max > 0 ? t / max * (room - size) : 0) + "px)"; v.style.setProperty("--a", Math.min(32, Math.max(0, t)) + "px"); v.style.setProperty("--b", Math.min(32, Math.max(0, max - t)) + "px"); }
    v.addEventListener("scroll", function () { draw(); bar.classList.add("on"); clearTimeout(hide); hide = setTimeout(function () { bar.classList.remove("on"); }, 900); }, { passive: true });
    /* Press the bar itself to jump there, drag the thumb to scroll. */
    bar.onpointerdown = function (e) { if (e.button) return; e.preventDefault(); var room = bar.clientHeight - k.offsetHeight, max = v.scrollHeight - v.clientHeight; if (e.target !== k) v.scrollTop = (e.clientY - bar.getBoundingClientRect().top - k.offsetHeight / 2) / room * max; from = [e.clientY, v.scrollTop]; bar.setPointerCapture(e.pointerId); bar.classList.add("drag"); };
    bar.onpointermove = function (e) { if (from) v.scrollTop = from[1] + (e.clientY - from[0]) / (bar.clientHeight - k.offsetHeight) * (v.scrollHeight - v.clientHeight); };
    bar.onpointerup = bar.onpointercancel = function () { from = null; bar.classList.remove("drag"); };
    new ResizeObserver(draw).observe(v); draw();
  }), []);
  return (
    <div className="okk" data-okk="ScrollArea" ref={root}>
      <div className="x-sa" id="x-sa">
        <h2 id="x-sa-h">Time zone</h2>
        <div className="x-sa__w">
          <div className="x-sa__v" tabIndex={0} role="region" aria-labelledby="x-sa-h"><ul /></div>
          <div className="x-sa__b" aria-hidden="true"><i /></div>
        </div>
      </div>
    </div>
  );
}
