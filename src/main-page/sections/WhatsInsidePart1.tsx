import type React from 'react';
import { Icon } from './Icon';

export function WhatsInsidePart1() {
  return (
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
  );
}
