// @ts-nocheck
"use client";
/* Avatars from Okkernoot, https://okkernoot.dev/lib/#/c/Avatars. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Avatars.css";

export function Avatars() {
  return (
    <div className="okk" data-okk="Avatars">
      <div className="cf-avset">
        <section>
          <h3>Green<span>close, from the front</span></h3>
          <div>
            <img
              src="https://okkernoot.dev/lib/media/avatars/green/1.webp"
              alt="Man with cropped hair, in green"
            />{" "}
            <img
              src="https://okkernoot.dev/lib/media/avatars/green/2.webp"
              alt="Woman with a round afro, in green"
            />{" "}
            <img src="https://okkernoot.dev/lib/media/avatars/green/3.webp" alt="Man with a beard, in green" />{" "}
            <img
              src="https://okkernoot.dev/lib/media/avatars/green/4.webp"
              alt="Woman with a fringe, in green"
            />
          </div>
        </section>
        <section>
          <h3>Purple<span>without a face</span></h3>
          <div>
            <img
              src="https://okkernoot.dev/lib/media/avatars/purple/1.webp"
              alt="Man with a beard and no face, in purple"
            />{" "}
            <img
              src="https://okkernoot.dev/lib/media/avatars/purple/2.webp"
              alt="Woman with an afro and no face, in purple"
            />{" "}
            <img
              src="https://okkernoot.dev/lib/media/avatars/purple/3.webp"
              alt="Man in a hoodie with no face, in purple"
            />{" "}
            <img
              src="https://okkernoot.dev/lib/media/avatars/purple/4.webp"
              alt="Woman with a bun and no face, in purple"
            />
          </div>
        </section>
        <section>
          <h3>Black and red<span>only an edge of light</span></h3>
          <div>
            <img
              src="https://okkernoot.dev/lib/media/avatars/noir/1.webp"
              alt="Woman from the side in the dark, white shirt"
            />{" "}
            <img
              src="https://okkernoot.dev/lib/media/avatars/noir/2.webp"
              alt="Man with a beanie in the dark, white shirt"
            />{" "}
            <img
              src="https://okkernoot.dev/lib/media/avatars/noir/3.webp"
              alt="Woman from the front in the dark, white shirt"
            />{" "}
            <img
              src="https://okkernoot.dev/lib/media/avatars/noir/4.webp"
              alt="Man with glasses in the dark, white shirt"
            />
          </div>
        </section>
        <section>
          <h3>Blurred<span>hard to recognise</span></h3>
          <div>
            <img
              src="https://okkernoot.dev/lib/media/avatars/blur/1.webp"
              alt="Blurred woman with a bun, from the side"
            />{" "}
            <img
              src="https://okkernoot.dev/lib/media/avatars/blur/2.webp"
              alt="Blurred man with a beard, from the side"
            />{" "}
            <img src="https://okkernoot.dev/lib/media/avatars/blur/3.webp" alt="Blurred woman with glasses" />{" "}
            <img
              src="https://okkernoot.dev/lib/media/avatars/blur/4.webp"
              alt="Blurred man in a dark coat, from the side"
            />
          </div>
        </section>
        <section>
          <h3>In an app</h3>
          <div className="cf-avset__app">
            <span>
              <span className="cf-face" style={{ "--s": "40px" }}>
                <img src="https://okkernoot.dev/lib/media/avatars/green/2.webp" alt="" />
              </span>Amara<small>Owner</small>
            </span>{" "}
            <span>
              <span className="cf-face" style={{ "--s": "40px" }}>
                <img src="https://okkernoot.dev/lib/media/avatars/purple/3.webp" alt="" />
              </span>Guest 14<small>No account</small>
            </span>{" "}
            <span>
              <span className="cf-face" style={{ "--s": "40px" }}>
                <img src="https://okkernoot.dev/lib/media/avatars/noir/2.webp" alt="" />
              </span>Bram<small>Admin</small>
            </span>{" "}
            <span>
              <span className="cf-face" style={{ "--s": "40px" }}>
                <img src="https://okkernoot.dev/lib/media/avatars/blur/3.webp" alt="" />
              </span>Anonymous<small>Left a review</small>
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
