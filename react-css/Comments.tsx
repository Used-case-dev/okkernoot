// @ts-nocheck
"use client";
/* Comments from Okkernoot, https://okkernoot.dev/lib/#/c/Comments. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Comments.css";

export function Comments() {
  return (
    <div className="okk">
      <div
        className="cf-col"
        style={{ gap: "0", width: "100%", maxWidth: "520px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-comment">
          <span className="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" /></span>
          <div>
            <div className="cf-comment__who">Mila<time>2 hours ago</time></div>
            <p>Can the titles be a bit thinner? They still feel heavy in the sidebar.</p>
          </div>
        </div>
        <div className="cf-comment">
          <span className="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" /></span>
          <div>
            <div className="cf-comment__who">Nora<time>1 hour ago</time></div>
            <p>It is on 400 now. Have a look at the new version.</p>
          </div>
        </div>
        <div className="cf-reply" style={{ boxShadow: "0 -1px 0 var(--line)", marginTop: "6px" }}>
          <span className="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" /></span>
          <input placeholder="Write a comment" />
        </div>
      </div>
    </div>
  );
}
