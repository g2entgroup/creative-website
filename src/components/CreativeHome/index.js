import React, { useEffect, useRef } from 'react';
import { bindHomepageInteractions } from './interactions';
import './home.css';
import SiteLink from '../SiteLink';

export default function CreativeHome() {
  const root = useRef(null);
  useEffect(() => bindHomepageInteractions(root.current), []);
  return (
    <div className="creative-home" id="top" ref={root}>
      <header>
        <nav id="homepage-nav" aria-label="Homepage sections">
          <SiteLink href={'#apps'}>Apps</SiteLink>
          <SiteLink href={'#read'}>{'News & Books'}</SiteLink>
          <SiteLink href={'#creative-ai'}>Creative AI</SiteLink>
          <SiteLink href={'#faq'}>FAQ</SiteLink>
        </nav>
      </header>
      <main>
        <div className={'hero'}>
          <img
            src={'/img/creative-home/artist-1340.webp'}
            srcSet={
              '/img/creative-home/artist-640.webp 640w, /img/creative-home/artist-960.webp 960w, /img/creative-home/artist-1340.webp 1340w, /img/creative-home/artist.webp 1774w'
            }
            sizes={'100vw'}
            width={1774}
            height={887}
            decoding={'async'}
            alt={''}
            {...{ fetchpriority: 'high' }}
          />
          <h1>
            Create.
            <br />
            Distribute.
            <br />
            Earn.
          </h1>
          <p>
            Make music and videos, reach new fans, and earn directly from your
            work.
          </p>
          <div className={'actions'}>
            <SiteLink className={'btn'} href={'https://tv.creativeplatform.xyz'}>
              <span className={'play'} />
              Launch Creative TV
            </SiteLink>
            <SiteLink className={'btn outline'} href={'#apps'}>
              Explore apps
            </SiteLink>
          </div>
        </div>
        <section id={'apps'}>
          <h2>
            One platform. <span className="apps-heading-second-line">Multiple apps.</span>
          </h2>
          <div className={'grid'}>
            <article data-app={'pixels'}>
              <svg viewBox={'0 0 64 64'} aria-hidden={'true'}>
                <path
                  d={
                    'M0 0h22v22H0zm22 22h20v20H22zm20 20h22v22H42zM42 0h22v22H42zM0 42h22v22H0z'
                  }
                />
              </svg>
              <h3>Creative Pixels</h3>
              <p>
                Turn a song idea or a few lines of lyrics into AI-generated
                clips for your next music video. Desktop Chrome only.
              </p>
              <SiteLink href={'https://create.creativeplatform.xyz'}>Open Pixels</SiteLink>
            </article>
            <article data-app={'tv'}>
              <svg viewBox={'0 0 64 64'} aria-hidden={'true'}>
                <rect y={'8'} width={'64'} height={'48'} rx={'12'} />
                <path d={'M25 20v24l20-12z'} fill={'#EE774D'} />
              </svg>
              <h3>Creative TV</h3>
              <p>
                Publish your latest video, stream a live show, or discover
                independent artists beyond your usual playlist.
              </p>
              <SiteLink href={'https://tv.creativeplatform.xyz'}>Watch Creative TV</SiteLink>
            </article>
            <article data-app={'finance'}>
              <svg viewBox={'0 0 64 64'} aria-hidden={'true'}>
                <ellipse cx={'32'} cy={'15'} rx={'29'} ry={'12'} />
                <path
                  d={
                    'M3 23q29 18 58 0v12q-29 19-58 0zm0 17q29 18 58 0v12q-29 19-58 0z'
                  }
                />
              </svg>
              <h3>Creative Finance</h3>
              <p>
                Follow your royalties, manage collaborator payouts, and withdraw
                earnings to your bank.
              </p>
              <SiteLink href={'https://finance.creativeplatform.xyz'}>Open Finance</SiteLink>
            </article>
            <article data-app={'mixtape'}>
              <svg viewBox={'0 0 64 64'} aria-hidden={'true'}>
                <rect y={'10'} width={'64'} height={'44'} rx={'9'} />
                <path d={'M15 38h34l5 10H10z'} fill={'#FACB80'} />
                <circle cx={'21'} cy={'26'} r={'6'} fill={'#FACB80'} />
                <circle cx={'43'} cy={'26'} r={'6'} fill={'#FACB80'} />
              </svg>
              <h3>Mixtape</h3>
              <p>
                Find songs worth passing on. Make a mix around a feeling, give
                it a name, and share it.
              </p>
              <SiteLink href={'https://mixtape.creativeplatform.xyz'}>Open Mixtape</SiteLink>
            </article>
          </div>
        </section>
        <section id={'roles'} aria-labelledby={'roles-title'}>
          <p className={'eyebrow'}>Creators · Fans · Brands</p>
          <h2 id={'roles-title'}>Find your place on Creative.</h2>
          <p className={'section-intro'}>
            Start free as a creator or fan. Paid memberships add tools and
            access for creators, fans, and brands.
          </p>
          <div
            className={'role-tabs'}
            role={'tablist'}
            aria-label={'Ways to use Creative'}
          >
            <button
              type={'button'}
              role={'tab'}
              id={'tab-creators'}
              aria-controls={'role-creators'}
              aria-selected={'true'}
            >
              Creators
            </button>
            <button
              type={'button'}
              role={'tab'}
              id={'tab-fans'}
              aria-controls={'role-fans'}
              aria-selected={'false'}
              tabIndex={-1}
            >
              Fans
            </button>
            <button
              type={'button'}
              role={'tab'}
              id={'tab-brands'}
              aria-controls={'role-brands'}
              aria-selected={'false'}
              tabIndex={-1}
            >
              Brands
            </button>
          </div>
          <div
            className={'role-panel'}
            id={'role-creators'}
            role={'tabpanel'}
            aria-labelledby={'tab-creators'}
            tabIndex={0}
          >
            <div>
              <p className={'eyebrow'}>For creators</p>
              <h3>Make your work. Build your audience.</h3>
              <SiteLink
                className={'section-link'}
                href={'https://tv.creativeplatform.xyz/'}
              >
                Explore Creative TV
              </SiteLink>
            </div>
            <div>
              <p>
                Publish or stream on Creative TV, receive USDC tips from fans,
                and build a community around your meToken. Set how your team
                shares a payment.
              </p>
              <p>
                <strong>Creator membership · $10/month.</strong>
                {
                  ' Adds creator tools for live streaming and AI-assisted workflows.'
                }
              </p>
            </div>
          </div>
          <div
            className={'role-panel'}
            id={'role-fans'}
            role={'tabpanel'}
            aria-labelledby={'tab-fans'}
            tabIndex={0}
            hidden
          >
            <div>
              <p className={'eyebrow'}>For fans</p>
              <h3>Find your next favorite artist.</h3>
              <SiteLink
                className={'section-link'}
                href={'https://mixtape.creativeplatform.xyz/'}
              >
                Explore Mixtape
              </SiteLink>
            </div>
            <div>
              <p>
                Watch releases and live shows on Creative TV, make and share
                playlists on Mixtape, and support creators with USDC tips or
                their meTokens.
              </p>
              <p>
                <strong>Fan access · Free.</strong>
                {' Discover creators, watch releases, and make playlists.'}
              </p>
              <p>
                <strong>Professional membership · $100/month.</strong>
                {
                  ' Adds deeper creator analytics, early access to select releases and drops, and more ways to participate in the Creative community.'
                }
              </p>
            </div>
          </div>
          <div
            className={'role-panel'}
            id={'role-brands'}
            role={'tabpanel'}
            aria-labelledby={'tab-brands'}
            tabIndex={0}
            hidden
          >
            <div>
              <p className={'eyebrow'}>For brands</p>
              <h3>Fund the work you want to see.</h3>
            </div>
            <div>
              <p>
                Work directly with creators. A collaboration can be structured
                as a USDC bounty or support through the creator’s meToken,
                depending on the agreement.
              </p>
              <p>
                <strong>Brand membership · $1,000/month.</strong>
                {
                  ' Built for brands that want native promotion on Creative TV, creator collaborations, and a verified brand presence.'
                }
              </p>
            </div>
          </div>
          <p className={'role-note'}>Creative manages memberships directly.</p>
        </section>
        <section id={'splits'} aria-labelledby={'splits-title'}>
          <p className={'eyebrow'}>For creative teams</p>
          <h2 id={'splits-title'}>Model your revenue split.</h2>
          <p className={'section-intro'}>
            Enter a project budget or an amount you’ve earned. Set each person’s
            percentage to see how much they’d get.
          </p>
          <div className={'split-model'}>
            <div>
              <div className={'split-total'}>
                <label htmlFor={'split-amount'}>Amount to split (USD)</label>
                <output htmlFor={'split-amount'} id={'split-amount-label'}>
                  $4,000.00
                </output>
              </div>
              <input
                type={'range'}
                id={'split-amount'}
                min={'0'}
                max={'25000'}
                step={'100'}
                defaultValue={'4000'}
              />
              <div className={'split-fields'}>
                <label>
                  Lead artist (%)
                  <input
                    data-split-input={''}
                    type={'number'}
                    min={'0'}
                    max={'100'}
                    step={'1'}
                    defaultValue={'60'}
                    inputMode={'numeric'}
                    required
                  />
                </label>
                <label>
                  Producer (%)
                  <input
                    data-split-input={''}
                    type={'number'}
                    min={'0'}
                    max={'100'}
                    step={'1'}
                    defaultValue={'25'}
                    inputMode={'numeric'}
                    required
                  />
                </label>
                <label>
                  Visuals (%)
                  <input
                    data-split-input={''}
                    type={'number'}
                    min={'0'}
                    max={'100'}
                    step={'1'}
                    defaultValue={'15'}
                    inputMode={'numeric'}
                    required
                  />
                </label>
              </div>
              <p id={'split-status'} data-valid={'true'} aria-live={'polite'}>
                100% allocated
              </p>
            </div>
            <div className={'split-estimate'}>
              <p className={'eyebrow'}>Example shares</p>
              <dl>
                <div>
                  <dt>Lead artist</dt>
                  <dd data-split-result={''}>$2,400.00</dd>
                </div>
                <div>
                  <dt>Producer</dt>
                  <dd data-split-result={''}>$1,000.00</dd>
                </div>
                <div>
                  <dt>Visuals</dt>
                  <dd data-split-result={''}>$600.00</dd>
                </div>
              </dl>
              <p id={'split-disclaimer'}>
                This example shows each share before fees. If you pay in
                meTokens, the number of tokens depends on the purchase price.
              </p>
            </div>
          </div>
          <p className={'stock-note'}>
            <strong>Beyond fan support:</strong>
            {
              ' Creative is developing optional stock-linked strategies funded from a share of eligible meToken trading fees. Availability depends on eligibility and rollout. These strategies aren’t part of this calculator.'
            }
          </p>
        </section>
        <section id={'read'} aria-labelledby={'read-title'}>
          <p className={'eyebrow'}>{'News & Books'}</p>
          <h2 id={'read-title'}>{'Read & discover.'}</h2>
          <div className={'grid editorial'}>
            <article>
              <p className={'eyebrow'}>Dear Creative · Featured story</p>
              <h3>All In: We Made the First One Ourselves</h3>
              <p>
                How our team used Creative Pixels to make its first music video.
              </p>
              <div className={'editorial-links'}>
                <SiteLink
                  href={
                    'https://news.creativeplatform.xyz/posts/all-in-we-made-the-first-one-ourselves'
                  }
                >
                  Read the story
                </SiteLink>
                <SiteLink href={'https://news.creativeplatform.xyz/'}>
                  Browse Dear Creative
                </SiteLink>
              </div>
            </article>
            <article>
              <p className={'eyebrow'}>Creative Books · Featured book</p>
              <h3>The Future Thread</h3>
              <p>
                A look at how AI and Web3 could change what fashion designers
                make and what they own.
              </p>
              <SiteLink href={'https://books.creativeplatform.xyz/'}>
                Explore the book
              </SiteLink>
            </article>
          </div>
        </section>
        <section id={'about'}>
          <h2 aria-label="Why we built CREATIVE">
            Why we built
            <img className="about-wordmark" src="/img/creative-home/creative.svg" width={6459} height={700} alt="" />
          </h2>
          <p>
            Independent artists often handle everything from directing videos to
            paying collaborators. We built Creative to bring those jobs together
            so you can release work on your own schedule and keep the rights to
            it.
          </p>
        </section>
        <section id={'creative-ai'} aria-labelledby={'ai-title'}>
          <div>
            <p className={'eyebrow'}>Creative AI</p>
            <h2 id={'ai-title'}>AI agents for the work behind the art.</h2>
          </div>
          <div className={'ai-copy'}>
            <p>
              We’re rolling out our own AI agents to help creators plan
              releases, organize their next steps, and find the right tools for
              the job.
            </p>
            <div className="ai-device-story">
              <div className="ai-device-media">
                <img
                  className="ai-device-image"
                  src="/img/creative-home/pocket-device.svg"
                  width={640}
                  height={420}
                  loading="lazy"
                  decoding="async"
                  alt="Illustration of the Creative AI pocket device, showing Creative Assistant, Creative TV, and Mixtape."
                />
                <div className="ai-cta-row">
                  <SiteLink
                    className={'btn ai-cta'}
                    href={'https://agents.creativeplatform.xyz/'}
                  >
                    Explore the Creative AI device
                  </SiteLink>
                </div>
              </div>
              <p>
                <strong>The pocket device:</strong>
                {
                  ' The Android device brings the Creative Assistant, Creative TV Agent, and Mixtape Agent together in one place. See the rollout page for Founders Batch details.'
                }
              </p>
            </div>
          </div>
        </section>
        <section id={'faq'}>
          <h2>Common questions</h2>
          <div>
            <details>
              <summary>Who can use Creative?</summary>
              <p>
                {
                  'Independent artists, filmmakers, and labels can share their work. Fans and music curators can watch releases and live shows on '
                }
                <SiteLink href={'https://tv.creativeplatform.xyz/'}>Creative TV</SiteLink>
                {' or discover, make, and share playlists on '}
                <SiteLink href={'https://mixtape.creativeplatform.xyz/'}>Mixtape</SiteLink>.
              </p>
            </details>
            <details>
              <summary>Do I keep ownership of my work?</summary>
              <p>
                Yes. You retain the rights to the original music, videos, and
                art you publish on Creative.
              </p>
            </details>
            <details>
              <summary>How do creators earn?</summary>
              <p>
                Creators can earn from streams and direct fan support. Creative
                Finance lets you track payouts and withdraw available earnings.
              </p>
            </details>
            <details>
              <summary>What is a meToken?</summary>
              <p>
                A meToken is a creator’s community token. Fans and creators can
                buy it with supported stablecoins. New tokens are created when
                someone buys them. The built-in market adjusts the price as
                people buy and sell. Some creators offer access to streams or
                releases for holders.
              </p>
            </details>
          </div>
        </section>
      </main>
    </div>
  );
}
