export function bindHomepageInteractions(root) {
  const controller = new AbortController();
  const options = { signal: controller.signal };
  const byId = (id) => root.querySelector('#' + id);
  const menu = root.querySelector('header button');
  const links = root.querySelector('header nav');

  function toggleMenu(open) {
    links.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? '×' : '☰';
  }

  menu.addEventListener(
    'click',
    () => toggleMenu(!links.classList.contains('open')),
    options,
  );
  links.addEventListener(
    'click',
    (event) => {
      if (event.target.closest('a')) toggleMenu(false);
    },
    options,
  );
  root.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Escape' && links.classList.contains('open')) {
        toggleMenu(false);
        menu.focus();
      }
    },
    options,
  );

  const tabs = [...root.querySelectorAll('#roles [role="tab"]')];
  function selectRole(index, focus) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      byId(tab.getAttribute('aria-controls')).hidden = !active;
    });
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectRole(i, false), options);
    tab.addEventListener(
      'keydown',
      (event) => {
        const next = {
          ArrowLeft: (i + tabs.length - 1) % tabs.length,
          ArrowRight: (i + 1) % tabs.length,
          Home: 0,
          End: tabs.length - 1,
        }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        selectRole(next, true);
      },
      options,
    );
  });
  const amount = byId('split-amount');
  const amountLabel = byId('split-amount-label');
  const fields = [...root.querySelectorAll('[data-split-input]')];
  const results = [...root.querySelectorAll('[data-split-result]')];
  const status = byId('split-status');
  const usd = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });
  function updateSplit() {
    const total = amount.valueAsNumber;
    const percents = fields.map((field) => field.valueAsNumber);
    const sum = percents.reduce((a, b) => a + b, 0);
    const valid = fields.every((field) => field.validity.valid) && sum === 100;
    amountLabel.value = usd.format(total);
    amount.setAttribute('aria-valuetext', amountLabel.value);
    status.textContent = valid
      ? '100% allocated'
      : 'Enter whole percentages from 0 to 100 that add up to 100%.';
    status.dataset.valid = String(valid);
    results.forEach((result, i) => {
      const share = (total * percents[i]) / 100;
      result.textContent = valid ? usd.format(share) : '—';
    });
  }
  [amount, ...fields].forEach((field) =>
    field.addEventListener('input', updateSplit, options),
  );
  updateSplit();

  return () => controller.abort();
}
