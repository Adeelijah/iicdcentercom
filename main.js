// Make new-tab behaviour clear on hover and to screen readers.
for (const link of document.querySelectorAll('nav a[target="_blank"]')) {
  const label = link.getAttribute('aria-label') + ' (opens in a new tab)';
  link.title = label;
  link.setAttribute('aria-label', label);
}
