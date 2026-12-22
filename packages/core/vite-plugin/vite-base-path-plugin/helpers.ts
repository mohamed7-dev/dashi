export function removeBaseFromAssetUrls(html: string, basePath: string): string {
  const normalizedBase = basePath.replace(/\/$/, '');
  const attributeRegex = new RegExp(`(href|src)=(["'])${normalizedBase}/?`, 'g');

  return html.replace(attributeRegex, '$1=$2');
}

export function injectBaseElement(html: string, basePath: string): string {
  // Let the browser resolve relative assets under the configured mount path.
  const baseTag = `    <base href="${basePath}">\n`;
  return html.replace(/<head>/i, `<head>\n${baseTag}`);
}
