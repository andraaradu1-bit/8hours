// Each ad has three hooks; its button cycles through them.
const hooks = {
  'hook-scoreboard': [
    'Your watch says you slept badly. Your watch is a snitch.',
    'You got a 54. In lying down.',
    'Somewhere, a very expensive ring is disappointed in you.',
  ],
  'hook-3am-brain': [
    'Ah yes. Time to think about that email from 2019.',
    'Nobody has ever fixed their life at this hour.',
    'The ceiling. Again. Lovely.',
  ],
  'hook-eye-roll': [
    'Yes, another sleep supplement. We rolled our eyes too.',
    'You’ve tried the tea, the app and the tape.',
    'Read the label first. We’ll wait.',
  ],
};

document.querySelectorAll('[data-ad-next]').forEach((button) => {
  const hook = document.getElementById(button.getAttribute('aria-controls'));
  const lines = hooks[hook.id];
  let current = 0;

  button.addEventListener('click', () => {
    current = (current + 1) % lines.length;
    hook.textContent = lines[current];
    button.textContent = `Try hook ${((current + 1) % lines.length) + 1} of ${lines.length}`;
  });
});
