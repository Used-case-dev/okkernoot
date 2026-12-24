// @ts-nocheck
"use client";
/* Changelog from Okkernoot, https://okkernoot.dev/lib/#/c/Changelog. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Changelog.css";

export function Changelog() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll('a[href="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="Changelog" ref={root}>
      <div className="cf-sec" style={{ paddingTop: "32px" }}>
        <div className="cf-sec__h">
          <div className="cf-title">New</div>
          <a
            data-part="follow-by-mail"
            className="cf-link"
            href="#"
            style={{ fontSize: "14px" }}
            data-do="press"
          >
            Follow by mail
          </a>
        </div>
        <div className="cf-clog">
          <div className="cf-clog__e">
            <div className="cf-clog__d">December 18, 2026<span className="cf-mono">2.4</span></div>
            <div>
              <h3>Waiting list for full classes</h3>
              <p>When a class is full, members can join the waiting list. If someone cancels, the first one gets the place and a mail.</p>
              <img src="https://okkernoot.dev/lib/media/photos/sun-woman.jpg" alt="" />
              <ul>
                <li><span className="cf-tag cf-tag--blue">New</span>Waiting list per class, with a limit you set yourself</li>
                <li><span className="cf-tag cf-tag--green">Better</span>The schedule loads twice as fast on a phone</li>
              </ul>
            </div>
          </div>
          <div className="cf-clog__e">
            <div className="cf-clog__d">December 2, 2026<span className="cf-mono">2.3</span></div>
            <div>
              <h3>Extend class cards in the app</h3>
              <p>Members extend their own card. A week before it ends they get a reminder.</p>
              <ul>
                <li><span className="cf-tag cf-tag--blue">New</span>Reminder a week before the end</li>
                <li><span className="cf-tag">Solved</span>Dates in the wrong language in the confirmation mail</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
