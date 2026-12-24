// @ts-nocheck
"use client";
/* Testimonials from Okkernoot, https://okkernoot.dev/lib/#/c/Testimonials. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Testimonials.css";

export function Testimonials() {
  return (
    <div className="okk" data-okk="Testimonials">
      <section className="cf-pg">
        <h2 style={{ maxWidth: "560px", marginBottom: "30px" }}>They stopped making the schedule on Sunday</h2>
        <div className="cf-say">
          <figure className="p">
            <img src="https://okkernoot.dev/lib/media/photos/sun-woman.jpg" alt="" />
            <div>
              <blockquote>Clients now book at eleven at night. I see it in the morning, with coffee.</blockquote>
              <figcaption>
                <span><b>Mila Jansen</b>Light Room, Utrecht</span>
              </figcaption>
            </div>
          </figure>
          <figure>
            <blockquote>I moved forty regulars over in one afternoon. Two called. The rest just booked.</blockquote>
            <figcaption>
              <span className="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg" alt="" /></span>
              <span><b>Arjun Mehta</b>Barber on 5th</span>
            </figcaption>
          </figure>
          <figure className="k">
            <strong>-81%</strong>
            <figcaption>missed appointments at Home Care West, March to November 2026</figcaption>
          </figure>
          <figure style={{ gridColumn: "span 2", minHeight: "0" }}>
            <blockquote>My mother works the front desk. She is 71 and she never asked me how it works.</blockquote>
            <figcaption>
              <span className="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt="" /></span>
              <span><b>Lina Haddad</b>Haddad Physio, Haarlem</span>
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
