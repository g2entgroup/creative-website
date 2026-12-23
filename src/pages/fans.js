import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { Container } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function Fans() {
  const {siteConfig} = useDocusaurusContext();
  
  return (
    <Layout 
      title="Fans - From Viewer to Superfan" 
      description="Discover creators on Creative Platform, hold meTokens for exclusive access, and take part in the community."
    >
      <div className="fans-page">
        <Container>
          <div className="fans-page__content">
            <div className="fans-page__header">
              <span className="fans-page__tagline">From Viewer to Superfan</span>
              <h1 className="fans-page__headline">
                Don't Just Watch. <br/>Show Up for Creators You Love.
              </h1>
              <p className="fans-page__subheadline">
                Discover new work across Creative Platform, back creators you believe in, and unlock member-only streams and premium content on Creative TV.
              </p>
            </div>

            <div className="fans-page__section">
              <h2 className="fans-page__section-title">What You Can Do (Free Account)</h2>
              <ul className="fans-page__features-list">
                <li className="fans-page__feature-item">
                  <FontAwesomeIcon icon={faCheckCircle} className="fans-page__check-icon" />
                  <span>
                    <strong>Discovery:</strong> Explore shows, music, podcasts, and live streams on Creative TV.
                  </span>
                </li>
                <li className="fans-page__feature-item">
                  <FontAwesomeIcon icon={faCheckCircle} className="fans-page__check-icon" />
                  <span>
                    <strong>Collect:</strong> Hold a creator&apos;s meToken to back them and unlock exclusive live streams and premium content.
                  </span>
                </li>
                <li className="fans-page__feature-item">
                  <FontAwesomeIcon icon={faCheckCircle} className="fans-page__check-icon" />
                  <span>
                    <strong>Participate:</strong> Comment on the shows and music you love and join the conversation in the feed. Take part in Prediction Markets—call the next milestone and ride along with a creator&apos;s journey.
                  </span>
                </li>
              </ul>
            </div>

            <div className="fans-page__section fans-page__section--upgrade">
              <h2 className="fans-page__section-title">
                Legacy Professional Membership
              </h2>
              <p>New signups for this legacy membership are paused.</p>
              <ul className="fans-page__features-list">
                <li className="fans-page__feature-item">
                  <FontAwesomeIcon icon={faCheckCircle} className="fans-page__check-icon" />
                  <span>
                    <strong>Pro Tools:</strong> Deeper analytics and fan tools to follow the creators you care about.
                  </span>
                </li>
                <li className="fans-page__feature-item">
                  <FontAwesomeIcon icon={faCheckCircle} className="fans-page__check-icon" />
                  <span>
                    <strong>Exclusive Opportunities:</strong> Early access to new releases, drops, and community programs.
                  </span>
                </li>
                <li className="fans-page__feature-item">
                  <FontAwesomeIcon icon={faCheckCircle} className="fans-page__check-icon" />
                  <span>
                    <strong>Ecosystem Access:</strong> Expanded membership perks and a voice in Creative Organization DAO governance.
                  </span>
                </li>
              </ul>
              <p className="fans-page__disclaimer">
                Holding a meToken is for access and community participation—not an investment or ownership stake in a creator.
              </p>
            </div>

            <div className="fans-page__section">
              <h2 className="fans-page__section-title">Next Steps &amp; Resources</h2>
              <p>
                Explore original releases on Creative TV without needing browser extensions or seed
                phrases. As you discover artists you want to back, Unlock Protocol memberships and
                creator meTokens give you verifiable access to live events, behind-the-scenes
                content, and community governance on Base.
              </p>
              <ul className="fans-page__features-list">
                <li>
                  <Link to="/how-it-works">How It Works</Link> — Learn how smart accounts, memberships, and governance connect
                </li>
                <li>
                  <Link to="/creativetv/intro">Creative TV Documentation</Link> — Discover livestreams and token-gated premieres
                </li>
                <li>
                  <Link to="/finance/intro">Creative Finance Documentation</Link> — Understand USDC wallets, fee tiers, and risk controls
                </li>
                <li>
                  <Link to="/community/dao/community">Community &amp; Contributors</Link> — Join monthly community calls and Snapshot votes
                </li>
                <li>
                  <Link to="/blog/direct-fan-memberships-unlock-protocol-metokens">Portable Membership Keys &amp; meTokens</Link> — Direct patronage vs. closed platforms
                </li>
                <li>
                  <Link to="/blog/music-curation-mixtapes-direct-discovery">Human Music Curation &amp; Mixtapes</Link> — Moving beyond passive algorithms
                </li>
                <li>
                  <Link to="/blog">Blog &amp; Guides</Link> · <Link to="/contact">Contact Us</Link>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>
    </Layout>
  );
}
