import type React from 'react';
import { Icon } from './Icon';

export function WhatsInsidePart5() {
  return (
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
  );
}
