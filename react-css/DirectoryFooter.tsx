// @ts-nocheck
"use client";
/* DirectoryFooter from Okkernoot, https://okkernoot.dev/lib/#/c/DirectoryFooter. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./DirectoryFooter.css";

export function DirectoryFooter() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    const D = [
      ["Shop", "Speakers", "Headphones", "Cloth covers", "Gift cards", "Refurbished"],
      ["Service", "My order", "Repairs", "Returns", "Warranty"],
      ["Shops", "Haarlem", "Utrecht", "Ghent", "Book a listen"],
      ["For business", "Cafés and hotels", "Offices", "Become a dealer"],
      ["About noor", "How we make it", "Jobs", "Press", "Contact"],
    ];
    const root = query(".x-df"),
      g = root.querySelector(".x-df__g");
    g.innerHTML = D.map(
      ([t, ...l]) =>
        `<div><h3>${t}<button data-part=group type="button" aria-expanded="false">${t}<svg viewBox="0 0 24 24"><path d="m7 10 5 5 5-5"/></svg></button></h3><div class="x-df__l"><ul>${l.map((x) => `<li><a data-part=link href="#${x.toLowerCase().replace(/[^a-z]+/g, "-")}">${x}</a></li>`).join("")}</ul></div></div>`,
    ).join("");
    /* On a phone the columns are drawers. A closed drawer is skipped by the Tab key. */
    const small = matchMedia("(max-width: 720px)"),
      sync = () =>
        [...g.children].forEach((c) => {
          c.querySelector("ul").inert = small.matches && !c.classList.contains("on");
        });
    g.addEventListener("click", (e) => {
      const b = e.target.closest("button"),
        a = e.target.closest("a");
      if (a) e.preventDefault();
      if (!b) return;
      const c = b.closest("h3").parentNode;
      b.setAttribute("aria-expanded", c.classList.toggle("on"));
      sync();
    });
    small.addEventListener("change", sync);
    sync();
  }), []);
  return (
    <div className="okk" data-okk="DirectoryFooter" ref={root}>
      <footer className="x-df">
        <div>
          <ol className="x-df__n">
            <li>Measured at half volume, with bluetooth on and the light off.</li>
            <li>Delivery before 6 pm counts for orders before 11 pm in the Netherlands and Belgium.</li>
          </ol>
          <div className="x-df__c">
            <b>noor</b><svg viewBox="0 0 24 24"><path d="m10 7 5 5-5 5" /></svg>Speakers<svg viewBox="0 0 24 24">
              <path d="m10 7 5 5-5 5" />
            </svg>Dome
          </div>
          <div className="x-df__g" />
          <div className="x-df__e">
            <span>© 2026 noor, made in Haarlem</span>
            <nav aria-label="Legal">
              <a data-part="privacy" href="#privacy">Privacy</a>
              <a data-part="terms" href="#terms">Terms</a>
              <a data-part="cookies" href="#cookies">Cookies</a>
            </nav>
            <button
              data-part="country"
              type="button"
              data-do="menu:Netherlands, €|Belgium, €|United Kingdom, £|United States, $"
              data-set=""
            >
              <span>Netherlands, €</span>
              <svg viewBox="0 0 24 24"><path d="m8 10 4 4 4-4" /></svg>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
