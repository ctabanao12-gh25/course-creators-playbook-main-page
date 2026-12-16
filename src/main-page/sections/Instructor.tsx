import haplin from '../assets/haplin.webp';

export function Instructor() {
  return (
    <section className="section instructor" id="instructor" data-section="">
      <div className="wrap instructor-grid">
        <figure className="portrait">
          <img src={haplin} alt="Haplin" width={1080} height={1611} loading="lazy" />
        </figure>
        <div className="instructor-copy">
          <h2>Meet your instructor</h2>
          <p className="lead">Haplin walks you through every click on screen. You can pause, build alongside him, and have your community live by the final lesson.</p>
          <div className="trust">
            <h3>Why is this free?</h3>
            <p>The playbook runs on HighLevel. We’d rather show you what it does than tell you. Watch it, build it, and keep the playbook either way.</p>
          </div>
          <a className="btn" href="#get-the-playbook" data-to-form="">
            <span>Send me the playbook</span>
            <svg className="icon i-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path className="shaft" d="M3 8h9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="m8.5 4.2 3.8 3.8-3.8 3.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
