import type React from 'react';
import { Icon } from './Icon';

export function WhatsInside() {
  return (
    <section className="section outcomes" id="whats-inside" data-section="">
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
          <li data-item="" className="is-on">
            <button type="button" aria-expanded="true" aria-controls="outcome-0">
              <span>The one sentence</span>
              <i className="plus" aria-hidden="true" />
            </button>
            <div className="index-more">
              <div>
                {" "}
                <p>to write before you record a single lesson</p>
                <i className="bar">
                  <b />
                </i>
              </div>
            </div>
            <div className="index-vis" id="outcome-0">
              <div>
                <div className="dm dm-sentence" role="img" aria-label="A course editor. The course promise is written first, while every lesson is still unrecorded">
                  <div className="w">
                    <header className="w-bar">
                      <Icon name="book" />
                      <b>New course</b>
                      <span className="u-btn ">Save</span>
                    </header>
                    <div className="ds-promise">
                      <small>Course promise</small>
                      <p className="ds-type">
                        <span style={{ '--w': "0" } as React.CSSProperties}>{"Your "}</span>
                        <span style={{ '--w': "1" } as React.CSSProperties}>{"one "}</span>
                        <span style={{ '--w': "2" } as React.CSSProperties}>{"big "}</span>
                        <span style={{ '--w': "3" } as React.CSSProperties}>{"promise "}</span>
                        <i className="caret" />
                      </p>
                    </div>
                    <ol className="ds-lessons">
                      <li style={{ '--n': "0" } as React.CSSProperties}>
                        <i className="ds-slot">
                          <Icon name="camera" />
                        </i>
                        <span>
                          <b>Lesson 1</b>
                          <small>Not recorded</small>
                        </span>
                      </li>
                      <li style={{ '--n': "1" } as React.CSSProperties}>
                        <i className="ds-slot">
                          <Icon name="camera" />
                        </i>
                        <span>
                          <b>Lesson 2</b>
                          <small>Not recorded</small>
                        </span>
                      </li>
                      <li style={{ '--n': "2" } as React.CSSProperties}>
                        <i className="ds-slot">
                          <Icon name="camera" />
                        </i>
                        <span>
                          <b>Lesson 3</b>
                          <small>Not recorded</small>
                        </span>
                      </li>
                      <li style={{ '--n': "3" } as React.CSSProperties}>
                        <i className="ds-slot">
                          <Icon name="camera" />
                        </i>
                        <span>
                          <b>Lesson 4</b>
                          <small>Not recorded</small>
                        </span>
                      </li>
                      <li style={{ '--n': "4" } as React.CSSProperties}>
                        <i className="ds-slot">
                          <Icon name="camera" />
                        </i>
                        <span>
                          <b>Lesson 5</b>
                          <small>Not recorded</small>
                        </span>
                      </li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li data-item="">
            <button type="button" aria-expanded="false" aria-controls="outcome-1">
              <span>The 3 channels</span>
              <i className="plus" aria-hidden="true" />
            </button>
            <div className="index-more">
              <div>
                {" "}
                <p>to open on day one: announcements, introductions, and wins</p>
                <i className="bar">
                  <b />
                </i>
              </div>
            </div>
            <div className="index-vis" id="outcome-1">
              <div>
                <div className="dm dm-channels" role="img" aria-label="Three channels in a new community: an announcement, an introduction and a win arrive in turn">
                  <div className="w">
                    <aside>
                      <span className="u-group">
                        <span className="u-badge">
                          <Icon name="users" />
                        </span>
                        <b>
                          <span data-community="">Your community</span>
                        </b>
                      </span>
                      <span className="dc-ch" style={{ '--o': "0" } as React.CSSProperties}>
                        <Icon name="announcements" />
                        Announcements
                      </span>
                      <span className="dc-ch" style={{ '--o': "1" } as React.CSSProperties}>
                        <Icon name="introductions" />
                        Introductions
                      </span>
                      <span className="dc-ch" style={{ '--o': "2" } as React.CSSProperties}>
                        <Icon name="wins" />
                        Wins
                      </span>
                    </aside>
                    <div className="dc-feed">
                      <div className="dc-in" style={{ '--o': "2" } as React.CSSProperties}>
                        <div>
                          <article className="u-post ">
                            <header>
                              <span className="av tone-2 ">ML</span>
                              <span className="u-by">
                                <b>Marcus Lee</b>
                                <small>posted in Wins</small>
                              </span>
                              <time>1h</time>
                              <Icon name="dots" className="mute" />
                            </header>
                            <div className="u-body">
                              <p>Finished lesson 1.</p>
                            </div>
                            <footer>
                              <span className="u-react" data-like="">
                                <span className="stack">
                                  <span className="av av-me " data-initials="">Y</span>
                                  <span className="av tone-3 ">EC</span>
                                </span>
                                <Icon name="like" />
                                Like
                                <i className="u-count">1</i>
                              </span>
                              <span>
                                <Icon name="comment" />
                                Comment
                                <i>3</i>
                              </span>
                              <span className="u-share">
                                <Icon name="share" />
                                Share
                              </span>
                            </footer>
                          </article>
                        </div>
                      </div>
                      <div className="dc-in" style={{ '--o': "1" } as React.CSSProperties}>
                        <div>
                          <article className="u-post ">
                            <header>
                              <span className="av tone-1 ">PS</span>
                              <span className="u-by">
                                <b>Priya Shah</b>
                                <small>posted in Introductions</small>
                              </span>
                              <time>Now</time>
                              <Icon name="dots" className="mute" />
                            </header>
                            <div className="u-body">
                              <p>Hi everyone, I’m Priya. I just joined.</p>
                            </div>
                            <footer>
                              <span className="u-react" data-like="">
                                <Icon name="like" />
                                Like
                                <i className="u-count">1</i>
                              </span>
                              <span>
                                <Icon name="comment" />
                                Comment
                                <i>2</i>
                              </span>
                              <span className="u-share">
                                <Icon name="share" />
                                Share
                              </span>
                            </footer>
                          </article>
                        </div>
                      </div>
                      <div className="dc-in" style={{ '--o': "0" } as React.CSSProperties}>
                        <div>
                          <article className="u-post ">
                            <header>
                              <span className="av av-me " data-initials="">Y</span>
                              <span className="u-by">
                                <b data-creator="">You</b>
                                <small>posted in Announcements</small>
                              </span>
                              <time>1h</time>
                              <Icon name="dots" className="mute" />
                            </header>
                            <strong className="u-title">Lesson 1 is open</strong>
                            <div className="u-body">
                              <p>Start here.</p>
                            </div>
                            <footer>
                              <span className="u-react" data-like="">
                                <span className="stack">
                                  <span className="av tone-1 ">PS</span>
                                  <span className="av tone-2 ">ML</span>
                                  <span className="av tone-3 ">EC</span>
                                </span>
                                <Icon name="like" />
                                Like
                                <i className="u-count">1</i>
                              </span>
                              <span>
                                <Icon name="comment" />
                                Comment
                                <i>4</i>
                              </span>
                              <span className="u-share">
                                <Icon name="share" />
                                Share
                              </span>
                            </footer>
                          </article>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>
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
          <li data-item="">
            <button type="button" aria-expanded="false" aria-controls="outcome-4">
              <span>Where to place your paid offer</span>
              <i className="plus" aria-hidden="true" />
            </button>
            <div className="index-more">
              <div>
                {" "}
                <p>so free members see it without feeling baited</p>
                <i className="bar">
                  <b />
                </i>
              </div>
            </div>
            <div className="index-vis" id="outcome-4">
              <div>
                <div className="dm dm-offer" role="img" aria-label="The last lesson of a free course finishes, and the paid offer appears where the next lesson would be">
                  <div className="w">
                    <div className="do-film">
                      <span className="u-cover ">
                        <svg className="wave" viewBox="0 0 264 100" preserveAspectRatio="none" aria-hidden="true">
                          <path d="M3.0 48.0V52.0M9.0 42.4V57.6M15.0 39.2V60.8M21.0 41.3V58.7M27.0 44.7V55.3M33.0 43.0V57.0M39.0 35.3V64.7M45.0 28.4V71.6M51.0 31.2V68.8M57.0 40.5V59.5M63.0 20.5V79.5M69.0 9.6V90.4M75.0 16.2V83.8M81.0 36.4V63.6M87.0 28.4V71.6M93.0 20.7V79.3M99.0 27.3V72.7M105.0 38.5V61.5M111.0 41.9V58.1M117.0 34.0V66.0M123.0 23.4V76.6M129.0 23.2V76.8M135.0 39.1V60.9M141.0 20.6V79.4M147.0 4.1V95.9M153.0 7.2V92.8M159.0 28.1V71.9M165.0 31.9V68.1M171.0 19.0V81.0M177.0 22.6V77.4M183.0 34.8V65.2M189.0 42.7V57.3M195.0 40.6V59.4M201.0 32.7V67.3M207.0 29.7V70.3M213.0 37.9V62.1M219.0 34.4V65.6M225.0 22.7V77.3M231.0 22.8V77.2M237.0 34.0V66.0M243.0 43.4V56.6M249.0 37.5V62.5M255.0 40.2V59.8M261.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
                        </svg>
                        <b>Your free course</b>
                      </span>
                      <span className="do-tick">
                        <Icon name="check" />
                      </span>
                      <span className="do-bar">
                        <i />
                      </span>
                    </div>
                    <ol className="do-parts">
                      <li style={{ '--n': "0" } as React.CSSProperties} />
                      <li style={{ '--n': "1" } as React.CSSProperties} />
                      <li style={{ '--n': "2" } as React.CSSProperties} />
                      <li style={{ '--n': "3" } as React.CSSProperties} />
                      <li style={{ '--n': "4" } as React.CSSProperties} />
                    </ol>
                    <ul className="do-next">
                      <li>
                        <i className="u-tick on">
                          <Icon name="check" />
                        </i>
                        <span>Lesson 3</span>
                      </li>
                      <li>
                        <i className="u-tick on">
                          <Icon name="check" />
                        </i>
                        <span>Lesson 4</span>
                      </li>
                      <li>
                        <i className="u-tick on">
                          <Icon name="check" />
                        </i>
                        <span>Lesson 5</span>
                      </li>
                    </ul>
                  </div>
                  <div className="do-offer">
                    <span className="do-art">
                      <svg className="wave" viewBox="0 0 156 100" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M3.0 48.0V52.0M9.0 40.5V59.5M15.0 36.2V63.8M21.0 39.1V60.9M27.0 43.6V56.4M33.0 41.4V58.6M39.0 31.5V68.5M45.0 22.8V77.2M51.0 26.7V73.3M57.0 38.7V61.3M63.0 14.6V85.4M69.0 2.5V97.5M75.0 11.3V88.7M81.0 35.0V65.0M87.0 26.9V73.1M93.0 19.6V80.4M99.0 27.5V72.5M105.0 39.0V61.0M111.0 42.6V57.4M117.0 36.5V63.5M123.0 29.6V70.4M129.0 31.4V68.6M135.0 42.9V57.1M141.0 35.2V64.8M147.0 33.8V66.2M153.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
                      </svg>
                    </span>
                    <span className="do-text">
                      <b>Your paid offer</b>
                      <small>What you sell next</small>
                    </span>
                    <span className="u-btn go">See the offer</span>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li data-item="">
            <button type="button" aria-expanded="false" aria-controls="outcome-5">
              <span>The 1 to 1 rule</span>
              <i className="plus" aria-hidden="true" />
            </button>
            <div className="index-more">
              <div>
                {" "}
                <p>for promo posts versus free value posts</p>
                <i className="bar">
                  <b />
                </i>
              </div>
            </div>
            <div className="index-vis" id="outcome-5">
              <div>
                <div className="dm dm-oneToOne" role="img" aria-label="A week of planned posts dealt out one by one: a free value post, then a promo post, three of each">
                  <ol className="dt-week">
                    <li className="" style={{ '--n': "0" } as React.CSSProperties}>
                      <time>Mon</time>
                      <svg className="wave" viewBox="0 0 120 100" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M3.0 48.0V52.0M9.0 39.3V60.7M15.0 34.4V65.6M21.0 37.8V62.2M27.0 42.9V57.1M33.0 40.5V59.5M39.0 29.6V70.4M45.0 20.3V79.7M51.0 25.1V74.9M57.0 38.2V61.8M63.0 13.8V86.2M69.0 2.8V97.2M75.0 13.0V87.0M81.0 36.2V63.8M87.0 30.0V70.0M93.0 25.7V74.3M99.0 33.6V66.4M105.0 42.7V57.3M111.0 45.7V54.3M117.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
                      </svg>
                      <b>Free value post</b>
                    </li>
                    <li className="promo" style={{ '--n': "1" } as React.CSSProperties}>
                      <time>Tue</time>
                      <b>Promo post</b>
                    </li>
                    <li className="" style={{ '--n': "2" } as React.CSSProperties}>
                      <time>Wed</time>
                      <svg className="wave" viewBox="0 0 120 100" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M3.0 48.0V52.0M9.0 39.3V60.7M15.0 34.4V65.6M21.0 37.8V62.2M27.0 42.9V57.1M33.0 40.5V59.5M39.0 29.6V70.4M45.0 20.3V79.7M51.0 25.1V74.9M57.0 38.2V61.8M63.0 13.8V86.2M69.0 2.8V97.2M75.0 13.0V87.0M81.0 36.2V63.8M87.0 30.0V70.0M93.0 25.7V74.3M99.0 33.6V66.4M105.0 42.7V57.3M111.0 45.7V54.3M117.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
                      </svg>
                      <b>Free value post</b>
                    </li>
                    <li className="promo" style={{ '--n': "3" } as React.CSSProperties}>
                      <time>Thu</time>
                      <b>Promo post</b>
                    </li>
                    <li className="" style={{ '--n': "4" } as React.CSSProperties}>
                      <time>Fri</time>
                      <svg className="wave" viewBox="0 0 120 100" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M3.0 48.0V52.0M9.0 39.3V60.7M15.0 34.4V65.6M21.0 37.8V62.2M27.0 42.9V57.1M33.0 40.5V59.5M39.0 29.6V70.4M45.0 20.3V79.7M51.0 25.1V74.9M57.0 38.2V61.8M63.0 13.8V86.2M69.0 2.8V97.2M75.0 13.0V87.0M81.0 36.2V63.8M87.0 30.0V70.0M93.0 25.7V74.3M99.0 33.6V66.4M105.0 42.7V57.3M111.0 45.7V54.3M117.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
                      </svg>
                      <b>Free value post</b>
                    </li>
                    <li className="promo" style={{ '--n': "5" } as React.CSSProperties}>
                      <time>Sat</time>
                      <b>Promo post</b>
                    </li>
                  </ol>
                  <div className="dt-scale">
                    <span>
                      Free value
                      <b>3</b>
                    </span>
                    <i>
                      <b />
                    </i>
                    <span>
                      Promo
                      <b>3</b>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </li>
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
          <li data-item="">
            <button type="button" aria-expanded="false" aria-controls="outcome-7">
              <span>Coming from Kajabi?</span>
              <i className="plus" aria-hidden="true" />
            </button>
            <div className="index-more">
              <div>
                {" "}
                <p>How to import your published lessons</p>
                <i className="bar">
                  <b />
                </i>
              </div>
            </div>
            <div className="index-vis" id="outcome-7">
              <div>
                <div className="dm dm-kajabi" role="img" aria-label="Published lessons move across from Kajabi into a HighLevel course. Quizzes stay behind, marked to rebuild">
                  <div className="w dj-from">
                    <header className="w-bar">
                      <b>Kajabi</b>
                    </header>
                    <ul>
                      <li style={{ '--n': "0" } as React.CSSProperties}>
                        <Icon name="play" />
                        <span>Lesson 1</span>
                      </li>
                      <li style={{ '--n': "1" } as React.CSSProperties}>
                        <Icon name="play" />
                        <span>Lesson 2</span>
                      </li>
                      <li style={{ '--n': "2" } as React.CSSProperties}>
                        <Icon name="play" />
                        <span>Lesson 3</span>
                      </li>
                      <li style={{ '--n': "3" } as React.CSSProperties}>
                        <Icon name="play" />
                        <span>Lesson 4</span>
                      </li>
                      <li style={{ '--n': "4" } as React.CSSProperties}>
                        <Icon name="play" />
                        <span>Lesson 5</span>
                      </li>
                    </ul>
                    <p className="dj-rest">
                      <span>Quizzes and assignments</span>
                      <em className="u-tag tag-paid">Rebuild</em>
                    </p>
                  </div>
                  <div className="w dj-to">
                    <span className="u-cover ">
                      <svg className="wave" viewBox="0 0 264 100" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M3.0 48.0V52.0M9.0 42.4V57.6M15.0 39.2V60.8M21.0 41.3V58.7M27.0 44.7V55.3M33.0 43.0V57.0M39.0 35.3V64.7M45.0 28.4V71.6M51.0 31.2V68.8M57.0 40.5V59.5M63.0 20.5V79.5M69.0 9.6V90.4M75.0 16.2V83.8M81.0 36.4V63.6M87.0 28.4V71.6M93.0 20.7V79.3M99.0 27.3V72.7M105.0 38.5V61.5M111.0 41.9V58.1M117.0 34.0V66.0M123.0 23.4V76.6M129.0 23.2V76.8M135.0 39.1V60.9M141.0 20.6V79.4M147.0 4.1V95.9M153.0 7.2V92.8M159.0 28.1V71.9M165.0 31.9V68.1M171.0 19.0V81.0M177.0 22.6V77.4M183.0 34.8V65.2M189.0 42.7V57.3M195.0 40.6V59.4M201.0 32.7V67.3M207.0 29.7V70.3M213.0 37.9V62.1M219.0 34.4V65.6M225.0 22.7V77.3M231.0 22.8V77.2M237.0 34.0V66.0M243.0 43.4V56.6M249.0 37.5V62.5M255.0 40.2V59.8M261.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
                      </svg>
                      <b>Your free course</b>
                    </span>
                    <ul>
                      <li style={{ '--n': "0" } as React.CSSProperties}>
                        <i className="u-tick on">
                          <Icon name="check" />
                        </i>
                        <span>Lesson 1</span>
                      </li>
                      <li style={{ '--n': "1" } as React.CSSProperties}>
                        <i className="u-tick on">
                          <Icon name="check" />
                        </i>
                        <span>Lesson 2</span>
                      </li>
                      <li style={{ '--n': "2" } as React.CSSProperties}>
                        <i className="u-tick on">
                          <Icon name="check" />
                        </i>
                        <span>Lesson 3</span>
                      </li>
                      <li style={{ '--n': "3" } as React.CSSProperties}>
                        <i className="u-tick on">
                          <Icon name="check" />
                        </i>
                        <span>Lesson 4</span>
                      </li>
                      <li style={{ '--n': "4" } as React.CSSProperties}>
                        <i className="u-tick on">
                          <Icon name="check" />
                        </i>
                        <span>Lesson 5</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
