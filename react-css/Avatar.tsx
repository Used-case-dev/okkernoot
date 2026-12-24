// @ts-nocheck
"use client";
/* Avatar from Okkernoot, https://okkernoot.dev/lib/#/c/Avatar. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Avatar.css";

export function Avatar() {
  return (
    <div className="okk" data-okk="Avatar">
      <div className="cf-shw">
        <div className="cf-shw__r">
          Size{" "}<div>
            <span className="cf-face" style={{ "--s": "28px" }}>
              <img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="Emma" />
            </span>
            <span className="cf-face" style={{ "--s": "40px" }}>
              <img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="Emma" />
            </span>
            <span className="cf-face" style={{ "--s": "56px" }}>
              <img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="Emma" />
            </span>
            <span className="cf-face" style={{ "--s": "84px" }}>
              <img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="Emma" />
            </span>
          </div>
        </div>
        <div className="cf-shw__r">
          Who{" "}<div>
            <span className="cf-face" style={{ "--s": "56px" }}>
              <img src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg" alt="Arjun" />
            </span>
            <span className="cf-face" style={{ "--s": "56px" }} role="img" aria-label="Nora Klein">NK</span>
            <span className="cf-face cf-face--sq" style={{ "--s": "56px" }}>
              <img src="https://okkernoot.dev/lib/media/art/dune.jpg" alt="Studio North" />
            </span>
            <span
              className="cf-face cf-face--sq"
              style={{ "--s": "56px", background: "#111113", color: "#fff" }}
              role="img"
              aria-label="Harbor"
            >
              H
            </span>
          </div>
        </div>
        <div className="cf-shw__r">
          State{" "}<div>
            <span className="cf-face" style={{ "--s": "56px" }}>
              <img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt="Lina, online" />
              <i />
            </span>
            <span className="cf-face" style={{ "--s": "56px" }}>
              <img src="https://okkernoot.dev/lib/media/photos/head-david.jpg" alt="David, busy" />
              <i style={{ "--dot": "var(--danger)" }} />
            </span>
            <span className="cf-face" style={{ "--s": "56px" }}>
              <img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="Sanne, from Slack" />
              <i className="b">
                <img
                  src="https://okkernoot.dev/lib/media/brands-color/slack.svg"
                  width="14"
                  height="14"
                  alt=""
                />
              </i>
            </span>
            <span className="cf-face cf-face--ring" style={{ "--s": "56px", marginLeft: "6px" }}>
              <img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt="Joris, has a new story" />
            </span>
          </div>
        </div>
        <div className="cf-shw__r">
          Together{" "}<div>
            <span className="cf-crowd" style={{ "--s": "48px" }}>
              <span className="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="Emma" /></span>
              <span className="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg" alt="Arjun" /></span>
              <span className="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt="Lina" /></span>
              <span className="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-david.jpg" alt="David" /></span>
              <span className="cf-face">+8</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
