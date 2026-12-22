// @ts-nocheck
"use client";
/* Profile from Okkernoot, https://okkernoot.dev/lib/#/c/Profile. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Profile.css";

export function Profile() {
  return (
    <div className="okk">
      <div
        className="cf-col"
        style={{ gap: "4px", width: "100%", maxWidth: "300px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-profile">
          <span className="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" /></span>
          <div>
            <div className="cf-profile__name">Nora</div>
            <div className="cf-profile__mail">nora@studionorth.com</div>
          </div>
          <span className="cf-tag">Pro</span>
        </div>
        <div className="cf-profile">
          <span className="cf-av cf-av--chrome" />
          <div>
            <div className="cf-profile__name">Guest</div>
            <div className="cf-profile__mail">Not signed in</div>
          </div>
        </div>
        <div className="cf-profile">
          <span className="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt="" /></span>
          <div>
            <div className="cf-profile__name">Studio account</div>
            <div className="cf-profile__mail">team@studionorth.com</div>
          </div>
        </div>
      </div>
    </div>
  );
}
