// @ts-nocheck
"use client";
/* LegalPage from Okkernoot, https://okkernoot.dev/lib/#/c/LegalPage. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./LegalPage.css";

export function LegalPage() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var w = query("#x-lg"), list = w.querySelector("ol"), parts = [].slice.call(w.querySelectorAll("section")), calm = matchMedia("(prefers-reduced-motion: reduce)"), picked = -1, links;
    parts.forEach(function (s, i) { var li = document.createElement("li"), a = document.createElement("a"); a.href = "#" + s.id; a.dataset.part = "chapter"; a.textContent = s.querySelector("h2").textContent; a.onclick = function () { picked = i; where(); }; li.append(a); list.append(li); });
    links = list.querySelectorAll("a");
    /* The chapter you read is the last one that reached the top. The last ones are too short to get there, so the one you pick stays lit until you scroll yourself. */
    function where() { var n = 0; parts.forEach(function (s, i) { if (s.getBoundingClientRect().top <= 57) n = i; }); if (picked >= 0) n = picked; else if (scrollY && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) n = parts.length - 1; links.forEach(function (a, i) { if (i !== n) return a.removeAttribute("aria-current"); if (!a.hasAttribute("aria-current")) { a.setAttribute("aria-current", "true"); if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: a.offsetLeft - 20, behavior: calm.matches ? "auto" : "smooth" }); } }); }
    onPage(window, "scroll", where, { passive: true }); onPage(window, "resize", where); ["wheel", "touchmove", "keydown"].forEach(function (k) { onPage(window, k, function (e) { if (k !== "keydown" || /^(Arrow|Page|Home|End| )/.test(e.key)) picked = -1; }, { passive: true }); }); where();
    w.querySelector("[data-part=what-changed]").onclick = function () { var on = query("#x-lg-w").classList.toggle("is-open"); this.setAttribute("aria-expanded", on); };
    w.querySelector("[data-part=print]").onclick = function () { print(); };
  }), []);
  return (
    <div className="okk" data-okk="LegalPage" ref={root}>
      <article className="x-lg" id="x-lg">
        <header>
          <h1>Terms</h1>
          <div className="x-lg__m">
            <span>In effect since 1 December 2026</span>
            <button data-part="what-changed" type="button" aria-expanded="false" aria-controls="x-lg-w">What changed</button>
            <button data-part="print" type="button">Print</button>
          </div>
          <div className="x-lg__w" id="x-lg-w">
            <div>
              <p>
                You can stop{" "}<del>before the end of the month</del>{" "}
                <ins>on any day</ins>, and you get back what you did not use. The rest is the same as in March.
              </p>
            </div>
          </div>
        </header>
        <nav aria-label="On this page"><ol /></nav>
        <div className="x-lg__t">
          <section id="account">
            <h2>Your account</h2>
            <b>One person, one account. You keep the password to yourself.</b>
            <p>
              You are 16 or older, or a parent said yes. You are responsible for what happens in your account, unless you told us someone else got in. Tell us the same day and we lock it.
            </p>
          </section>
          <section id="paying">
            <h2>Paying</h2>
            <b>€12 a month, VAT included. You see every change 30 days before it starts.</b>
            <p>
              We charge you each month on the day you started. If a payment fails, we try twice more within ten days and write to you each time. After that your studio becomes read-only. Nothing is deleted.
            </p>
          </section>
          <section id="stopping">
            <h2>Stopping</h2>
            <b>You can stop on any day, and you get back what you did not use.</b>
            <p>
              Stopping takes two clicks, in Settings. Your work stays for 90 days, so you can still take it with you. Then it is gone for good.
            </p>
            <p>Did you sign up less than 14 days ago? Then you get the whole amount back. You don't have to say why.</p>
          </section>
          <section id="work">
            <h2>Your work</h2>
            <b>What you make is yours. We only keep it and show it to the people you choose.</b>
            <p>
              You give us permission to store your files and to make copies for safety. We don't look inside, unless you ask for help or a judge tells us to. We don't train AI on it.
            </p>
          </section>
          <section id="wrong">
            <h2>When it goes wrong</h2>
            <b>Down for more than four hours in a month? That month is free.</b>
            <p>
              We are responsible for damage that is our own fault, up to what you paid in the last twelve months. That limit does not apply if we did it on purpose or were grossly careless.
            </p>
          </section>
          <section id="disagree">
            <h2>If we disagree</h2>
            <b>First we talk. After that a court in Amsterdam decides, under Dutch law.</b>
            <p>
              Write to{" "}<a data-part="mail" href="mailto:hello@studionorth.com">hello@studionorth.com</a>. You get an answer from a person within three working days. As a consumer you can also go to a court in your own country.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
