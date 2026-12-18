import type React from 'react';
import { Icon } from './Icon';
import haplin from '../assets/haplin.webp';

export function HowItWorks() {
  return (
    <section className="section journey" id="how-it-works" data-section="">
      <div className="wrap" data-reel="steps">
        <div className="head">
          <h2>How it works</h2>
          <button className="pause" type="button" data-pause="" aria-label="Pause animation">
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path className="p1" d="M4.5 3h2.4v10H4.5zM9.1 3h2.4v10H9.1z" />
              <path className="p2" d="M5 2.8v10.4L13 8z" />
            </svg>
          </button>
        </div>
        <div className="rim rim-light">
          <div className="journey-win" role="img" aria-label="Signing up opens lesson 1, the snapshot installs four parts into a HighLevel account, then the creator swaps in their name, promise and offer">
            <div className="scene is-on" data-scene="">
              <div className="jy-access">
                <div className="jy-form">
                  <label className="">
                    <small>First name</small>
                    <span className="u-input">
                      <span className="typed">
                        <span data-creator-first="">Your name</span>
                      </span>
                    </span>
                  </label>
                  <label className="">
                    <small>Email</small>
                    <span className="u-input">
                      <span className="typed">you@example.com</span>
                    </span>
                  </label>
                  <span className="u-btn go">Send me the playbook</span>
                </div>
                <div className="jy-player" data-player="" data-tone="0">
                  <div className="jy-screen">
                    <span className="jy-tones">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="jy-title" data-title="">Welcome</span>
                    <span className="jy-play">
                      <Icon name="play" />
                    </span>
                    <span className="jy-bar">
                      <Icon name="play" />
                      <i>
                        <b />
                      </i>
                      <Icon name="chat" />
                    </span>
                  </div>
                  <ol className="jy-list">
                    <li className="on">
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Welcome</span>
                    </li>
                    <li>
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Build your first community</span>
                    </li>
                    <li>
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Build a free course and embed it in your community</span>
                    </li>
                    <li>
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Make a welcome post (the right way)</span>
                    </li>
                    <li>
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Build a lander to funnel in members</span>
                    </li>
                    <li>
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Build a welcome workflow</span>
                    </li>
                    <li>
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Mechanisms for ascension</span>
                    </li>
                    <li>
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Empower and engage your community</span>
                    </li>
                    <li>
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Promote your community</span>
                    </li>
                    <li>
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Conclusion</span>
                    </li>
                  </ol>
                </div>
                <span className="pointer" data-pointer="">
                  <i>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 2.8 20.2 10 13 12.6 9.8 19.8z" fill="#07223D" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
                    </svg>
                  </i>
                </span>
              </div>
            </div>
            <div className="scene" data-scene="">
              <div className="jy-account">
                <aside>
                  <span>
                    <Icon name="rocket" />
                    Launchpad
                  </span>
                  <span>
                    <Icon name="gauge" />
                    Dashboard
                  </span>
                  <span>
                    <Icon name="chat" />
                    Conversations
                  </span>
                  <span>
                    <Icon name="calendar" />
                    Calendars
                  </span>
                  <span>
                    <Icon name="users" />
                    Contacts
                  </span>
                  <span>
                    <Icon name="card" />
                    Payments
                  </span>
                  <span>
                    <Icon name="bolt" />
                    Automation
                  </span>
                  <span>
                    <Icon name="layout" />
                    Sites
                  </span>
                  <span>
                    <Icon name="book" />
                    Memberships
                  </span>
                </aside>
                <div className="jy-back">
                  <span className="u-tabs">
                    <span>Client portal</span>
                    <span className="on">Communities</span>
                    <span>Courses</span>
                  </span>
                </div>
                <div className="jy-modal">
                  <header>
                    <Icon name="layers" />
                    <b>Import snapshot</b>
                  </header>
                  <ul>
                    <li>
                      <i className="as-ic">
                        <Icon name="users" />
                      </i>
                      <b>Community</b>
                      <span className="as-art">
                        <span className="stack">
                          <span className="av tone-1 ">PS</span>
                          <span className="av tone-2 ">ML</span>
                          <span className="av tone-3 ">EC</span>
                          <span className="av tone-4 ">TB</span>
                        </span>
                      </span>
                      <span className="as-state">
                        <em>Installing</em>
                        <em>Installed</em>
                        <i className="u-tick on">
                          <Icon name="check" />
                        </i>
                      </span>
                    </li>
                    <li>
                      <i className="as-ic">
                        <Icon name="book" />
                      </i>
                      <b>Course</b>
                      <span className="as-art">
                        <span className="u-cover ">
                          <svg className="wave" viewBox="0 0 264 100" preserveAspectRatio="none" aria-hidden="true">
                            <path d="M3.0 48.0V52.0M9.0 42.4V57.6M15.0 39.2V60.8M21.0 41.3V58.7M27.0 44.7V55.3M33.0 43.0V57.0M39.0 35.3V64.7M45.0 28.4V71.6M51.0 31.2V68.8M57.0 40.5V59.5M63.0 20.5V79.5M69.0 9.6V90.4M75.0 16.2V83.8M81.0 36.4V63.6M87.0 28.4V71.6M93.0 20.7V79.3M99.0 27.3V72.7M105.0 38.5V61.5M111.0 41.9V58.1M117.0 34.0V66.0M123.0 23.4V76.6M129.0 23.2V76.8M135.0 39.1V60.9M141.0 20.6V79.4M147.0 4.1V95.9M153.0 7.2V92.8M159.0 28.1V71.9M165.0 31.9V68.1M171.0 19.0V81.0M177.0 22.6V77.4M183.0 34.8V65.2M189.0 42.7V57.3M195.0 40.6V59.4M201.0 32.7V67.3M207.0 29.7V70.3M213.0 37.9V62.1M219.0 34.4V65.6M225.0 22.7V77.3M231.0 22.8V77.2M237.0 34.0V66.0M243.0 43.4V56.6M249.0 37.5V62.5M255.0 40.2V59.8M261.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
                          </svg>
                          <b>Your free course</b>
                        </span>
                      </span>
                      <span className="as-state">
                        <em>Installing</em>
                        <em>Installed</em>
                        <i className="u-tick on">
                          <Icon name="check" />
                        </i>
                      </span>
                    </li>
                    <li>
                      <i className="as-ic">
                        <Icon name="layout" />
                      </i>
                      <b>Signup page</b>
                      <span className="as-art">
                        <span className="g-page">
                          <i />
                          <i />
                          <b />
                        </span>
                      </span>
                      <span className="as-state">
                        <em>Installing</em>
                        <em>Installed</em>
                        <i className="u-tick on">
                          <Icon name="check" />
                        </i>
                      </span>
                    </li>
                    <li>
                      <i className="as-ic">
                        <Icon name="bolt" />
                      </i>
                      <b>Welcome workflow</b>
                      <span className="as-art">
                        <span className="g-flow">
                          <Icon name="mail" />
                          <i />
                          <Icon name="text" />
                        </span>
                      </span>
                      <span className="as-state">
                        <em>Installing</em>
                        <em>Installed</em>
                        <i className="u-tick on">
                          <Icon name="check" />
                        </i>
                      </span>
                    </li>
                  </ul>
                  <span className="u-meter ">
                    <i style={{ '--to': "1" } as React.CSSProperties} />
                  </span>
                </div>
              </div>
            </div>
            <div className="scene" data-scene="">
              <div className="jy-build">
                <div className="jy-fields">
                  <header>
                    <Icon name="layout" />
                    <b>Signup page</b>
                    <span className="u-btn ">Save</span>
                  </header>
                  <label className="f1">
                    <small>Name</small>
                    <span className="u-input">
                      <span className="typed">
                        <span data-creator-first="">Your name</span>
                      </span>
                    </span>
                  </label>
                  <label className="f2">
                    <small>Promise</small>
                    <span className="u-input">
                      <span className="typed">Your one big promise</span>
                    </span>
                  </label>
                  <label className="f3">
                    <small>Offer</small>
                    <span className="u-input">
                      <span className="typed">Your paid offer</span>
                    </span>
                  </label>
                </div>
                <div className="jy-page">
                  <div className="jy-site">
                    <span className="jy-brand f1">
                      <span className="av av-me " data-initials="">Y</span>
                      <b>
                        <span data-creator-first="">Your name</span>
                      </b>
                    </span>
                    <b className="jy-promise f2">Your one big promise</b>
                    <span className="jy-signup">
                      <i>First name</i>
                      <i>Email</i>
                      <span className="u-btn go">Join free</span>
                    </span>
                    <span className="jy-next f3">
                      <small>What you sell next</small>
                      <b>Your paid offer</b>
                    </span>
                  </div>
                </div>
                <div className="jy-pip">
                  <img src={haplin} alt="" width={1080} height={1611} loading="lazy" />
                  <span className="jy-play">
                    <Icon name="play" />
                  </span>
                  <b>Haplin</b>
                  <span className="ticks">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ol className="steps">
          <li data-item="" className="is-on">
            <i className="bar">
              <b />
            </i>
            <p>
              <button type="button" aria-pressed="true">Get free access.</button>
              {" Enter your name and email, then check your inbox for your access email and click Activate."}
            </p>
          </li>
          <li data-item="">
            <i className="bar">
              <b />
            </i>
            <p>
              <button type="button" aria-pressed="false">
                {"Install the "}
                <span className="nb">1-click</span>
                {" template (we call this a snapshot at HighLevel)."}
              </button>
              {" "}
              <span className="nb">Lesson 1</span>
              {" links a snapshot with the community, course, signup page, and welcome workflow already built. You need a HighLevel account for this step, so start a free "}
              <span className="nb">14-day</span>
              {" trial if you don’t have one."}
            </p>
          </li>
          <li data-item="">
            <i className="bar">
              <b />
            </i>
            <p>
              <button type="button" aria-pressed="false">
                {"Follow along through the "}
                <span className="nb">10 lessons</span>
                .
              </button>
              {" Swap in your name, your promise, and your offer."}
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
