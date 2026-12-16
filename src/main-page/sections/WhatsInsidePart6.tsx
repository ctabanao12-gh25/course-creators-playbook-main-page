import type React from 'react';
import { WhatsInsidePart5 } from './WhatsInsidePart5';
import { WhatsInsidePart1 } from './WhatsInsidePart1';
import { Icon } from './Icon';
import { WhatsInsidePart3 } from './WhatsInsidePart3';
import { WhatsInsidePart4 } from './WhatsInsidePart4';
import { WhatsInsidePart2 } from './WhatsInsidePart2';

export function WhatsInsidePart6() {
  return (
    <div className="wrap" data-reel="list">
      <div className="head">
        <h2>What’s inside</h2>
        <button className="pause" type="button" data-pause="" aria-label="Pause animation">
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path className="p1" d="M4.5 3h2.4v10H4.5zM9.1 3h2.4v10H9.1z" />
            <path className="p2" d="M5 2.8v10.4L13 8z" />
          </svg>
        </button>
      </div>
      <ul className="index">
        <WhatsInsidePart5 />
        <WhatsInsidePart1 />
        <li data-item="">
          <button type="button" aria-expanded="false" aria-controls="outcome-2">
            <span>The welcome post layout</span>
            <i className="plus" aria-hidden="true" />
          </button>
          <div className="index-more">
            <div>
              {" "}
              <p>that tells every new member what to do first, and why your sales pitch doesn’t belong in it</p>
              <i className="bar">
                <b />
              </i>
            </div>
          </div>
          <div className="index-vis" id="outcome-2">
            <div>
              <div className="dm dm-welcomePost" role="img" aria-label="A welcome post with three first steps. The sales pitch at the end is selected and deleted, then the post is pinned">
                <div className="w">
                  <span className="dw-pin">
                    <Icon name="pin" />
                    Pinned
                  </span>
                  <header className="dw-by">
                    <span className="av av-me " data-initials="">Y</span>
                    <span className="u-by">
                      <b data-creator="">You</b>
                      <small>posted in Announcements</small>
                    </span>
                    <Icon name="dots" className="mute" />
                  </header>
                  <strong className="dw-title">Welcome. Here’s what to do first</strong>
                  <ol className="dw-steps">
                    <li style={{ '--n': "0" } as React.CSSProperties}>
                      <i>
                        <Icon name="introductions" />
                      </i>
                      <span>Say hi in Introductions</span>
                    </li>
                    <li style={{ '--n': "1" } as React.CSSProperties}>
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Watch lesson 1</span>
                    </li>
                    <li style={{ '--n': "2" } as React.CSSProperties}>
                      <i>
                        <Icon name="wins" />
                      </i>
                      <span>Post your first win</span>
                    </li>
                  </ol>
                  <div className="dw-pitch">
                    <p>
                      <span>P.S. My paid offer is open.</span>
                    </p>
                  </div>
                  <footer className="dw-foot">
                    <span>
                      <Icon name="like" />
                      Like
                    </span>
                    <span>
                      <Icon name="comment" />
                      Comment
                    </span>
                  </footer>
                </div>
                <svg className="cursor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 2.8 20.2 10 13 12.6 9.8 19.8z" fill="#07223D" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </li>
        <li data-item="">
          <button type="button" aria-expanded="false" aria-controls="outcome-3">
            <span>A welcome email, then a text</span>
            <i className="plus" aria-hidden="true" />
          </button>
          <div className="index-more">
            <div>
              {" "}
              <p>
                <span className="nb">30 seconds</span>
                {" later, so new members hear from you twice in their first minute"}
              </p>
              <i className="bar">
                <b />
              </i>
            </div>
          </div>
          <div className="index-vis" id="outcome-3">
            <div>
              <div className="dm dm-followUp" role="img" aria-label="A phone lock screen. A welcome email arrives, then a text 30 seconds later">
                <div className="phone">
                  <div className="ph-screen">
                    <i className="ph-island" />
                    <span className="ph-day">Tuesday</span>
                    <span className="ph-time">9:41</span>
                    <div className="u-note n-mail">
                      <i>
                        <Icon name="mail" />
                      </i>
                      <div>
                        <span>
                          <b>
                            <span data-community="">Your community</span>
                          </b>
                          <time>30s ago</time>
                        </span>
                        <strong>You’re in. Open lesson 1.</strong>
                        <p>Your lesson 1 link is inside.</p>
                      </div>
                    </div>
                    <span className="ph-wait">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <circle cx="12" cy="12" r="9" pathLength={1} />
                      </svg>
                      30 seconds later
                    </span>
                    <div className="u-note n-text">
                      <i>
                        <Icon name="text" />
                      </i>
                      <div>
                        <span>
                          <b>
                            <span data-community="">Your community</span>
                          </b>
                          <time>now</time>
                        </span>
                        <p>Hi Priya, lesson 1 is in your inbox.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </li>
        <WhatsInsidePart3 />
        <WhatsInsidePart4 />
        <li data-item="">
          <button type="button" aria-expanded="false" aria-controls="outcome-6">
            <span>How a keyword comment</span>
            <i className="plus" aria-hidden="true" />
          </button>
          <div className="index-more">
            <div>
              {" "}
              <p>on Facebook or Instagram sends a private message automatically</p>
              <i className="bar">
                <b />
              </i>
            </div>
          </div>
          <div className="index-vis" id="outcome-6">
            <div>
              <div className="dm dm-keyword" role="img" aria-label="Someone comments the word join on a post. A workflow sees it and sends a private message">
                <div className="w dk-post">
                  <header>
                    <span className="av av-me " data-initials="">Y</span>
                    <b data-creator="">You</b>
                    <Icon name="dots" className="mute" />
                  </header>
                  <div className="u-poster">
                    <b>Comment JOIN for my free course</b>
                    <svg className="wave" viewBox="0 0 204 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M3.0 48.0V52.0M9.0 41.5V58.5M15.0 37.9V62.1M21.0 40.3V59.7M27.0 44.2V55.8M33.0 42.3V57.7M39.0 33.5V66.5M45.0 25.7V74.3M51.0 29.0V71.0M57.0 39.6V60.4M63.0 17.3V82.7M69.0 5.5V94.5M75.0 13.2V86.8M81.0 35.4V64.6M87.0 27.0V73.0M93.0 19.0V81.0M99.0 26.4V73.6M105.0 38.2V61.8M111.0 41.8V58.2M117.0 34.1V65.9M123.0 24.1V75.9M129.0 24.4V75.6M135.0 39.8V60.2M141.0 23.4V76.6M147.0 10.0V90.0M153.0 14.1V85.9M159.0 32.2V67.8M165.0 36.0V64.0M171.0 27.9V72.1M177.0 31.9V68.1M183.0 40.6V59.4M189.0 45.6V54.4M195.0 45.6V54.4M201.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
                    </svg>
                  </div>
                  <div className="dk-say">
                    <span className="av tone-1 ">PS</span>
                    <p>
                      <b>Priya Shah</b>
                      <span>JOIN</span>
                    </p>
                  </div>
                </div>
                <div className="dk-rule">
                  <i>
                    <Icon name="bolt" />
                  </i>
                  <span>
                    <small>Trigger</small>
                    <b>Comment contains “JOIN”</b>
                  </span>
                </div>
                <div className="w dk-chat">
                  <header className="w-bar">
                    <span className="av tone-1 ">PS</span>
                    <b>Priya Shah</b>
                    <Icon name="send" className="mute" />
                  </header>
                  <div className="dk-log">
                    <span className="dk-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <div className="dk-msg">
                      <p>Hi Priya. Here is the link to join.</p>
                      <span>Join free</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </li>
        <WhatsInsidePart2 />
      </ul>
    </div>
  );
}
