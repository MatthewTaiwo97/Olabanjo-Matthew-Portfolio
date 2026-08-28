// Small enhancement: mark the current year automatically in the footer.
document.querySelectorAll('footer span:first-child').forEach(el => {
  el.textContent = `© ${new Date().getFullYear()} Olabanjo Matthew Taiwo`;
});
