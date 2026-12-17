const siteHost = 'creativeplatform.xyz';

function getSiteLink(href) {
  if (typeof href !== 'string' || !/^(https?:\/\/|\/\/)/i.test(href.trim())) {
    return {href, newTab: false, external: false};
  }
  let url;
  try {
    url = new URL(href, 'https://' + siteHost);
  } catch {
    return {href, newTab: false, external: false};
  }
  const canonicalPath = url.hostname === siteHost && !url.port;
  const external = url.hostname !== siteHost && !url.hostname.endsWith('.' + siteHost);
  return {
    href: canonicalPath && !url.pathname.startsWith('//')
      ? url.pathname + url.search + url.hash
      : href,
    newTab: !canonicalPath,
    external,
  };
}
module.exports = {getSiteLink};
