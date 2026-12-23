import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function ContactPage() {
  return (
    <Layout
      title="Contact Us"
      description="Get in touch with Creative Platform for creator support, brand partnerships, technical questions, press inquiries, and legal requests.">
      <main className="container margin-vert--xl">
        <h1>Contact Us</h1>
        <p className="margin-bottom--lg">
          Whether you are an independent creator setting up your channel, a brand exploring a
          partnership, a developer contributing to our open-source ecosystem, or a member of the
          press, here is how to reach the Creative Platform team.
        </p>

        <div className="row">
          <div className="col col--6 margin-bottom--lg">
            <article className="card" aria-labelledby="direct-email-heading" style={{height: '100%'}}>
              <div className="card__header">
                <h2 id="direct-email-heading">Direct Email</h2>
                <p>General inquiries, support, partnerships &amp; legal</p>
              </div>
              <div className="card__body">
                <p>
                  Email our team directly for private inquiries, creator onboarding help, brand
                  collaboration proposals, press requests, and privacy or terms questions:
                </p>
                <p>
                  <strong>
                    <a href="mailto:creatives@creativeplatform.xyz">
                      creatives@creativeplatform.xyz
                    </a>
                  </strong>
                </p>
                <p>
                  Please include your channel handle, wallet address (never send private keys or
                  seed phrases), or organization details so we can respond efficiently.
                </p>
              </div>
            </article>
          </div>

          <div className="col col--6 margin-bottom--lg">
            <article className="card" aria-labelledby="community-channels-heading" style={{height: '100%'}}>
              <div className="card__header">
                <h2 id="community-channels-heading">Community &amp; Developer Channels</h2>
                <p>Real-time collaboration and open governance</p>
              </div>
              <div className="card__body">
                <ul>
                  <li>
                    <strong>Discord:</strong>{' '}
                    <a
                      href="https://discord.com/servers/creative-779364937503604777"
                      target="_blank"
                      rel="noopener noreferrer">
                      Join the Creative Discord
                    </a>{' '}
                    for support, community calls (1st Monday of each month, 8:00 PM EST), and
                    contributor onboarding.
                  </li>
                  <li>
                    <strong>GitHub:</strong>{' '}
                    <a
                      href="https://github.com/creativeplatform"
                      target="_blank"
                      rel="noopener noreferrer">
                      github.com/creativeplatform
                    </a>{' '}
                    for repositories, issues, and documentation contributions.
                  </li>
                  <li>
                    <strong>LinkedIn:</strong>{' '}
                    <a
                      href="https://www.linkedin.com/company/creativeplatform"
                      target="_blank"
                      rel="noopener noreferrer">
                      Creative Platform on LinkedIn
                    </a>{' '}
                    for company updates and partnership announcements.
                  </li>
                </ul>
              </div>
            </article>
          </div>

          <div className="col col--6 margin-bottom--lg">
            <article className="card" aria-labelledby="resources-heading" style={{height: '100%'}}>
              <div className="card__header">
                <h2 id="resources-heading">Documentation &amp; Resources</h2>
              </div>
              <div className="card__body">
                <ul>
                  <li>
                    <Link to="/community/intro">Community Documentation</Link>
                  </li>
                  <li>
                    <Link to="/creativetv/intro">Creative TV Documentation</Link>
                  </li>
                  <li>
                    <Link to="/finance/intro">Creative Finance Documentation</Link>
                  </li>
                  <li>
                    <Link to="/team">Meet the Team</Link>
                  </li>
                  <li>
                    <Link to="/blog">Creative Platform Blog</Link>
                  </li>
                </ul>
              </div>
            </article>
          </div>

          <div className="col col--6 margin-bottom--lg">
            <article className="card" aria-labelledby="entities-heading" style={{height: '100%'}}>
              <div className="card__header">
                <h2 id="entities-heading">Operating Entities &amp; Legal</h2>
              </div>
              <div className="card__body">
                <p>
                  <strong>Software &amp; Platform:</strong> Creative Platform, Inc.
                </p>
                <p>
                  <strong>Community &amp; Governance:</strong> Creative Organization DAO LLC
                </p>
                <ul>
                  <li>
                    <Link to="/community/legal/privacy-policy">Privacy Policy</Link>
                  </li>
                  <li>
                    <Link to="/community/legal/terms-conditions">Terms &amp; Conditions</Link>
                  </li>
                  <li>
                    <Link to="/community/legal/cookie-policy">Cookie Policy</Link>
                  </li>
                  <li>
                    <Link to="/community/legal/aml-kyc">AML &amp; KYC Policy</Link>
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </main>
    </Layout>
  );
}
