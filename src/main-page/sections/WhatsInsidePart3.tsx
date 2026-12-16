import type React from 'react';
import { Icon } from './Icon';

export function WhatsInsidePart3() {
  return (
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
  );
}
