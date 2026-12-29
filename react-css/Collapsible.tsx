// @ts-nocheck
"use client";
/* Collapsible from Okkernoot, https://okkernoot.dev/lib/#/c/Collapsible. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Collapsible.css";

export function Collapsible() {
  return (
    <div className="okk" data-okk="Collapsible">
      <div className="x-cl">
        <details open>
          <summary data-part="order">
            Your order<span>$96</span><svg viewBox="0 0 18 18" aria-hidden="true"><path d="m4.500 7 4.500 4.500L13.500 7" /></svg>
          </summary>
          <dl>
            <dt>Vase, sand</dt>
            <dd>$64</dd>
            <dt>Two cups</dt>
            <dd>$26</dd>
            <dt>Sending it</dt>
            <dd>$6</dd>
            <dt>Together</dt>
            <dd>$96</dd>
          </dl>
        </details>
      </div>
    </div>
  );
}
