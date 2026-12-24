// @ts-nocheck
"use client";
/* InputGroup from Okkernoot, https://okkernoot.dev/lib/#/c/InputGroup. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./InputGroup.css";

export function InputGroup() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var s = query("#igs");
    s.addEventListener("input", function () {
      s.value = s.value.toLowerCase().replace(/[^a-z0-9-]/g, "");
    });
    var e = query("#ige"),
      b = query("#igb"),
      m = query("#igm");
    b.onclick = function () {
      if (!/^\S+@\S+\.\S+$/.test(e.value)) {
        m.textContent = "Enter a mail address, like name@company.com.";
        e.focus();
        return;
      }
      m.textContent = "Invitation sent to " + e.value + ".";
      e.value = "";
    };
    var c = query("#igc"),
      k = query("#igk"),
      I = c.innerHTML;
    c.onclick = function () {
      try {
        navigator.clipboard.writeText(k.value);
      } catch (x) {}
      c.dataset.tip = "Copied";
      c.classList.add("is-tip");
      c.innerHTML =
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';
      setTimeout(function () {
        c.dataset.tip = "Copy";
        c.classList.remove("is-tip");
        c.innerHTML = I;
      }, 1400);
    };
  }), []);
  return (
    <div className="okk" data-okk="InputGroup" ref={root}>
      <div
        style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "18px", width: "100%", maxWidth: "520px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-field">
          <label htmlFor="igs">Address of your page</label>
          <div className="cf-affix">
            <span>https://</span>
            <input data-part="size" id="igs" defaultValue="lightroom" autoComplete="off" />
            <span>.okkernoot.dev</span>
          </div>
        </div>
        <div className="cf-field">
          <label htmlFor="ige">Invite a colleague</label>
          <div className="cf-affix">
            <input data-part="invite-colleague" id="ige" type="email" placeholder="name@company.com" />
            <button data-part="invite" className="cf-btn cf-btn--soft" type="button" id="igb">Invite</button>
          </div>
          <small id="igm">They get a mail with a link that works for 7 days.</small>
        </div>
        <div className="cf-field">
          <label htmlFor="igk">Public key</label>
          <div className="cf-affix">
            <input
              data-part="public-key"
              id="igk"
              readOnly
              defaultValue="pk_live_51Hx8sQ2eZvKYlo2C"
              style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--ink-muted)" }}
            />
            <button
              data-part="copy"
              className="cf-ib"
              type="button"
              data-tip="Copy"
              data-tip-align="end"
              aria-label="Copy"
              id="igc"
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
                <rect x="8" y="8" width="12" height="12" rx="2.5" />
                <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
