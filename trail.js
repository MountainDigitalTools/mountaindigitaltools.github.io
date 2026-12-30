'use strict';
(() => {
  const find = id => document.getElementById(id);
  const puzzle = find('challenge');
  const verdict = find('verdict');
  const feedback = find('feedback');
  const choices = find('choices');
  let lastChoice;

  function reveal(event) {
    lastChoice = event.currentTarget;
    verdict.textContent = lastChoice.id === 'hold'
      ? 'Good catch. Both the quantity and price changed.'
      : 'Take another look. Two changes cancel out.';
    choices.hidden = true;
    feedback.hidden = false;
    puzzle.classList.add('revealed');
    feedback.scrollIntoView({block:'nearest'});
    verdict.focus();
  }
  find('hold').addEventListener('click', reveal);
  find('pay').addEventListener('click', reveal);
  find('again').addEventListener('click', () => {
    feedback.hidden = true;
    choices.hidden = false;
    puzzle.classList.remove('revealed');
    lastChoice.focus();
  });
  choices.hidden = false;
  find('fallback').hidden = true;
  if (typeof find('run').onclick === 'function') find('tools').hidden = false;
})();
