(() => {
  const announcement = document.getElementById('update');
  const notice = document.getElementById('timed-notice');
  const answer = document.getElementById('answer');
  const jump = document.querySelector('#run .jump-answer');
  if (!announcement || !notice || !answer || !jump) return;

  // Keep the existing live region; the copy in the on-screen timer is visual only.
  const showNotice = () => { notice.textContent = announcement.textContent; };
  showNotice();
  new MutationObserver(showNotice).observe(announcement, {childList: true, subtree: true, characterData: true});

  jump.addEventListener('click', event => {
    event.preventDefault();
    answer.focus({preventScroll: true});
    answer.scrollIntoView({block: 'start', behavior: 'instant'});
  });
})();
