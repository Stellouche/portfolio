export function animateStatistic(onFrame: (eased: number) => void, onFinish: () => void) {
  const start = performance.now();
  function tick(time: number) {
    const progress = Math.min(1, (time - start) / 1400);
    if (progress === 1) {
      onFinish();
      return;
    }
    onFrame(1 - (1 - progress) ** 3);
    frame = requestAnimationFrame(tick);
  }
  let frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}
