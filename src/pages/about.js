import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function AboutPage() {
  return (
    <Layout
      title="About Creative Platform"
      description="Creative Platform helps independent musicians, video producers, and digital artists create, distribute, and earn from work they own.">
      <main className="container margin-vert--xl">
        <h1>About Creative Platform</h1>
        <p>
          Creative Platform helps independent musicians, video producers, and digital artists
          create, distribute, and earn from work they own.
        </p>
        <p>
          The platform brings together tools that creators often have to manage across separate
          services: publishing music and video, editing media, reaching fans, receiving direct
          support, organizing collaborators, and tracking earnings. Creative TV is the viewing and
          discovery surface. Mixtape helps fans and curators build and share playlists. Creative
          Pixels provides browser-based, local-first video editing and AI creative tools.
          Creative Finance helps creators understand payouts and available earnings. Dear
          Creative features artists and the work behind their releases, and Creative Books
          supports independent reading and publishing.
        </p>
        <p>
          Creative was founded by music producer and technologist Gawain “G2” Bracy II. His
          experience producing music for Disney and Interscope shaped the company’s focus:
          independent artists should be able to reach fans directly, keep the rights to their
          work, and build businesses without giving up ownership to use the tools.
        </p>
        <p>
          Creative Platform, Inc. builds and maintains the software. Creative Organization DAO
          LLC manages community, governance, and token initiatives.
        </p>

        <h2>What creators can do</h2>
        <ul>
          <li>Publish music and videos while retaining rights to the original work.</li>
          <li>Reach fans through Creative TV and Mixtape.</li>
          <li>Receive direct fan support, including USDC tips where supported.</li>
          <li>Build community around a meToken.</li>
          <li>Set how a team shares a payment before money is divided.</li>
          <li>Use AI-assisted tools for creative and business workflows.</li>
        </ul>

        <h2>Who Creative is for</h2>
        <p>
          Creative is built for independent artists, filmmakers, labels, fans, curators, and
          brands that want a more direct relationship between creators and the people who support
          them.
        </p>
        <p>
          Questions about Creative Platform can be sent to{' '}
          <a href="mailto:creatives@creativeplatform.xyz">creatives@creativeplatform.xyz</a>, or
          see our <Link to="/contact">Contact page</Link> and{' '}
          <Link to="/team">Team page</Link>.
        </p>
      </main>
    </Layout>
  );
}
