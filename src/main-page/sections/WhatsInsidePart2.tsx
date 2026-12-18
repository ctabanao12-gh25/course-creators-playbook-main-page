import type React from 'react';
import { Icon } from './Icon';

export function WhatsInsidePart2() {
  return (
    <li data-item="">
      <button type="button" aria-expanded="false" aria-controls="outcome-7">
        <span>The Kajabi importer</span>
        <i className="plus" aria-hidden="true" />
      </button>
      <div className="index-more">
        <div>
          {" "}
          <p>that brings over your published lessons, so you don’t start from scratch</p>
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
  );
}
