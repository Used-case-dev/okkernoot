// @ts-nocheck
"use client";
/* NotificationPrefs from Okkernoot, https://okkernoot.dev/lib/#/c/NotificationPrefs. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./NotificationPrefs.css";

export function NotificationPrefs() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, queryAll }) => {
    queryAll(".cf-toggle").forEach(function (t) {
      t.onclick = function () {
        t.setAttribute("aria-checked", t.getAttribute("aria-checked") !== "true");
      };
    });
    var seg = query("#nps"),
      d = query("#npd"),
      pill = document.createElement("span");
    pill.className = "cf-seg__pill cf-seg__pill--k";
    seg.prepend(pill);
    function place() {
      var on = seg.querySelector('[aria-pressed="true"]');
      pill.style.setProperty("--pil-l", on.offsetLeft + "px");
      pill.style.setProperty("--pil-r", seg.clientWidth - on.offsetLeft - on.offsetWidth + "px");
    }
    seg.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      seg.querySelectorAll("button").forEach(function (x) {
        x.setAttribute("aria-pressed", x === b);
      });
      d.textContent = b.dataset.t;
      place();
    });
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(place);
    place();
  }), []);
  return (
    <div className="okk" data-okk="NotificationPrefs" ref={root}>
      <div
        style={{ padding: "22px 28px", width: "100%", maxWidth: "640px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-h1" style={{ marginBottom: "14px" }}>Notifications</div>
        <table className="cf-notif">
          <tbody>
            <tr>
              <th>When</th>
              <th>Mail</th>
              <th>Phone</th>
              <th>In the app</th>
            </tr>
            <tr>
              <td>A class gets booked</td>
              <td>
                <span className="cf-check"><input data-part="option" type="checkbox" aria-label="Mail" /></span>
              </td>
              <td>
                <span className="cf-check"><input data-part="option" type="checkbox" defaultChecked aria-label="Phone" /></span>
              </td>
              <td>
                <span className="cf-check"><input data-part="option" type="checkbox" defaultChecked aria-label="In the app" /></span>
              </td>
            </tr>
            <tr>
              <td>Someone cancels</td>
              <td>
                <span className="cf-check"><input data-part="option" type="checkbox" defaultChecked aria-label="Mail" /></span>
              </td>
              <td>
                <span className="cf-check"><input data-part="option" type="checkbox" defaultChecked aria-label="Phone" /></span>
              </td>
              <td>
                <span className="cf-check"><input data-part="option" type="checkbox" defaultChecked aria-label="In the app" /></span>
              </td>
            </tr>
            <tr>
              <td>A payment fails</td>
              <td>
                <span className="cf-check"><input data-part="option" type="checkbox" defaultChecked aria-label="Mail" /></span>
              </td>
              <td>
                <span className="cf-check"><input data-part="option" type="checkbox" aria-label="Phone" /></span>
              </td>
              <td>
                <span className="cf-check"><input data-part="option" type="checkbox" defaultChecked aria-label="In the app" /></span>
              </td>
            </tr>
            <tr>
              <td>Someone mentions you</td>
              <td>
                <span className="cf-check"><input data-part="option" type="checkbox" aria-label="Mail" /></span>
              </td>
              <td>
                <span className="cf-check"><input data-part="option" type="checkbox" defaultChecked aria-label="Phone" /></span>
              </td>
              <td>
                <span className="cf-check"><input data-part="option" type="checkbox" defaultChecked aria-label="In the app" /></span>
              </td>
            </tr>
          </tbody>
        </table>
        <div style={{ marginTop: "18px" }}>
          <div className="cf-setrow">
            <div>
              <b>Quiet hours</b>
              <small>No notifications on your phone between 22:00 and 07:00</small>
            </div>
            <button
              data-part="quiet-hours"
              className="cf-toggle"
              type="button"
              role="switch"
              aria-checked="true"
              aria-label="Quiet hours"
            />
          </div>
          <div className="cf-setrow">
            <div>
              <b>Overview by mail</b>
              <small id="npd">Every Monday at 08:00</small>
            </div>
            <div className="cf-seg" role="group" id="nps">
              <button data-part="option" aria-pressed="false" data-t="Every morning at 08:00">Daily</button>
              <button data-part="option" aria-pressed="true" data-t="Every Monday at 08:00">Weekly</button>
              <button data-part="option" aria-pressed="false" data-t="No overview">Off</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
