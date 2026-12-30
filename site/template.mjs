// Compiles stage.html into a render function.
//   {{ a.b }}                                  a value of renderVals() (or of the loop item)
//   <sc-if value="{{ x }}">…</sc-if>           shown when x is truthy
//   <sc-for list="{{ xs }}" as="x">…</sc-for>  repeated for every item
const VOID = new Set(['img', 'input', 'br', 'hr', 'path', 'circle', 'rect', 'polygon', 'stop']), RAW = new Set(['option', 'title']);
const HOLE = /\{\{\s*([\w$.]+)\s*\}\}/g, ENT = { lt: '<', gt: '>', amp: '&', quot: '"', nbsp: '\u00a0' };
const text = (s) => s.replace(/&(\w+);/g, (m, k) => { if (!(k in ENT)) throw Error('entity ' + m); return ENT[k]; });

function parse(src) {
  const root = { kids: [] }, up = [root], re = /<!--[\s\S]*?-->|<(\/?)([\w-]+)((?:\s+[\w:-]+(?:="[^"]*")?)*)\s*(\/?)>|[^<]+/g; let m, at = 0;
  while ((m = re.exec(src))) {
    if (m.index !== at) throw Error('cannot read: ' + src.slice(at, at + 80)); at = re.lastIndex;
    const top = up[up.length - 1];
    if (!m[2]) { if (!m[0].startsWith('<!--') && !/^\s*\n\s*$/.test(m[0])) top.kids.push({ text: text(m[0].replace(/\s+/g, ' ')) }); continue; }
    if (m[1]) { if (up.length < 2 || top.tag !== m[2]) throw Error(`</${m[2]}> closes <${top.tag}>`); up.pop(); continue; }
    const n = { tag: m[2], attrs: [...m[3].matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map((a) => [a[1], a[2] === undefined ? true : text(a[2])]), kids: [] };
    top.kids.push(n); if (!m[4] && !VOID.has(m[2])) up.push(n);
  }
  if (at !== src.length || up.length > 1) throw Error('unclosed <' + up[up.length - 1].tag + '>');
  return root.kids;
}

export function compile(src) {
  let sites = 0;
  const J = JSON.stringify;
  const ref = (p, sc, free) => { const [a, ...r] = p.split('.'), b = sc.includes(a) ? a : (free && free.add('*'), '$v.' + a); if (sc.includes(a) && free) free.add(a); return b + r.map((k) => '?.' + k).join(''); };
  const value = (s, sc, free) => {
    if (s === true) return 'true';
    const one = s.match(/^\s*\{\{\s*([\w$.]+)\s*\}\}\s*$/); if (one) return ref(one[1], sc, free);
    if (!s.includes('{{')) return J(s);
    return s.split(/(\{\{.*?\}\})/).filter(Boolean).map((x) => { const h = x.match(/^\{\{\s*([\w$.]+)\s*\}\}$/); return h ? `(${ref(h[1], sc, free)} ?? "")` : J(x); }).join('+');
  };
  const attr = (n, k) => (n.attrs.find((a) => a[0] === k) || [])[1];
  function kids(L, sc, free, raw) {
    const out = [];
    for (const n of L) {
      if (n.text === undefined) { out.push(node(n, sc, free, raw)); continue; }
      if (raw) { if (n.text.includes('{{') || n.text.trim()) out.push(value(n.text, sc, free)); continue; }
      n.text.split(/(\{\{.*?\}\})/).filter(Boolean).forEach((x) => { const h = x.match(/^\{\{\s*([\w$.]+)\s*\}\}$/); out.push(h ? `$h("span",null,${ref(h[1], sc, free)})` : J(x)); });
    }
    return out;
  }
  function node(n, sc, free, raw) {
    if (n.tag === 'sc-if') { const c = value(attr(n, 'value'), sc, free), k = kids(n.kids, sc, free, raw); return `(${c}?${k.length === 1 ? k[0] : `[${k}]`}:null)`; }
    if (n.tag === 'sc-for') {
      const as = attr(n, 'as'), f = new Set(), k = kids(n.kids, [...sc, as], f, raw), body = k.length === 1 ? k[0] : `$h($F,null,${k})`, only = [...f].every((x) => x === as);
      f.forEach((x) => { if (x !== as) free.add(x); });
      // a row that depends on its item alone is drawn once per item
      return `(${value(attr(n, 'list'), sc, free)}||[]).map((${as})=>${only ? `$row($c,${sites++},${as},()=>${body})` : body})`;
    }
    const f = new Set(), inSvg = raw === 'svg' || n.tag === 'svg', props = n.attrs.map(([k, s]) => {
      if (k === 'onChange' && n.tag === 'input') k = 'onInput';
      return J(k) + ':' + value(s, sc, f);
    }), k = kids(n.kids, sc, f, inSvg ? 'svg' : RAW.has(n.tag) && 'raw');
    f.forEach((x) => free.add(x));
    const made = `$h(${[J(n.tag), props.length ? `{${props}}` : 'null', ...k]})`;
    return !f.size && !sc.length && n.kids.length ? `($c.s[${sites}]||($c.s[${sites++}]=${made}))` : made;
  }
  const top = kids(parse(src.trim()), [], new Set(), false); if (top.length !== 1) throw Error('stage.html needs one root element');
  return `import { h as $h, Fragment as $F } from 'preact';
const $row = (c, i, o, f) => { const m = c.r[i] || (c.r[i] = new WeakMap()); let x = m.get(o); if (!x) m.set(o, x = f()); return x; };
export default (self, $v) => { const $c = self.cache || (self.cache = { s: [], r: [] }); return ${top[0]}; };`;
}
