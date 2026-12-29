// @ts-nocheck
"use client";
/* Spinner from Okkernoot, https://okkernoot.dev/lib/#/c/Spinner. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Spinner.css";

export function Spinner() {
  return (
    <div className="okk" data-okk="Spinner">
      <div className="x-sp" role="status">
        <b className="sr">Loading</b>{" "}
        <span>
          <svg className="arc" viewBox="0 0 34 34" aria-hidden="true">
            <circle
              className="rest"
              cx="17"
              cy="17"
              r="15"
              style={{ strokeDasharray: "none", animation: "none" }}
            />
            <circle cx="17" cy="17" r="15" />
          </svg>
        </span>{" "}
        <span>
          <svg className="rays" viewBox="0 0 34 34" aria-hidden="true">
            <path style={{ "--i": "0" }} d="M17 2v7" />
            <path style={{ "--i": "1" }} d="M27.600 6.400 22.700 11.300" />
            <path style={{ "--i": "2" }} d="M32 17h-7" />
            <path style={{ "--i": "3" }} d="m27.600 27.600-4.900-4.900" />
            <path style={{ "--i": "4" }} d="M17 32v-7" />
            <path style={{ "--i": "5" }} d="m6.400 27.600 4.900-4.900" />
            <path style={{ "--i": "6" }} d="M2 17h7" />
            <path style={{ "--i": "7" }} d="m6.400 6.400 4.900 4.900" />
          </svg>
        </span>{" "}
        <span>
          <b className="dots">
            <i style={{ "--i": "0" }} />
            <i style={{ "--i": "1" }} />
            <i style={{ "--i": "2" }} />
          </b>
        </span>{" "}
        <span>
          <b className="bars">
            <i style={{ "--i": "0" }} />
            <i style={{ "--i": "1" }} />
            <i style={{ "--i": "2" }} />
            <i style={{ "--i": "3" }} />
          </b>
        </span>{" "}
        <span>
          <b className="grid">
            <i style={{ "--i": "0" }} />
            <i style={{ "--i": "1" }} />
            <i style={{ "--i": "2" }} />
            <i style={{ "--i": "7" }} />
            <i style={{ "--i": "8" }} />
            <i style={{ "--i": "3" }} />
            <i style={{ "--i": "6" }} />
            <i style={{ "--i": "5" }} />
            <i style={{ "--i": "4" }} />
          </b>
        </span>{" "}
        <span><b className="orb" /></span><span>
          <b className="duo">
            <i />
            <i />
          </b>
        </span><span><b className="line" /></span>
      </div>
    </div>
  );
}
