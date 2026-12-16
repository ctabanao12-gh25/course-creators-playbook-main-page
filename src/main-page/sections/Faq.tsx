export function Faq() {
  return (
    <section className="section faq" id="faq" data-section="">
      <div className="wrap">
        <h2>FAQ</h2>
        <div className="qa">
          <details name="faq">
            <summary>
              Do I need a HighLevel account?
              <i aria-hidden="true" />
            </summary>
            <p>
              {"Not to watch. To install the snapshot and build along, yes. You can start a free "}
              <span className="nb">14-day</span>
              {" trial."}
            </p>
          </details>
          <details name="faq">
            <summary>
              How long is it?
              <i aria-hidden="true" />
            </summary>
            <p>
              <span className="nb">10 lessons</span>
              , about 30 minutes of video.
            </p>
          </details>
          <details name="faq">
            <summary>
              I’m on Kajabi. Can I bring my course?
              <i aria-hidden="true" />
            </summary>
            <p>Yes. The Kajabi importer brings over your published lessons. Quizzes and assignments need to be rebuilt.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
