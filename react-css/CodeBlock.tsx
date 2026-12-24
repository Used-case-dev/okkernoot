// @ts-nocheck
"use client";
/* CodeBlock from Okkernoot, https://okkernoot.dev/lib/#/c/CodeBlock. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./CodeBlock.css";

export function CodeBlock() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var b = query("#cp");
    b.addEventListener("click", function () {
      b.setAttribute("data-tip", "Copied");
      b.classList.add("is-tip");
      setTimeout(function () {
        b.setAttribute("data-tip", "Copy");
        b.classList.remove("is-tip");
      }, 1400);
    });
  }), []);
  return (
    <div className="okk" data-okk="CodeBlock" ref={root}>
      <div
        style={{ padding: "24px", width: "100%", maxWidth: "620px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-code">
          <div className="cf-code__head">
            <span className="cf-code__lang">JavaScript</span>
            <button data-part="copy" className="cf-ib" id="cp" data-tip="Copy" aria-label="Copy">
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
          <pre><span className="l"><span className="c">{"// Load the system on every page"}</span></span><span className="l"><span className="k">{"import"}</span>{" "}<span className="s">{"\"./tokens.css\""}</span>{";"}</span><span className="l"><span className="k">{"import"}</span>{" "}<span className="s">{"\"./bundle.css\""}</span>{";"}</span><span className="l"></span><span className="l"><span className="k">{"const"}</span>{" page = document."}<span className="n">{"querySelector"}</span>{"("}<span className="s">{"\".cf-page\""}</span>{");"}</span><span className="l">{"page.classList."}<span className="n">{"add"}</span>{"("}<span className="s">{"\"cf-stagger\""}</span>{");"}</span></pre>
        </div>
        <p className="cf-sub" style={{ fontSize: "13.5px", marginTop: "14px" }}>
          Inline: put{" "}<code
            style={{ font: "400 13px/20px var(--font-mono)", background: "var(--surface-chip)", borderRadius: "5px", padding: "1px 5px" }}
          >
            cf-stagger
          </code>{" "}on a list.
        </p>
      </div>
    </div>
  );
}
