import { links } from '../links';
import { Icon } from './Icon';

export function Hero() {
  return (
    <section className="hero" data-hero="" data-dark="">
      <div className="wrap hero-split">
        <div className="hero-copy">
          <p className="eyebrow">For coaches and course creators who sell what they know</p>
          <h1>
            <span className="hl-line">
              {"Free playbook: Launch your free course and community in one place, with a "}
              <span className="nb">1-click</span>
              {" snapshot"}
            </span>
          </h1>
          <p className="sub">Paying one app for your community, another for your course, and a third for emails? Learn how to run all three in HighLevel in 10 short lessons, plus get pre-built, ready-to-use templates.</p>
        </div>
        <form className="lead-form glass" id="get-the-playbook" method="post" noValidate data-lead-form="" data-next={links.thankYou}>
          <div className="field">
            <label htmlFor="first_name">First name</label>
            <span className="control">
              <input id="first_name" name="first_name" type="text" autoComplete="given-name" maxLength={60} required aria-describedby="first_name-error" />
              <i className="ok" aria-hidden="true">
                <svg className="icon i-check" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.6 6.3 5 8.7l4.5-5.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
                </svg>
              </i>
            </span>
            <p className="error" id="first_name-error" data-hint="Enter your first name." />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <span className="control">
              <input id="email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="email-error" />
              <i className="ok" aria-hidden="true">
                <svg className="icon i-check" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.6 6.3 5 8.7l4.5-5.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
                </svg>
              </i>
            </span>
            <p className="error" id="email-error" data-hint="Enter an email address, like name@example.com." />
          </div>
          <div className="field">
            <label htmlFor="phone">
              {"Mobile phone "}
              <span>(optional)</span>
            </label>
            <span className="control">
              <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" aria-describedby="phone-error" />
              <i className="ok" aria-hidden="true">
                <svg className="icon i-check" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.6 6.3 5 8.7l4.5-5.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
                </svg>
              </i>
            </span>
            <p className="error" id="phone-error" data-hint="Enter a full phone number, or leave this blank." />
          </div>
          <div className="consent-row">
            <div>
              <label className="consent">
                <input type="checkbox" name="sms_consent" value="yes" />
                <span className="box">
                  <svg className="icon i-check" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2.6 6.3 5 8.7l4.5-5.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
                  </svg>
                </span>
                <span>
                  <mark>SMS consent wording goes here once approved</mark>
                </span>
              </label>
            </div>
          </div>
          <button className="btn" type="submit">
            <span>Send me the playbook</span>
            <svg className="icon i-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path className="shaft" d="M3 8h9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="m8.5 4.2 3.8 3.8-3.8 3.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <i className="btn-wait" />
          </button>
          <p className="under">Free. Your access link arrives by email in about a minute.</p>
          <p className="form-status" role="alert" data-status="" />
        </form>
      </div>
      <div className="wrap hero-stage" data-tour="">
        <button className="pause" type="button" data-pause="" aria-label="Pause animation">
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path className="p1" d="M4.5 3h2.4v10H4.5zM9.1 3h2.4v10H9.1z" />
            <path className="p2" d="M5 2.8v10.4L13 8z" />
          </svg>
        </button>
        <div className="rim" data-hero-app="" role="img" aria-label="An example HighLevel community. A pointer likes a new member's introduction, opens the wins channel, then opens the course and plays lesson 1 of 10">
          <div className="u-app " data-view="feed">
            <aside className="u-side">
              <span className="u-group">
                <span className="u-badge">
                  <Icon name="users" />
                </span>
                <b>
                  <span data-community="">Your community</span>
                </b>
                <Icon name="down" className="mute" />
              </span>
              <span className="u-nav on" data-all="">
                <Icon name="home" />
                All posts
              </span>
              <span className="u-cap">
                Channels
                <Icon name="plus" />
              </span>
              <div className="u-chans">
                <span className="u-chan " data-chan="announcements">
                  <Icon name="announcements" />
                  <span>Announcements</span>
                </span>
                <span className="u-chan " data-chan="introductions">
                  <Icon name="introductions" />
                  <span>Introductions</span>
                  <i>1</i>
                </span>
                <span className="u-chan " data-chan="wins">
                  <Icon name="wins" />
                  <span>Wins</span>
                  <i>3</i>
                </span>
              </div>
              <span className="u-cap u-cap-end">Course</span>
              <span className="u-playbook" data-playbook="">
                <i className="u-go">
                  <Icon name="lock" className="i-lock" />
                  <Icon name="play" className="i-play" />
                </i>
                <span>
                  <b>Course Creator’s Playbook</b>
                  <small>Lesson 1</small>
                </span>
              </span>
            </aside>
            <div className="u-main">
              <div className="u-top">
                <div className="u-tabs">
                  <span data-tab="Discussion" className="on">Discussion</span>
                  <span data-tab="Learning">Learning</span>
                  <span data-tab="Members">Members</span>
                  <span data-tab="About">About</span>
                </div>
                <span className="u-search">
                  <Icon name="search" />
                  Search
                </span>
                <Icon name="bell" className="u-bell" />
                <span className="av av-me " data-initials="">Y</span>
              </div>
              <div className="u-views">
                <div className="u-feed">
                  <div className="u-col">
                    <div className="u-compose">
                      <span className="av av-me " data-initials="">Y</span>
                      <span>Write something</span>
                      <Icon name="image" className="mute" />
                      <Icon name="link" className="mute" />
                    </div>
                    <div className="u-new" data-new="">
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
                          </span>
                          <span className="u-share">
                            <Icon name="share" />
                            Share
                          </span>
                        </footer>
                      </article>
                    </div>
                    <div className="u-fold">
                      <div>
                        <article className="u-post ">
                          <span className="u-pinned">
                            <Icon name="pin" />
                            Pinned
                          </span>
                          <header>
                            <span className="av av-me " data-initials="">Y</span>
                            <span className="u-by">
                              <b data-creator="">You</b>
                              <small>posted in Announcements</small>
                            </span>
                            <time>2d</time>
                            <Icon name="dots" className="mute" />
                          </header>
                          <strong className="u-title">Welcome. Here’s what to do first</strong>
                          <div className="u-body">
                            <ol className="u-steps">
                              <li>Say hi in Introductions</li>
                              <li>Watch lesson 1</li>
                              <li>Post your first win</li>
                            </ol>
                          </div>
                          <footer>
                            <span className="u-react" data-like="">
                              <span className="stack">
                                <span className="av tone-2 ">ML</span>
                                <span className="av tone-3 ">EC</span>
                                <span className="av tone-4 ">TB</span>
                              </span>
                              <Icon name="like" />
                              Like
                              <i className="u-count">1</i>
                            </span>
                            <span>
                              <Icon name="comment" />
                              Comment
                              <i>6</i>
                            </span>
                            <span className="u-share">
                              <Icon name="share" />
                              Share
                            </span>
                          </footer>
                        </article>
                      </div>
                    </div>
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
                  <div className="u-rail">
                    <div className="u-card u-about">
                      <span className="u-cover ">
                        <svg className="wave" viewBox="0 0 264 100" preserveAspectRatio="none" aria-hidden="true">
                          <path d="M3.0 48.0V52.0M9.0 42.4V57.6M15.0 39.2V60.8M21.0 41.3V58.7M27.0 44.7V55.3M33.0 43.0V57.0M39.0 35.3V64.7M45.0 28.4V71.6M51.0 31.2V68.8M57.0 40.5V59.5M63.0 20.5V79.5M69.0 9.6V90.4M75.0 16.2V83.8M81.0 36.4V63.6M87.0 28.4V71.6M93.0 20.7V79.3M99.0 27.3V72.7M105.0 38.5V61.5M111.0 41.9V58.1M117.0 34.0V66.0M123.0 23.4V76.6M129.0 23.2V76.8M135.0 39.1V60.9M141.0 20.6V79.4M147.0 4.1V95.9M153.0 7.2V92.8M159.0 28.1V71.9M165.0 31.9V68.1M171.0 19.0V81.0M177.0 22.6V77.4M183.0 34.8V65.2M189.0 42.7V57.3M195.0 40.6V59.4M201.0 32.7V67.3M207.0 29.7V70.3M213.0 37.9V62.1M219.0 34.4V65.6M225.0 22.7V77.3M231.0 22.8V77.2M237.0 34.0V66.0M243.0 43.4V56.6M249.0 37.5V62.5M255.0 40.2V59.8M261.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
                        </svg>
                        <b>Your free course</b>
                      </span>
                      <div>
                        <b>
                          <span data-community="">Your community</span>
                        </b>
                        <p>A free place where new followers meet you.</p>
                        <span className="u-members">
                          <span className="stack">
                            <span className="av tone-1 ">PS</span>
                            <span className="av tone-2 ">ML</span>
                            <span className="av tone-3 ">EC</span>
                            <span className="av tone-4 ">TB</span>
                            <span className="av tone-5 ">AK</span>
                          </span>
                          <small>Members</small>
                        </span>
                      </div>
                    </div>
                    <div className="u-card u-learn">
                      <span className="u-cap">Free course</span>
                      <b>Your one big promise</b>
                      <span className="u-row">
                        <i className="u-tick on">
                          <Icon name="check" />
                        </i>
                        Lesson 1
                      </span>
                      <span className="u-row">
                        <i className="u-tick">
                          <Icon name="check" />
                        </i>
                        Lesson 2
                      </span>
                      <span className="u-row">
                        <i className="u-tick">
                          <Icon name="check" />
                        </i>
                        Lesson 3
                      </span>
                    </div>
                  </div>
                </div>
                <div className="u-course">
                  <div className="u-player">
                    <div className="u-screen">
                      <svg className="wave" viewBox="0 0 360 100" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M3.0 48.0V52.0M9.0 43.3V56.7M15.0 40.6V59.4M21.0 42.4V57.6M27.0 45.2V54.8M33.0 43.8V56.2M39.0 37.3V62.7M45.0 31.3V68.7M51.0 33.7V66.3M57.0 41.6V58.4M63.0 24.4V75.6M69.0 14.8V85.2M75.0 20.4V79.6M81.0 37.9V62.1M87.0 30.8V69.2M93.0 23.7V76.3M99.0 29.5V70.5M105.0 39.4V60.6M111.0 42.4V57.6M117.0 35.1V64.9M123.0 25.0V75.0M129.0 24.6V75.4M135.0 39.5V60.5M141.0 21.4V78.6M147.0 4.7V95.3M153.0 7.1V92.9M159.0 27.7V72.3M165.0 31.2V68.8M171.0 17.1V82.9M177.0 20.3V79.7M183.0 33.2V66.8M189.0 41.9V58.1M195.0 39.2V60.8M201.0 29.1V70.9M207.0 24.4V75.6M213.0 34.4V65.6M219.0 28.5V71.5M225.0 9.3V90.7M231.0 6.2V93.8M237.0 22.1V77.9M243.0 38.3V61.7M249.0 20.8V79.2M255.0 19.2V80.8M261.0 30.0V70.0M267.0 41.4V58.6M273.0 42.4V57.6M279.0 37.9V62.1M285.0 32.2V67.8M291.0 35.7V64.3M297.0 39.0V61.0M303.0 25.2V74.8M309.0 20.5V79.5M315.0 28.4V71.6M321.0 43.4V56.6M327.0 34.8V65.2M333.0 32.6V67.4M339.0 38.0V62.0M345.0 44.5V55.5M351.0 46.3V53.7M357.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
                      </svg>
                      <b>Welcome</b>
                      <i className="u-start">
                        <Icon name="play" />
                        <Icon name="pause" />
                      </i>
                      <span className="u-time">
                        <i />
                      </span>
                    </div>
                    <b className="u-course-name">Course Creator’s Playbook</b>
                  </div>
                  <ol>
                    <li data-lesson="1">
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Welcome</span>
                    </li>
                    <li data-lesson="2">
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Build your first community</span>
                    </li>
                    <li data-lesson="3">
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Build a free course and embed it in your community</span>
                    </li>
                    <li data-lesson="4">
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Make a welcome post (the right way)</span>
                    </li>
                    <li data-lesson="5">
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Build a lander to funnel in members</span>
                    </li>
                    <li data-lesson="6">
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Build a welcome workflow</span>
                    </li>
                    <li data-lesson="7">
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Mechanisms for ascension</span>
                    </li>
                    <li data-lesson="8">
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Empower and engage your community</span>
                    </li>
                    <li data-lesson="9">
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Promote your community</span>
                    </li>
                    <li data-lesson="10">
                      <i>
                        <Icon name="play" />
                      </i>
                      <span>Conclusion</span>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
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
    </section>
  );
}
