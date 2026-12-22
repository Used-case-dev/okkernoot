// @ts-nocheck
"use client";
/* Kanban from Okkernoot, https://okkernoot.dev/lib/#/c/Kanban. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Kanban.css";

export function Kanban() {
  return (
    <div className="okk">
      <div style={{ padding: "24px 28px" }}>
        <div className="cf-board">
          <div className="cf-board__col">
            <div className="cf-board__head">To do{" "}<span>2</span></div>
            <div className="cf-task">
              Make store images{" "}<div className="cf-task__foot">
                <span className="cf-tag">Design</span>
                <span className="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" /></span>
              </div>
            </div>
            <div className="cf-task">
              Set prices{" "}<div className="cf-task__foot">
                <span className="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt="" /></span>
              </div>
            </div>
          </div>
          <div className="cf-board__col">
            <div className="cf-board__head">Doing{" "}<span>2</span></div>
            <div className="cf-task">
              okkernoot v3{" "}<div className="cf-task__foot">
                <span className="cf-tag">Design</span>
                <span className="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" /></span>
              </div>
            </div>
            <div className="cf-task">
              Sign in animation{" "}<div className="cf-task__foot">
                <span className="cf-tag">Time</span>
                <span className="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" /></span>
              </div>
            </div>
          </div>
          <div className="cf-board__col">
            <div className="cf-board__head">Ready{" "}<span>1</span></div>
            <div className="cf-task">
              GitHub widget{" "}<div className="cf-task__foot">
                <span className="cf-tag">Time</span>
                <span className="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" /></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
