import type React from 'react';

export function WhatsInsidePart4() {
  return (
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
  );
}
