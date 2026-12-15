export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

export function externalLinkProps(href: string) {
  return isExternal(href) ? { target: "_blank", rel: "noreferrer" } : {};
}
