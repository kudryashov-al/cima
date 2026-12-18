(() => {
'use strict';
const bar = document.querySelector('#run > .ocs-scs-sticky-bar');
const source = document.getElementById('update');
const visual = document.getElementById('ocs-scs-timed-notice');
const answer = document.getElementById('answer');
const jump = bar?.querySelector('.ocs-scs-jump-answer');
if (!source || !visual || !answer || !jump) return;
const sync = () => { visual.textContent = source.textContent; };
sync();
// The original live region announces warnings; this duplicate is visual only.
new MutationObserver(sync).observe(source,{childList:true,characterData:true,subtree:true});
jump.addEventListener('click',event => {
  event.preventDefault();
  answer.focus({preventScroll:true});
  answer.scrollIntoView({block:'start',behavior:'instant'});
});
})();
