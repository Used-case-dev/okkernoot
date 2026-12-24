// @ts-nocheck
"use client";
/* DummyBrowser from Okkernoot, https://okkernoot.dev/lib/#/c/DummyBrowser. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./DummyBrowser.css";

export function DummyBrowser() {
  return (
    <div className="okk" data-okk="DummyBrowser">
      <div
        style={{ padding: "clamp(16px, 3vw, 28px)", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "24px" }}
      >
        <div className="cf-two2">
          <div>
            <div className="cf-stage2 cf-stage2--sky" style={{ height: "380px" }}>
              <div className="cf-win">
                <div className="cf-win__bar">
                  <div className="cf-win__dots">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="cf-win__url">
                    <svg
                      viewBox="0 0 24 24"
                      width="11"
                      height="11"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="5" y="10" width="14" height="10" rx="2.5" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    </svg>lumen.studio
                  </div>
                  <div className="cf-win__tools">
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
                    </svg>
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </div>
                </div>
                <div className="cf-site">
                  <div className="cf-site__nav">
                    <b>Lumen</b>
                    <span>Product</span>
                    <span>Prices</span>
                    <span>Customers</span>
                    <button
                      data-part="try-for-free"
                      className="cf-btn cf-btn--primary"
                      data-do="busy:Trial started"
                    >
                      Try for free
                    </button>
                  </div>
                  <div className="cf-site__hero">
                    <div>
                      <h4>Light that moves along with your day</h4>
                      <p>Set up your home once. After that Lumen does it by itself, from morning to night.</p>
                      <button
                        data-part="see-the-lamps"
                        className="cf-btn cf-btn--primary"
                        data-do="toast:Opens the collection"
                      >
                        See the lamps
                      </button>
                    </div>
                    <div
                      className="cf-site__img"
                      style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/photos/sky-woman.jpg)" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div
              className="cf-stage2 cf-stage2--sky"
              style={{ height: "380px", paddingTop: "28px", alignItems: "flex-start", background: "#f1f0ee" }}
            >
              <div className="cf-phone3">
                <div className="cf-phone3__s">
                  <div
                    style={{ height: "190px", background: "url(https://okkernoot.dev/lib/media/products/sneaker.jpg) center/cover" }}
                  />
                  <div style={{ padding: "16px 16px 0" }}>
                    <div className="cf-meta">Running</div>
                    <div
                      style={{ font: "500 19px/23px var(--font-sans)", letterSpacing: "-0.02em", margin: "4px 0 2px" }}
                    >
                      Runner Air
                    </div>
                    <div style={{ font: "400 13px/18px var(--font-sans)", color: "#6b6d72" }}>Light knit, springs back</div>
                    <div
                      style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "16px" }}
                    >
                      <b style={{ font: "500 18px/20px var(--font-sans)" }}>$139</b>
                      <button
                        data-part="add-to-bag"
                        className="cf-btn cf-btn--primary"
                        data-do="busy:In your bag"
                      >
                        Add to bag
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="cf-two2">
          <div>
            <div className="cf-stage2 cf-stage2--ink" style={{ height: "330px" }}>
              <div className="cf-win cf-win--dark">
                <div className="cf-win__bar">
                  <div className="cf-win__dots">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="cf-win__url">
                    <svg
                      viewBox="0 0 24 24"
                      width="11"
                      height="11"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="5" y="10" width="14" height="10" rx="2.5" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    </svg>atelier.shop
                  </div>
                  <div className="cf-win__tools">
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
                    </svg>
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </div>
                </div>
                <div className="cf-site">
                  <div className="cf-site__nav">
                    <b>Atelier</b>
                    <span>Living</span>
                    <span>Audio</span>
                    <span>Bags</span>
                    <button
                      data-part="bag"
                      className="cf-btn cf-btn--white"
                      data-do="toast:Your bag has 2 lamps"
                    >
                      Bag
                    </button>
                  </div>
                  <div className="cf-site__grid">
                    <div>
                      <div
                        style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/products/chair.jpg)" }}
                      />
                      <small>
                        <span>Lounge chair Oak</span>
                        <span style={{ opacity: "0.6" }}>$749</span>
                      </small>
                    </div>
                    <div>
                      <div
                        style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/products/headphones.jpg)" }}
                      />
                      <small>
                        <span>Headphones Calm</span>
                        <span style={{ opacity: "0.6" }}>$229</span>
                      </small>
                    </div>
                    <div>
                      <div
                        style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/products/vase.jpg)" }}
                      />
                      <small>
                        <span>Vase Dune</span>
                        <span style={{ opacity: "0.6" }}>$64</span>
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div
              className="cf-stage2 cf-stage2--photo"
              style={{ height: "330px", backgroundImage: "url(https://okkernoot.dev/lib/media/photos/sun-woman.jpg)" }}
            >
              <div className="cf-win cf-win--glass">
                <div className="cf-win__bar">
                  <div className="cf-win__dots">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="cf-win__url">
                    <svg
                      viewBox="0 0 24 24"
                      width="11"
                      height="11"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="5" y="10" width="14" height="10" rx="2.5" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    </svg>lumen.studio
                  </div>
                  <div className="cf-win__tools">
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
                    </svg>
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </div>
                </div>
                <div className="cf-site">
                  <div className="cf-site__nav">
                    <b>Lumen</b>
                    <span>Product</span>
                    <span>Prices</span>
                    <span>Customers</span>
                    <button
                      data-part="try-for-free"
                      className="cf-btn cf-btn--primary"
                      data-do="busy:Trial started"
                    >
                      Try for free
                    </button>
                  </div>
                  <div className="cf-site__hero">
                    <div>
                      <h4>Light that moves along with your day</h4>
                      <p>Set up your home once. After that Lumen does it by itself, from morning to night.</p>
                      <button
                        data-part="see-the-lamps"
                        className="cf-btn cf-btn--primary"
                        data-do="toast:Opens the collection"
                      >
                        See the lamps
                      </button>
                    </div>
                    <div
                      className="cf-site__img"
                      style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/photos/sky-woman.jpg)" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div
            className="cf-stage2 cf-stage2--sky cf-tilt"
            style={{ height: "340px", padding: "40px 120px 0", alignItems: "flex-start", background: "#f4f1ec" }}
          >
            <div className="cf-win">
              <div className="cf-win__bar">
                <div className="cf-win__dots">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="cf-win__url">
                  <svg
                    viewBox="0 0 24 24"
                    width="11"
                    height="11"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="5" y="10" width="14" height="10" rx="2.5" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>atelier.shop
                </div>
                <div className="cf-win__tools">
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
                  </svg>
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </div>
              </div>
              <div className="cf-site">
                <div className="cf-site__nav">
                  <b>Atelier</b>
                  <span>Living</span>
                  <span>Audio</span>
                  <span>Bags</span>
                  <button
                    data-part="bag"
                    className="cf-btn cf-btn--primary"
                    data-do="toast:Your bag has 2 lamps"
                  >
                    Bag
                  </button>
                </div>
                <div className="cf-site__grid">
                  <div>
                    <div
                      style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/products/chair.jpg)" }}
                    />
                    <small>
                      <span>Lounge chair Oak</span>
                      <span style={{ opacity: "0.6" }}>$749</span>
                    </small>
                  </div>
                  <div>
                    <div
                      style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/products/headphones.jpg)" }}
                    />
                    <small>
                      <span>Headphones Calm</span>
                      <span style={{ opacity: "0.6" }}>$229</span>
                    </small>
                  </div>
                  <div>
                    <div style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/products/vase.jpg)" }} />
                    <small>
                      <span>Vase Dune</span>
                      <span style={{ opacity: "0.6" }}>$64</span>
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
