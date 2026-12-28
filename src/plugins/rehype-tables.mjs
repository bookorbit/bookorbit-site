import { visit, SKIP } from 'unist-util-visit'

const LONG_CODE = 15
const MIN_PIECE = 6
const MIN_TAIL = 5

/** Split a long identifier after `/`, `_`, `=` or `,` into pieces worth a line of their own. */
function pieces(text) {
  const out = []
  let current = ''

  for (const part of text.split(/(?<=[/_=,])(?=[^/])/)) {
    current += part
    if (current.length >= MIN_PIECE) {
      out.push(current)
      current = ''
    }
  }

  if (current) out.push(current)
  if (out.length > 1 && out.at(-1).length < MIN_TAIL) out.push(out.splice(-2).join(''))
  return out
}

/**
 * Wrap every table in a scrollable frame, and let long code in its cells wrap
 * at sensible points so it cannot squeeze the other columns.
 */
export function rehypeTables() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'table' || !parent) return

      visit(node, 'element', (code) => {
        const [child] = code.children
        if (code.tagName !== 'code' || code.children.length !== 1) return
        if (child.type !== 'text' || child.value.length < LONG_CODE) return

        code.children = pieces(child.value).flatMap((value, i) => [
          ...(i ? [{ type: 'element', tagName: 'wbr', properties: {}, children: [] }] : []),
          { type: 'text', value },
        ])
      })

      parent.children[index] = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['docs-table'] },
        children: [node],
      }
      return [SKIP, index + 1]
    })
  }
}
