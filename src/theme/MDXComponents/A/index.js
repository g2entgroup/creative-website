import React from 'react';
import OriginalLink from '@theme-original/MDXComponents/A';
import {SiteLinkNote} from '../../../components/SiteLink';
import {getSiteLink} from '../../../lib/siteLinks';

export default function DocumentationLink({href, children, target, rel, ...props}) {
  const link = getSiteLink(href);
  const safeRel = link.newTab
    ? [...new Set([...(rel || '').split(/\s+/).filter(Boolean), 'noopener', 'noreferrer'])].join(' ')
    : rel;
  return (
    <OriginalLink
      {...props}
      href={href}
      {...(link.newTab
        ? {target: '_blank', rel: safeRel}
        : {target: link.href !== href || target === '_blank' ? '_self' : target, rel})}>
      {children}
      {link.newTab && <SiteLinkNote external={link.external} />}
    </OriginalLink>
  );
}
