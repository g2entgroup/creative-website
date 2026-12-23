import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { Container } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';

export default function Creators() {
  return (
    <Layout 
      title="Creators - Own Your Craft, Own Your IP" 
      description="On Creative TV, keep your revenue and IP. Grow your audience and build a lasting business."
    >
      <div className="creators-page">
        <Container>
          <div className="creators-page__content">
            <div className="creators-page__header">
              <span className="creators-page__tagline">Own Your Craft, Own Your IP</span>
              <h1 className="creators-page__headline">
                Stop Being a Product. <br/>Start Being a Platform.
              </h1>
              <p className="creators-page__subheadline">
                On Creative Platform, keep 100% of revenue and your IP. Grow your audience and build a lasting business from your first upload.
              </p>
            </div>

            <div className="creators-page__section">
              <h2 className="creators-page__section-title">What You Can Do (Free Account)</h2>
              <ul className="creators-page__features-list">
                <li className="creators-page__feature-item">
                  <FontAwesomeIcon icon={faCheckCircle} className="creators-page__check-icon" />
                  <span>
                    <strong>Reliable Hosting:</strong> Upload video, podcasts, and films safely.
                  </span>
                </li>
                <li className="creators-page__feature-item">
                  <FontAwesomeIcon icon={faCheckCircle} className="creators-page__check-icon" />
                  <span>
                    <strong>IP Management:</strong> Register work and secure your rights.
                  </span>
                </li>
                <li className="creators-page__feature-item">
                  <FontAwesomeIcon icon={faCheckCircle} className="creators-page__check-icon" />
                  <span>
                    <strong>Collaborative Splits:</strong> Split earnings with your team automatically.
                  </span>
                </li>
                <li className="creators-page__feature-item">
                  <FontAwesomeIcon icon={faCheckCircle} className="creators-page__check-icon" />
                  <span>
                    <strong>Launch Your meToken:</strong> Launch your meToken and grow a supporter community.
                  </span>
                </li>
              </ul>
            </div>

            <div className="creators-page__section creators-page__section--upgrade">
              <h2 className="creators-page__section-title">
                Legacy Creator Membership
              </h2>
              <p>New signups for this legacy membership are paused.</p>
              <ul className="creators-page__features-list">
                <li className="creators-page__feature-item">
                  <FontAwesomeIcon icon={faCheckCircle} className="creators-page__check-icon" />
                  <span>
                    <strong>Go Live:</strong> Go live and stream to your fans.
                  </span>
                </li>
                <li className="creators-page__feature-item">
                  <FontAwesomeIcon icon={faCheckCircle} className="creators-page__check-icon" />
                  <span>
                    <strong>The AI Agent Factory:</strong> AI agents that run business tasks for you.
                  </span>
                </li>
                <li className="creators-page__feature-item">
                  <FontAwesomeIcon icon={faCheckCircle} className="creators-page__check-icon" />
                  <span>
                    <strong>Prediction Markets:</strong> Fans call your next milestone and ride along with your journey.
                  </span>
                </li>
              </ul>
            </div>

            <div className="creators-page__section">
              <h2 className="creators-page__section-title">Next Steps &amp; Resources</h2>
              <p>
                Getting started takes only a few minutes: sign in with email or social login via
                Alchemy Account Kit, publish your first video using Livepeer&apos;s resumable upload
                pipeline, and register your rights or collaborator splits on Base before promoting
                your release. When earnings arrive, track balances and export clean records through
                Creative Finance.
              </p>
              <ul className="creators-page__features-list">
                <li>
                  <Link to="/community/tutorials/creator-guide">Creator Onboarding Guide</Link> — Step-by-step setup walkthrough
                </li>
                <li>
                  <Link to="/creativetv/intro">Creative TV Documentation</Link> — Uploading, livestreaming, and token-gating
                </li>
                <li>
                  <Link to="/creativetv/monetization-and-ip">Monetization, Splits &amp; Programmable IP</Link> — Story Protocol, meTokens, and splits
                </li>
                <li>
                  <Link to="/finance/intro">Creative Finance Documentation</Link> — USDC management, vaults, and tax exports
                </li>
                <li>
                  <Link to="/blog/music-and-video-collaborator-splits-guide">Collaborator Splits Before Release Day</Link> — Structuring fair splits and metadata
                </li>
                <li>
                  <Link to="/blog/browser-video-editing-local-first-pixels">Editing Video Locally With Pixels</Link> — WebGPU and WebCodecs without cloud uploads
                </li>
                <li>
                  <Link to="/how-it-works">How It Works</Link> · <Link to="/blog">Blog &amp; Guides</Link> · <Link to="/contact">Contact Us</Link>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>
    </Layout>
  );
}
