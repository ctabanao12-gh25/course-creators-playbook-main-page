import { Icon } from './Icon';

export function Bridge() {
  return (
    <section className="section bridge">
      <div className="wrap">
        <div className="bridge-copy">
          <h2>You don’t need more content. You need one place to send the people who already like it.</h2>
          <div className="prose">
            <p>You post. People comment. Then your link in bio sends them to a sales page they’re not ready for, or a group they forget about by Friday.</p>
            <p>It’s not your content. It’s the missing middle: a free place where new followers meet you, get a quick win, and see what you sell next.</p>
            <p>This playbook builds that middle, one step at a time.</p>
          </div>
        </div>
        <div className="trio" data-bridge="" data-state="filled" role="img" aria-label="Three people comment on a social post, then join the creator's free community, where they can see the paid offer">
          <div className="panel p-post">
            <header>
              <span className="av av-me " data-initials="">Y</span>
              <b data-creator="">You</b>
              <Icon name="dots" className="mute" />
            </header>
            <div className="p-art">
              <b>Comment JOIN for my free course</b>
              <svg className="wave" viewBox="0 0 204 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3.0 48.0V52.0M9.0 41.5V58.5M15.0 37.9V62.1M21.0 40.3V59.7M27.0 44.2V55.8M33.0 42.3V57.7M39.0 33.5V66.5M45.0 25.7V74.3M51.0 29.0V71.0M57.0 39.6V60.4M63.0 17.3V82.7M69.0 5.5V94.5M75.0 13.2V86.8M81.0 35.4V64.6M87.0 27.0V73.0M93.0 19.0V81.0M99.0 26.4V73.6M105.0 38.2V61.8M111.0 41.8V58.2M117.0 34.1V65.9M123.0 24.1V75.9M129.0 24.4V75.6M135.0 39.8V60.2M141.0 23.4V76.6M147.0 10.0V90.0M153.0 14.1V85.9M159.0 32.2V67.8M165.0 36.0V64.0M171.0 27.9V72.1M177.0 31.9V68.1M183.0 40.6V59.4M189.0 45.6V54.4M195.0 45.6V54.4M201.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <ul>
              <li>
                <span data-from="a">
                  <span className="av tone-1 ">PS</span>
                </span>
                <p>
                  <b>Priya Shah</b>
                  {" JOIN"}
                </p>
              </li>
              <li>
                <span data-from="b">
                  <span className="av tone-2 ">ML</span>
                </span>
                <p>
                  <b>Marcus Lee</b>
                  {" JOIN please"}
                </p>
              </li>
              <li>
                <span data-from="d">
                  <span className="av tone-4 ">TB</span>
                </span>
                <p>
                  <b>Tom Becker</b>
                  {" JOIN"}
                </p>
              </li>
            </ul>
          </div>
          <span className="link" />
          <div className="panel p-home">
            <header>
              <span className="u-badge">
                <Icon name="users" />
              </span>
              <b>Free community</b>
              <Icon name="dots" className="mute" />
            </header>
            <div className="p-art">
              <b>
                <span data-community="">Your community</span>
              </b>
              <div className="faces">
                <span className="mover" data-to="a">
                  <span className="av tone-1 ">PS</span>
                </span>
                <span className="mover" data-to="b">
                  <span className="av tone-2 ">ML</span>
                </span>
                <span className="mover" data-to="d">
                  <span className="av tone-4 ">TB</span>
                </span>
              </div>
            </div>
            <ul>
              <li>
                <div className="joined">
                  <i className="u-tick on">
                    <Icon name="check" />
                  </i>
                  <p>
                    <b>Priya Shah</b>
                    {" joined"}
                  </p>
                </div>
              </li>
              <li>
                <div className="joined">
                  <i className="u-tick on">
                    <Icon name="check" />
                  </i>
                  <p>
                    <b>Marcus Lee</b>
                    {" joined"}
                  </p>
                </div>
              </li>
              <li>
                <div className="joined">
                  <i className="u-tick on">
                    <Icon name="check" />
                  </i>
                  <p>
                    <b>Tom Becker</b>
                    {" joined"}
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <span className="link" />
          <div className="panel p-offer">
            <header>
              <Icon name="card" />
              <b>Paid offer</b>
              <Icon name="dots" className="mute" />
            </header>
            <div className="p-art">
              <b>Your paid offer</b>
              <svg className="wave" viewBox="0 0 204 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3.0 48.0V52.0M9.0 41.5V58.5M15.0 37.9V62.1M21.0 40.3V59.7M27.0 44.2V55.8M33.0 42.3V57.7M39.0 33.5V66.5M45.0 25.7V74.3M51.0 29.0V71.0M57.0 39.6V60.4M63.0 17.3V82.7M69.0 5.5V94.5M75.0 13.2V86.8M81.0 35.4V64.6M87.0 27.0V73.0M93.0 19.0V81.0M99.0 26.4V73.6M105.0 38.2V61.8M111.0 41.8V58.2M117.0 34.1V65.9M123.0 24.1V75.9M129.0 24.4V75.6M135.0 39.8V60.2M141.0 23.4V76.6M147.0 10.0V90.0M153.0 14.1V85.9M159.0 32.2V67.8M165.0 36.0V64.0M171.0 27.9V72.1M177.0 31.9V68.1M183.0 40.6V59.4M189.0 45.6V54.4M195.0 45.6V54.4M201.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <div className="p-foot">
              <p>What you sell next</p>
              <span className="u-btn go">See the offer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
