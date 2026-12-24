// @ts-nocheck
"use client";
/* LinkPreview from Okkernoot, https://okkernoot.dev/lib/#/c/LinkPreview. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./LinkPreview.css";

export function LinkPreview() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#lp"),
      t = w.querySelector("textarea"),
      c = w.querySelector(".cf-lkp__c"),
      d = c.firstElementChild,
      pb = w.querySelector("[data-p]"),
      L = {
        "canal.house/loft": ["canal-house", "Loft on the canal, two people", "From $140 a night, close to the station"],
        "dune.house/west": ["dune-house", "House behind the dunes", "Six people, ten minutes to the sea"],
      },
      K = Object.keys(L),
      n = 0,
      cur = "",
      no = {},
      tm;
    function look() {
      var m = t.value.match(/[a-z0-9-]+\.[a-z]{2,}\/[a-z0-9-]*/gi),
        u = m && m[m.length - 1];
      if (!u || no[u]) {
        cur = "";
        c.classList.remove("on");
        return;
      }
      if (u === cur) return;
      cur = u;
      clearTimeout(tm);
      d.innerHTML = '<div class="cf-lkp__k"><u></u><div><b>' + u.split("/")[0] + "</b>Looking</div></div>";
      c.classList.add("on");
      tm = setTimeout(function () {
        var x = L[u] || ["fjord", u.split("/")[0], "A page without its own picture"];
        d.innerHTML =
          '<div class="cf-lkp__k"><img src="https://okkernoot.dev/lib/media/photos/' +
          x[0] +
          '.jpg" alt=""><div><b>' +
          x[1] +
          "</b>" +
          x[2] +
          '</div><button data-part=take-card-away type="button" aria-label="Take the card away"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button></div>';
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
          d.querySelector("img").animate(
            [
              { opacity: 0, filter: "blur(14px)" },
              { opacity: 1, filter: "none" },
            ],
            { duration: 520 },
          );
      }, 900);
    }
    t.oninput = look;
    pb.onclick = function () {
      var u = K[n++ % 2];
      t.value = t.value.replace(/\s*[a-z0-9-]+\.[a-z]{2,}\/[a-z0-9-]*\s*/gi, " ").trimEnd() + " " + u;
      delete no[u];
      look();
      t.focus();
    };
    c.onclick = function (e) {
      if (e.target.closest("button")) {
        no[cur] = 1;
        look();
        t.focus();
      }
    };
    setTimeout(function () {
      if (!cur && !n) pb.click();
    }, 900);
  }), []);
  return (
    <div className="okk" data-okk="LinkPreview" ref={root}>
      <div className="cf-lkp" id="lp">
        <div className="cf-lkp__b">
          <textarea data-part="message" aria-label="Message" defaultValue={"Look at this house, for the summer? "} />
          <div className="cf-lkp__c"><div /></div>
          <div className="cf-lkp__f">
            <button
              data-part="paste-link"
              className="cf-b cf-b--soft cf-b--s"
              type="button"
              data-p=""
              style={{ marginRight: "auto" }}
            >
              Paste a link
            </button>
            <button
              data-part="send"
              className="cf-b cf-b--main cf-b--i"
              type="button"
              aria-label="Send"
              data-do="toast:Sent"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 19V5M6 11l6-6 6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
