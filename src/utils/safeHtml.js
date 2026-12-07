import DOMPurify from 'dompurify'

const COLOR = /^(#[0-9a-f]{3,8}|rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*(,\s*[\d.]+\s*)?\))$/i
const STYLE_RULES = {
  'text-align': /^(left|right|center|justify)$/,
  color: COLOR,
  'background-color': COLOR,
}

// keeps only the few style rules articles use, with strict values
function cleanStyle(value) {
  return value
    .split(';')
    .map((rule) => rule.split(':').map((part) => part.trim()))
    .filter(([name, setting]) => STYLE_RULES[name]?.test(setting ?? ''))
    .map(([name, setting]) => `${name}:${setting}`)
    .join(';')
}

const purifier = DOMPurify(window)

purifier.addHook('uponSanitizeAttribute', (node, data) => {
  if (data.attrName === 'style') data.attrValue = cleanStyle(data.attrValue)
})

purifier.addHook('afterSanitizeAttributes', (node) => {
  if (node.tagName === 'A') {
    node.setAttribute('target', '_blank')
    node.setAttribute('rel', 'noopener noreferrer nofollow')
  }
})

const OPTIONS = {
  ALLOWED_TAGS: [
    'p', 'br', 'hr', 'h2', 'h3', 'h4', 'strong', 'em', 'u', 's', 'sub', 'sup', 'mark', 'code', 'pre',
    'blockquote', 'ul', 'ol', 'li', 'a', 'img', 'span', 'table', 'thead', 'tbody', 'tr', 'th', 'td',
  ],
  ALLOWED_ATTR: ['href', 'src', 'alt', 'width', 'height', 'colspan', 'rowspan', 'style', 'id', 'target', 'rel'],
  ALLOW_DATA_ATTR: false,
  ALLOWED_URI_REGEXP: /^(?:https?:|mailto:)/i,
}

// article html comes from our own server already cleaned, this is the second check in the browser
export function safeArticleHtml(html) {
  return purifier.sanitize(String(html ?? ''), OPTIONS)
}
