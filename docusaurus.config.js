// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const {
  createLegacyDocsRedirects,
  staticLegacyDocsRedirects,
} = require('./scripts/docs-legacy-redirects');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Creative',
  tagline: 'The Stage is YOURS',
  url: 'https://creativeplatform.xyz',
  baseUrl: '/',
  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'google-adsense-account',
        content: 'ca-pub-7793099436624372',
      },
    },
    {
      tagName: 'script',
      attributes: {},
      innerHTML:
        "(function(){if(/(?:^|;\\s*)crtv_ad_free=1(?:;|$)/.test(document.cookie))return;var s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7793099436624372';document.head.appendChild(s);})();",
    },
    {
      tagName: 'style',
      attributes: {},
      innerHTML:
        "@font-face{font-family:'Conthrax';src:url('/fonts/ConthraxSb-Regular.woff2') format('woff2');font-weight:600;font-style:normal;font-display:swap;}",
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
    },
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            name: 'Creative Platform',
            url: 'https://creativeplatform.xyz/',
            logo: 'https://creativeplatform.xyz/img/Creative_logo.png',
            email: 'creatives@creativeplatform.xyz',
            sameAs: [
              'https://github.com/creativeplatform',
              'https://www.linkedin.com/company/creativeplatform',
              'https://www.instagram.com/creativecrtv',
              'https://farcaster.xyz/thecreative.eth',
              'https://discord.com/servers/creative-779364937503604777',
            ],
          },
          {
            '@type': 'WebSite',
            name: 'Creative Platform',
            url: 'https://creativeplatform.xyz/',
            description:
              'Creator-owned media, programmable IP, AI creative workflows, and non-custodial finance tools for independent creators, fans, and brands.',
          },
        ],
      }),
    },
  ],
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  favicon: 'img/creative-icon-header.ico',
  organizationName: 'g2entgroup', // Usually your GitHub org/user name.
  projectName: 'creative-website', // Usually your repo name.

  presets: [
    [
      '@docusaurus/preset-classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: 'creativetv',
          routeBasePath: 'creativetv',
          sidebarPath: require.resolve('./sidebarsCreativetv.js'),
          editUrl: 'https://github.com/g2entgroup/creative-website/',
          sidebarCollapsible: true,
        },
        blog: {
          showReadingTime: true,
          postsPerPage: 10,
          blogTitle: 'Creative Platform Blog',
          blogDescription: 'Guides, tutorials, and essays on independent creator ownership, decentralized streaming, programmable IP, and creator finance.',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        sitemap: {
          lastmod: 'date',
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**', '/blog/tags/**', '/blog/archive', '/blog/authors', '/blog/authors/**', '/blog/page/**', '/search', '/404.html'],
          filename: 'sitemap.xml',
          createSitemapItems: async ({siteConfig, routes, defaultCreateSitemapItems}) => {
            const items = await defaultCreateSitemapItems({siteConfig, routes});
            const highPriority = ['/', '/creators', '/fans', '/brands', '/how-it-works', '/blog'];
            const mediumPriority = ['/about', '/community/intro', '/creativetv/intro', '/finance/intro', '/sitemap', '/contact', '/team', '/faq'];

            return items.map((item) => {
              const path = new URL(item.url).pathname.replace(/\/$/, '') || '/';

              if (highPriority.includes(path)) {
                return {...item, priority: 1.0};
              }
              if (mediumPriority.includes(path)) {
                return {...item, priority: 0.8};
              }
              if (path.startsWith('/community/legal')) {
                return {...item, priority: 0.6, changefreq: 'monthly'};
              }
              return item;
            });
          },
        },
        gtag: {
          trackingID: 'G-JYLMMFQ9L0',
          anonymizeIP: true,
        },
      }),
    ],
  ],
  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          ...staticLegacyDocsRedirects(),
          {from: '/privacy', to: '/community/legal/privacy-policy'},
          {from: '/terms', to: '/community/legal/terms-conditions'},
          {from: '/cookies', to: '/community/legal/cookie-policy'},
        ],
        createRedirects: createLegacyDocsRedirects,
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'creativebank',
        path: 'creativebank',
        routeBasePath: 'finance',
        sidebarPath: require.resolve('./sidebarsCreativebank.js'),
        editUrl: 'https://github.com/g2entgroup/creative-website/',
        sidebarCollapsible: true,
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'community',
        path: 'community',
        routeBasePath: 'community',
        sidebarPath: require.resolve('./sidebarsCommunity.js'),
        editUrl: 'https://github.com/g2entgroup/creative-website/',
        sidebarCollapsible: true,
      },
    ],
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    {
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: false,
      },
      image: 'img/mocs/CREATIVE_products.png',
      algolia: {
        // The application ID provided by Algolia
        appId: 'L057IAF2ES',
  
        // Public API key: it is safe to commit it
        apiKey: '2b26fab9cd7ce56b126b883282923890',
  
        indexName: 'creative',
  
        // Optional: see doc section below
        contextualSearch: true,
  
        // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
        externalUrlRegex: 'external\\.xyz|domain\\.xyz',
  
        // Optional: Algolia search parameters
        searchParameters: {},
  
        // Optional: path for search page that enabled by default (`false` to disable it)
        searchPagePath: 'search',
  
        //... other Algolia params
      },
      announcementBar: {
        id: 'creative_ai_founders_preorder',
        content:
          'Meet the Creative AI device. <strong><a href="https://agents.creativeplatform.xyz/#founders" target="_blank" rel="noopener noreferrer" aria-label="Pre-order now for $249 (opens in a new tab)">Pre-order now for $249</a></strong>',
        backgroundColor: '#2B1A20',
        textColor: '#52F761',
        isCloseable: true,
      },
      navbar: {
        title: 'CREATIVE',
        logo: {
          alt: 'Creative Logo',
          src: 'img/Creative_logo-200.svg',
          width: 39,
          height: 32,
        },
        items: [
          {
            to: '/creators',
            label: 'Creators',
            position: 'left',
          },
          {
            to: '/fans',
            label: 'Fans',
            position: 'left',
          },
          {
            to: '/brands',
            label: 'Brands',
            position: 'left',
          },
          {
            to: '/how-it-works',
            label: 'How it Works',
            position: 'left',
          },
          {
            to: '/blog',
            label: 'Blog',
            position: 'left',
          },
          {
            href: 'https://news.creativeplatform.xyz/subscribe',
            label: 'News',
            className: 'creative-family-link',
            'aria-label': 'News (opens in a new tab)',
            position: 'right',
          },
          {
            href: 'https://open.spotify.com/show/4zAsBnJwZKquxvI7oPqRam?si=3bcceebea4614195',
            label: 'Podcast',
            position: 'right',
          },
          {
            href: 'https://creative.xmerch.app',
            label: 'Merch',
            position: 'right',
          },
          {type: 'custom-apps', position: 'right'},
          {
            type: 'dropdown',
            label: 'Docs',
            position: 'right',
            items: [
              {
                label: 'Community Docs',
                to: '/community/intro',
              },
              {
                label: 'Creative TV Docs',
                to: '/creativetv/intro',
              },
              {
                label: 'Creative Finance Docs',
                to: '/finance/intro',
              },
              {
                label: 'Whitepaper',
                to: '/community/resources/whitepaper',
              },
              {
                label: 'Terms & Conditions',
                to: '/community/legal/terms-conditions',
              },
            ],
          },
          {
            type: 'search',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Community Docs',
                to: '/community/intro',
              },
              {
                label: 'Creative TV Docs',
                to: '/creativetv/intro',
              },
              {
                label: 'Creative Finance Docs',
                to: '/finance/intro',
              },
              {
                label: 'Whitepaper',
                to: '/community/resources/whitepaper',
              },
              {
                label: 'Blog',
                to: '/blog',
              },
              {
                label: 'Sitemap',
                to: '/sitemap',
              },
              {
                href: 'https://github.com/creativeplatform',
                label: 'GitHub',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'About',
                to: '/about',
              },
              {
                label: 'Team',
                to: '/team',
              },
              {
                label: 'Contact',
                to: '/contact',
              },
              {
                label: 'Farcaster',
                href: 'https://farcaster.xyz/thecreative.eth',
              },
              {
                label: 'Instagram',
                href: 'https://www.instagram.com/creativecrtv',
              },
              {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/company/creativeplatform',
              },
              {
                label: 'Discord',
                href: 'https://discord.com/servers/creative-779364937503604777',
              },
              {
                label: 'Telegram',
                href: 'https://t.me/+PaiZoO2ojAAyOGRh',
              },
            ],
          },
          {
            title: 'Legal',
            items: [
              {
                label: 'Terms & Conditions',
                to: '/community/legal/terms-conditions',
              },
              {
                label: 'Privacy Policy',
                to: '/community/legal/privacy-policy',
              },
              {
                label: 'SMS Opt-In',
                to: '/sms',
              },
              {
                label: 'Cookie Policy',
                to: '/community/legal/cookie-policy',
              },
              {
                label: 'AML & KYC Policy',
                to: '/community/legal/aml-kyc',
              },
            ],
          },
        ],
        logo: {
          alt: "Creative logo",
          src: "img/Creative_logo-200.svg",
          width: 60,
          height: 51,
        },
        copyright: `Community &amp; governance by Creative Organization DAO LLC · Software by Creative Platform, Inc.<br />Copyright © ${new Date().getFullYear()} Creative Organization DAO LLC and Creative Platform, Inc.`,
      },
      prism: {
        theme: require('prism-react-renderer').themes.github,
        darkTheme: require('prism-react-renderer').themes.dracula,
      },
    },
};

module.exports = config;
