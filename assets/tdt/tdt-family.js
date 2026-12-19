/* Tower Design Toolkit family bar, v1 (19 Dec 2026).
   One strip at the top of each small tool: where you are, the other tools, and the way back to the Toolkit.
   <script src="assets/tdt/tdt-family.js" data-tool="vista" defer></script>
   data-tool: vista | value | form | massing | sunwind
   The bar is placed as the first child of <body> (or of the element named by data-mount, a CSS selector).
   It sets --tdt-familybar-h on <html> so a full-height layout can subtract it: height: calc(100vh - var(--tdt-familybar-h)). */
(function () {
  var TOOLS = [
    { id: 'vista',   name: 'Vista',                    task: 'protected views',   phase: 'site',      url: 'https://ruijieliu6.github.io/vancouver-tall-view-tool/' },
    { id: 'massing', name: 'Downtown Massing Tool',    task: 'massing and limits', phase: 'form',      url: 'https://xubynii.github.io/dtmass/' },
    { id: 'form',    name: 'Form Studio',              task: 'concept form',      phase: 'form',      url: 'https://ruijieliu6.github.io/form-studio/' },
    { id: 'value',   name: 'Program Value Visualizer', task: 'uses and money',    phase: 'program',   url: 'https://ruijieliu6.github.io/program-value-visualizer/' },
    { id: 'sunwind', name: 'Sun and Wind Studio',      task: 'sun and wind',      phase: 'schematic', url: 'https://xubynii.github.io/sun-wind-studio/' }
  ];
  var TOOLKIT = 'https://ruijieliu6.github.io/tower-design-toolkit/';
  var script = document.currentScript;
  var here = (script && script.getAttribute('data-tool')) || '';
  var mountSel = script && script.getAttribute('data-mount');

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    return n;
  }
  function mark() {
    var ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg');
    s.setAttribute('viewBox', '0 0 18 18'); s.setAttribute('class', 'tdt-family-mark'); s.setAttribute('aria-hidden', 'true');
    // five storeys in the five phase colours: the Toolkit's workflow, stacked
    ['#e145c2', '#8b5cf6', '#f4c430', '#ff6b4a', '#00a9d6'].forEach(function (c, i) {
      var r = document.createElementNS(ns, 'rect');
      r.setAttribute('x', 5); r.setAttribute('y', 1.5 + i * 3.1); r.setAttribute('width', 8); r.setAttribute('height', 2.4);
      r.setAttribute('rx', 0.8); r.setAttribute('fill', c); s.appendChild(r);
    });
    return s;
  }
  function build() {
    if (document.querySelector('.tdt-familybar')) return;
    var bar = el('nav', { 'class': 'tdt-familybar', 'aria-label': 'Tower Design Toolkit tools' });
    var home = el('a', { 'class': 'tdt-family-home', href: TOOLKIT, title: 'Open the Tower Design Toolkit: the whole workflow on one shared model' });
    home.appendChild(mark()); home.appendChild(document.createTextNode('Tower Design Toolkit'));
    bar.appendChild(home);
    bar.appendChild(el('span', { 'class': 'tdt-family-sep', 'aria-hidden': 'true' }));
    TOOLS.forEach(function (t) {
      var a = el('a', { href: t.url, title: t.name + ': ' + t.task + (t.id === here ? ' (this tool)' : '') });
      if (t.id === here) a.setAttribute('aria-current', 'page');
      var dot = el('span', { 'class': 'tdt-family-dot', 'aria-hidden': 'true' });
      dot.style.background = 'var(--tdt-' + t.phase + ')';
      a.appendChild(dot); a.appendChild(document.createTextNode(t.name));
      bar.appendChild(a);
    });
    bar.appendChild(el('span', { 'class': 'tdt-family-note' }, 'Each tool works on its own'));
    var mount = (mountSel && document.querySelector(mountSel)) || document.body;
    mount.insertBefore(bar, mount.firstChild);
    document.documentElement.style.setProperty('--tdt-familybar-h', bar.offsetHeight + 'px');
    document.documentElement.classList.add('tdt-has-familybar');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
