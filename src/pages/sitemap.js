import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import SiteLink from '../components/SiteLink';
import {Container} from 'react-bootstrap';

const SITE_SECTIONS = [
  {
    title: 'Main',
    links: [
      {label: 'Home', to: '/'},
      {label: 'About', to: '/about'},
      {label: 'Creators', to: '/creators'},
      {label: 'Fans', to: '/fans'},
      {label: 'Brands', to: '/brands'},
      {label: 'How it Works', to: '/how-it-works'},
      {label: 'Blog', to: '/blog'},
      {label: 'FAQ', to: '/faq'},
      {label: 'Team', to: '/team'},
      {label: 'Contact', to: '/contact'},
      {label: 'SMS Opt-In', to: '/sms'},
    ],
  },
  {
    title: 'Documentation',
    links: [
      {label: 'Search the docs', to: '/search'},
      {label: 'Community Docs', to: '/community/intro'},
      {label: 'Creative TV Overview', to: '/creativetv/intro'},
      {label: 'Creative TV: Getting Started & Uploading', to: '/creativetv/getting-started'},
      {label: 'Creative TV: Livestreaming & Token-Gating', to: '/creativetv/livestreaming-and-gating'},
      {label: 'Creative TV: Monetization, Splits & IP', to: '/creativetv/monetization-and-ip'},
      {label: 'Creative Finance Overview', to: '/finance/intro'},
      {label: 'Creative Finance: Account Setup & Funding', to: '/finance/getting-started'},
      {label: 'Creative Finance: Yield & Vault Fees', to: '/finance/yield-and-vaults'},
      {label: 'Creative Finance: Memberships & Risk', to: '/finance/memberships-and-risk'},
      {label: 'Creator Onboarding Guide', to: '/community/tutorials/creator-guide'},
      {label: 'Brand Partnership Guide', to: '/community/tutorials/brand-guide'},
      {label: 'Smart Contract Deployments', to: '/community/networks/deployments'},
      {label: 'Chainlink Integrations', to: '/community/contracts/chainlink'},
      {label: 'Whitepaper', to: '/community/resources/whitepaper'},
      {label: 'Roadmap', to: '/community/roadmap'},
    ],
  },
  {
    title: 'Legal',
    links: [
      {label: 'Terms & Conditions', to: '/community/legal/terms-conditions'},
      {label: 'Privacy Policy', to: '/community/legal/privacy-policy'},
      {label: 'Cookie Policy', to: '/community/legal/cookie-policy'},
      {label: 'AML & KYC Policy', to: '/community/legal/aml-kyc'},
      {label: 'Money Services', to: '/community/legal/money-services'},
    ],
  },
  {
    title: 'Community',
    links: [
      {label: 'DAO Community & Contributors', to: '/community/dao/community'},
      {label: 'DAO Guidelines', to: '/community/dao/guidelines'},
      {label: 'Frontend Stack', to: '/community/contributing/frontend-stack'},
      {label: 'Editing Documentation', to: '/community/contributing/editing-documentation'},
      {label: 'Security & Risks', to: '/community/security/risks'},
    ],
  },
  {
    title: 'Products',
    links: [
      {label: 'Creative TV', href: 'https://tv.creativeplatform.xyz'},
      {label: 'Finance', href: 'https://finance.creativeplatform.xyz'},
      {label: 'Mixtape', href: 'https://mixtape.creativeplatform.xyz'},
      {label: 'Pixels', href: 'https://create.creativeplatform.xyz'},
      {label: 'Beat Me', href: 'https://beatme.creativeplatform.xyz'},
      {label: 'Books', href: 'https://books.creativeplatform.xyz'},
    ],
  },
];

function SitemapLink({link}) {
  if (link.href) {
    return (
      <li>
        <SiteLink href={link.href}>
          {link.label}
        </SiteLink>
      </li>
    );
  }

  return (
    <li>
      <Link to={link.to}>{link.label}</Link>
    </li>
  );
}

export default function SitemapPage() {
  return (
    <Layout
      title="Sitemap"
      description="Browse all pages on the Creative Platform website.">
      <Container className="margin-vert--lg">
        <header className="margin-bottom--lg">
          <h1>Sitemap</h1>
          <p>
            A complete index of pages on{' '}
            <a href="https://creativeplatform.xyz">creativeplatform.xyz</a>. Search engines
            can also use our{' '}
            <a href="/sitemap.xml">XML sitemap</a>.
          </p>
        </header>

        <div className="row">
          {SITE_SECTIONS.map((section) => (
            <section key={section.title} className="col col--6 margin-bottom--lg">
              <h2>{section.title}</h2>
              <ul>
                {section.links.map((link) => (
                  <SitemapLink key={link.label} link={link} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </Layout>
  );
}
