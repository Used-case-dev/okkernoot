// @ts-nocheck
"use client";
/* Faq from Okkernoot, https://okkernoot.dev/lib/#/c/Faq. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Faq.css";

export function Faq() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var l = query("#x-fq .x-fq__l"); [["Can I move my customers over?", "Yes. Send us the list you have now, a photo of a notebook is fine too. We put it in for you and you check it the next day."], ["What if I stop?", "You press stop and it ends that month. Your list stays yours: you download it as one file."], ["Do my customers need an account?", "No. They get a link, pick a time and that is it."], ["Does it work without internet?", "Reading works, changing waits. As soon as you are back online it catches up by itself."], ["Who can see my numbers?", "You and the people you name. We only look when you ask us to, and you see it when we do."]].forEach(function (x, i) { var d = document.createElement("div"); d.innerHTML = '<button data-part=question type="button" aria-expanded="' + !i + '">' + x[0] + "</button><div><p>" + x[1] + "</p></div>"; if (!i) d.className = "on"; d.firstChild.onclick = function () { var o = !d.classList.contains("on"); [].forEach.call(l.children, function (k) { var y = o && k === d; k.classList.toggle("on", y); k.firstChild.setAttribute("aria-expanded", y); }); }; l.append(d); });
  }), []);
  return (
    <div className="okk" data-okk="Faq" ref={root}>
      <section className="x-fq" id="x-fq">
        <div>
          <h2>What people ask before they start</h2>
          <a data-part="ask" className="x-fq__p" href="#">
            <img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" />
            <span><b>Ask Sanne</b>Answers within ten minutes, until six</span>
          </a>
        </div>
        <div className="x-fq__l" />
      </section>
    </div>
  );
}
