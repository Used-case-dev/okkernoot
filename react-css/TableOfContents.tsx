// @ts-nocheck
"use client";
/* TableOfContents from Okkernoot, https://okkernoot.dev/lib/#/c/TableOfContents. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./TableOfContents.css";

export function TableOfContents() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, byId }) => {
    var art = query("#toca"),
      toc = query("#toc"),
      as = [].slice.call(toc.querySelectorAll("a")),
      hs = as.map(function (a) {
        return byId(a.getAttribute("href").slice(1));
      }),
      bar = toc.querySelector(".cf-toc__bar");
    toc.style.setProperty("--toc-h", as[as.length - 1].offsetTop + as[as.length - 1].offsetHeight - 56 + "px");
    function spy() {
      var y = art.scrollTop + 40,
        cur = 0;
      hs.forEach(function (h, i) {
        if (h.offsetTop - art.offsetTop <= y) cur = i;
      });
      if (art.scrollTop + art.clientHeight >= art.scrollHeight - 4) cur = hs.length - 1;
      as.forEach(function (a, i) {
        a.classList.toggle("is-on", i === cur);
        a.classList.toggle("is-done", i < cur);
      });
      var a = as[cur];
      bar.style.height = a.offsetTop + a.offsetHeight - 56 + "px";
    }
    art.addEventListener("scroll", spy);
    as.forEach(function (a, i) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        art.scrollTop = hs[i].offsetTop - art.offsetTop - 24;
      });
    });
    spy();
  }), []);
  return (
    <div className="okk" data-okk="TableOfContents" ref={root}>
      <div className="cf-tocwrap" style={{ height: "460px" }}>
        <article className="cf-tocwrap__art" id="toca">
          <h2 id="t1">Make an upload link</h2>
          <img
            src="https://okkernoot.dev/lib/media/photos/desk-laptop.jpg"
            alt=""
            style={{ width: "100%", maxWidth: "560px", height: "150px", objectFit: "cover", borderRadius: "14px", display: "block", marginBottom: "12px" }}
          />
          <p>Pick the client and the campaign. The link works for seven days and asks for no account.</p>
          <h2 id="t2">What the client sees</h2>
          <img
            src="https://okkernoot.dev/lib/media/photos/cafe-latte.jpg"
            alt=""
            style={{ width: "100%", maxWidth: "560px", height: "150px", objectFit: "cover", borderRadius: "14px", display: "block", marginBottom: "12px" }}
          />
          <p>A page with your logo, the questions from the brief and a place for images.</p>
          <h2 id="t3">Files and sizes</h2>
          <img
            src="https://okkernoot.dev/lib/media/photos/home-living.jpg"
            alt=""
            style={{ width: "100%", maxWidth: "560px", height: "150px", objectFit: "cover", borderRadius: "14px", display: "block", marginBottom: "12px" }}
          />
          <p>Photos, videos and PDFs up to 2 GB. The sizes 9:16, 4:5 and 1:1 come from the same image.</p>
          <h2 id="t4">Lining up the ads</h2>
          <img
            src="https://okkernoot.dev/lib/media/photos/sun-woman.jpg"
            alt=""
            style={{ width: "100%", maxWidth: "560px", height: "150px", objectFit: "cover", borderRadius: "14px", display: "block", marginBottom: "12px" }}
          />
          <p>The ads wait, paused. You turn them on yourself.</p>
          <h2 id="t5">Cancelling</h2>
          <p>Cancel any month. You can download your files for 30 days after that.</p>
        </article>
        <nav className="cf-toc" id="toc" aria-label="Contents">
          <div className="cf-meta">Contents</div>
          <span className="cf-toc__bar" />
          <a data-part="chapter" href="#t1">Make an upload link</a>
          <a data-part="chapter" href="#t2">What the client sees</a>
          <a data-part="chapter" href="#t3">Files and sizes</a>
          <a data-part="chapter" href="#t4">Lining up the ads</a>
          <a data-part="chapter" href="#t5">Cancelling</a>
        </nav>
      </div>
    </div>
  );
}
