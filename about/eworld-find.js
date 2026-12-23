// The page about eWorld Help: the table of problems shows one device at a time, and a word typed above it looks through all of them. Without this script the whole table stands there.
(() => {
  const box = document.querySelector('.find');
  const groups = [...document.querySelectorAll('.fix tbody')];
  if (!box || !groups.length) return;
  const field = box.querySelector('input');
  const devices = [...box.querySelectorAll('button')];
  const none = document.querySelector('.none');
  // one spelling for a hamza, a final ya and a ta marbuta, as in the search of the site
  const fold = (s) => s.toLowerCase().replace(/[\u064b-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
  let device = devices[0].value;
  const show = () => {
    const word = fold(field.value.trim());
    let found = 0;
    for (const g of groups) {
      let here = 0;
      for (const row of g.querySelectorAll('tr:not(.dev)')) { row.hidden = word ? !fold(row.textContent).includes(word) : g.dataset.d !== device; if (!row.hidden) here++; }
      g.hidden = !here;
      found += here;
    }
    for (const d of devices) d.setAttribute('aria-pressed', String(!word && d.value === device));
    none.hidden = found > 0;
  };
  field.addEventListener('input', show);
  for (const d of devices) d.addEventListener('click', () => { device = d.value; field.value = ''; show(); });
  box.hidden = false;
  show();
})();
