// The version badges beside the logo.
// To add a new version: save its page in this folder and add one line here.
const VERSIONS = [
  { label: 'Example 1', file: 'index.html' },
  { label: 'Example 2', file: 'example-2.html' },
];

(function () {
  const box = document.getElementById('versions');
  if (!box) return;
  const here = location.pathname.split('/').pop() || 'index.html';
  const css = document.createElement('style');
  css.textContent =
    '#versions{display:inline-flex;align-items:center;gap:6px;margin-left:14px;font-weight:500}' +
    '#versions a{height:24px;padding:0 10px;border-radius:12px;display:inline-flex;align-items:center;' +
    'font-size:12px;line-height:1;text-decoration:none;white-space:nowrap;color:inherit;opacity:.75;' +
    'border:1px solid color-mix(in srgb,currentColor 28%,transparent)}' +
    '#versions a:hover{opacity:1;border-color:color-mix(in srgb,currentColor 55%,transparent)}' +
    '#versions a.on{opacity:1;background:#2f6fe0;border-color:#2f6fe0;color:#fff}';
  document.head.appendChild(css);
  box.innerHTML = VERSIONS.map(v =>
    '<a href="' + (v.file === 'index.html' ? './' : v.file) + '"' +
    (v.file === here ? ' class="on" aria-current="page"' : '') + '>' + v.label + '</a>').join('');
})();
