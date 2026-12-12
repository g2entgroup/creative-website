import React from 'react';
import Layout from '@theme/Layout';

export default function TeamPage() {
  return (
    <Layout
      title="Team"
      description="Meet Gawain Bracy II, founder and CEO of Creative Platform.">
      <main className="container margin-vert--xl">
        <h1>Team</h1>
        <div className="row">
          <div className="col col--8">
            <article className="card" aria-labelledby="founder-name">
              <div className="card__header">
                <h2 id="founder-name">Gawain “G2” Bracy II</h2>
                <p>Founder and CEO, Creative Platform, Inc.</p>
              </div>
              <div className="card__body">
                <p>
                  Gawain is a music producer and technologist who founded Creative Platform
                  and Creative Organization DAO. His experience producing music for Disney
                  and Interscope shaped his focus on helping independent artists reach fans
                  directly and earn from work they own.
                </p>
                <p>
                  At Creative Platform, he builds AI agents that help creative professionals
                  handle business tasks so they can spend more time making things.
                </p>
              </div>
              <div className="card__footer">
                <a
                  className="button button--secondary"
                  href="https://www.linkedin.com/in/gawain-bracy-ii/"
                  target="_blank"
                  rel="noopener noreferrer">
                  View Gawain’s LinkedIn profile
                </a>
              </div>
            </article>
          </div>
        </div>
      </main>
    </Layout>
  );
}
