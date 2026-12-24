// @ts-nocheck
"use client";
/* TagInput from Okkernoot, https://okkernoot.dev/lib/#/c/TagInput. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./TagInput.css";

export function TagInput() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#tgw"),
      i = query("#tgi"),
      s = query("#tgs"),
      tags = ["yoga", "morning class"],
      armed = false;
    var X =
      '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>';
    function draw() {
      w.querySelectorAll(".cf-chipx").forEach(function (c) {
        c.remove();
      });
      tags.forEach(function (t, k) {
        var c = document.createElement("span");
        c.className = "cf-chipx" + (armed && k === tags.length - 1 ? " is-mark" : "");
        c.textContent = t;
        var b = document.createElement("button"); b.dataset.part = "take-away";
        b.type = "button";
        b.setAttribute("aria-label", t + " remove");
        b.innerHTML = X;
        b.onclick = function () {
          tags.splice(k, 1);
          ContentFirst.smooth(draw, "#tgs > *");
        };
        c.appendChild(b);
        w.insertBefore(c, i);
      });
      s.querySelectorAll("button").forEach(function (b) {
        b.hidden = tags.indexOf(b.textContent) > -1;
      });
    }
    function add(t) {
      t = t.trim().toLowerCase().replace(/,$/, "");
      if (t && tags.indexOf(t) < 0) tags.push(t);
      i.value = "";
      armed = false;
      ContentFirst.smooth(draw, "#tgs > *");
    }
    w.addEventListener("click", function () {
      i.focus();
    });
    i.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === ",") {
        e.preventDefault();
        add(i.value);
      } else if (e.key === "Backspace" && !i.value && tags.length) {
        if (armed) {
          tags.pop();
          armed = false;
        } else armed = true;
        ContentFirst.smooth(draw, "#tgs > *");
      } else armed = false;
    });
    s.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (b) add(b.textContent);
    });
    draw();
  }), []);
  return (
    <div className="okk" data-okk="TagInput" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "440px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-field">
          <label htmlFor="tgi">Keywords</label>
          <div className="cf-taginput" id="tgw">
            <input data-part="keywords" id="tgi" placeholder="Type and press Enter" autoComplete="off" />
          </div>
          <div className="cf-suggest" id="tgs">
            Used often{" "}<button data-part="suggestion" className="cf-filter" type="button">beginners</button><button data-part="suggestion" className="cf-filter" type="button">meditation</button><button data-part="suggestion" className="cf-filter" type="button">breathwork</button>
          </div>
        </div>
      </div>
    </div>
  );
}
