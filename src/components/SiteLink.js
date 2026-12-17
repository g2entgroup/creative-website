import React from 'react';
import IconExternalLink from '@theme/Icon/ExternalLink';
import {getSiteLink} from '../lib/siteLinks';

export function SiteLinkNote({external}) {
  return (
    <>
      {external && <span aria-hidden="true"><IconExternalLink /></span>}
      <span className="creative-link-new-tab"> (opens in a new tab)</span>
    </>
  );
}

export default function SiteLink({href, children, target, rel, ...props}) {
  const link = getSiteLink(href);
  const safeRel = link.newTab
    ? [...new Set([...(rel || '').split(/\s+/).filter(Boolean), 'noopener', 'noreferrer'])].join(' ')
    : rel;
  return (
    <a
      {...props}
      href={link.href}
      target={link.newTab ? '_blank' : target === '_blank' ? undefined : target}
      rel={safeRel}>
      {children}
      {link.newTab && <SiteLinkNote external={link.external} />}
    </a>
  );
}
