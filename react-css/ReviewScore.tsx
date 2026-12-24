// @ts-nocheck
"use client";
/* ReviewScore from Okkernoot, https://okkernoot.dev/lib/#/c/ReviewScore. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./ReviewScore.css";

export function ReviewScore() {
  return (
    <div className="okk" data-okk="ReviewScore">
      <section className="cf-score3">
        <div className="cf-score3__b">
          <img src="https://okkernoot.dev/lib/media/emoji3d/realistic/medal.webp" alt="" />
          <b>4.92</b>
        </div>
        <p>A favorite of guests, from 214 reviews in the last twelve months.</p>
        <div className="cf-score3__r">
          <div style={{ "--v": "98", "--i": "0" }}>
            <span>Clean</span>
            <b>4.9</b>
            <i />
          </div>
          <div style={{ "--v": "98", "--i": "1" }}>
            <span>As described</span>
            <b>4.9</b>
            <i />
          </div>
          <div style={{ "--v": "100", "--i": "2" }}>
            <span>Checking in</span>
            <b>5.0</b>
            <i />
          </div>
          <div style={{ "--v": "98", "--i": "3" }}>
            <span>Contact</span>
            <b>4.9</b>
            <i />
          </div>
          <div style={{ "--v": "94", "--i": "4" }}>
            <span>Location</span>
            <b>4.7</b>
            <i />
          </div>
          <div style={{ "--v": "96", "--i": "5" }}>
            <span>Value</span>
            <b>4.8</b>
            <i />
          </div>
        </div>
        <div className="cf-score3__q">
          <figure>
            <blockquote>
              The house is quiet at night and the bakery around the corner opens at seven. We cooked every evening, the kitchen has everything.
            </blockquote>
            <figcaption>
              <img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" />
              <span><b>Emma</b>Stayed four nights in October</span>
            </figcaption>
          </figure>
          <figure>
            <blockquote>
              Lina left a note with the bus times and two places to eat. Both were good. The stairs are steep, so pack light.
            </blockquote>
            <figcaption>
              <img src="https://okkernoot.dev/lib/media/photos/head-david.jpg" alt="" />
              <span><b>David</b>Stayed a week in September</span>
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
