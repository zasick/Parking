function fitUseCaseDescriptions() {
  document.querySelectorAll('.case-field textarea[readonly]').forEach(textarea => {
    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight + 4}px`;
  });
}

fitUseCaseDescriptions();
window.addEventListener('load', fitUseCaseDescriptions);
window.addEventListener('resize', fitUseCaseDescriptions);
