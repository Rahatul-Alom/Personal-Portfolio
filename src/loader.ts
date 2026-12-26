// The intro itself lives in index.html, so it plays while this bundle is still downloading.
// `ready` resolves when it has finished; the hero's own animations wait for it.
const el = document.getElementById('loader');
const finite = (a: Animation) => a.effect?.getTiming().iterations !== Infinity;
const played = Promise.allSettled((el?.getAnimations({ subtree: true }) ?? []).filter(finite).map((a) => a.finished));
const limit = new Promise((resolve) => setTimeout(resolve, 2500)); // never hold the page longer than this

export const ready: Promise<void> = Promise.race([played, limit]).then(() => {
  document.documentElement.classList.remove('loading');
  el?.classList.add('done');
  setTimeout(() => el?.remove(), 400);
});
