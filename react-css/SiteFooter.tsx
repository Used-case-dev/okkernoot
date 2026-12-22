// @ts-nocheck
"use client";
/* SiteFooter from Okkernoot, https://okkernoot.dev/lib/#/c/SiteFooter. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./SiteFooter.css";

export function SiteFooter() {
  return (
    <div className="okk">
      <footer className="cf-foot">
        <div className="cf-foot__top">
          <div>
            <span className="cf-wordmark" style={{ margin: "0" }}>
              <b>Light Room</b>
              <i />
            </span>
            <p>Yoga on the Oudegracht in Utrecht. Classes every day, from 07:00 to 21:00.</p>
          </div>
          <div>
            <b>Classes</b>
            <a>Schedule</a>
            <a>Class card</a>
            <a>Workshops</a>
            <a>Teachers</a>
          </div>
          <div>
            <b>Studio</b>
            <a>About us</a>
            <a>Contact</a>
            <a>Jobs</a>
          </div>
          <div>
            <b>Help</b>
            <a>Questions</a>
            <a>Cancel</a>
            <a>Accessibility</a>
          </div>
          <div>
            <b>Legal</b>
            <a>Privacy</a>
            <a>Terms</a>
            <a>Cookies</a>
          </div>
        </div>
        <div className="cf-foot__bot">
          <span>Light Room, 2026</span>
          <span>Reg. 12345678</span>
          <div className="cf-foot__soc">
            <a className="cf-ib" data-tip="Instagram" aria-label="Instagram">
              <img src="https://okkernoot.dev/lib/media/brands/instagram.svg" alt="" />
            </a>
            <a className="cf-ib" data-tip="LinkedIn" aria-label="LinkedIn">
              <img src="https://okkernoot.dev/lib/media/brands/linkedin.svg" alt="" />
            </a>
            <a className="cf-ib" data-tip="TikTok" data-tip-align="end" aria-label="TikTok">
              <img src="https://okkernoot.dev/lib/media/brands/tiktok.svg" alt="" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
