import sanitizeHtml from 'sanitize-html';

const NEWS_MARKUP_PATTERN =
  /<\/?(?:p|br|strong|b|em|i|u|s|h[1-6]|ul|ol|li|blockquote|a|div|span|script|style|iframe|object|embed|svg|math|form|input|button|textarea|select|option|link|meta)\b[^>]*>/i;

const SAFE_LINK_PATTERN = /^(https?:\/\/|mailto:|\/(?!\/)|#)/i;

const ALLOWED_TAGS = [
  'p',
  'br',
  'strong',
  'b',
  'em',
  'i',
  'u',
  's',
  'h2',
  'h3',
  'ul',
  'ol',
  'li',
  'blockquote',
  'a',
];

export function hasNewsMarkup(content: string): boolean {
  return NEWS_MARKUP_PATTERN.test(content);
}

/**
 * Membersihkan HTML berita dari tag/atribut berbahaya dengan allowlist yang sama
 * seperti sanitizer di frontend. Teks polos dibiarkan apa adanya agar tidak
 * ter-escape ganda saat dirender.
 */
export function sanitizeNewsContent(content: string): string {
  const trimmed = content.trim();
  if (!hasNewsMarkup(trimmed)) return trimmed;

  return sanitizeHtml(trimmed, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: {
      a: ['href', 'title', 'target', 'rel'],
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowProtocolRelative: false,
    transformTags: {
      div: 'p',
      a: (tagName, attribs) => {
        const href = attribs.href?.trim() ?? '';
        const nextAttribs: Record<string, string> = {};

        if (SAFE_LINK_PATTERN.test(href)) {
          nextAttribs.href = href;
          if (/^https?:\/\//i.test(href)) {
            nextAttribs.target = '_blank';
            nextAttribs.rel = 'noopener noreferrer';
          }
        }
        if (attribs.title) nextAttribs.title = attribs.title;

        return { tagName, attribs: nextAttribs };
      },
    },
  }).trim();
}
