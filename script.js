// Plays the pipeline run once on load. With reduced motion, shows the finished run.
(function () {
  const run = document.querySelector(".run");
  const stages = Array.from(document.querySelectorAll("#stages li"));
  const log = document.getElementById("log");
  const state = document.getElementById("run-state");
  if (!run || !stages.length) return;

  const finish = () => {
    stages.forEach((s) => { s.classList.remove("running"); s.classList.add("passed"); });
    run.classList.add("done");
    state.textContent = "Passed";
    log.textContent = stages[stages.length - 1].dataset.log;
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { finish(); return; }

  const step = 1100;
  stages.forEach((stage, i) => {
    setTimeout(() => {
      if (i > 0) { stages[i - 1].classList.remove("running"); stages[i - 1].classList.add("passed"); }
      stage.classList.add("running");
      log.textContent = stage.dataset.log;
    }, 500 + i * step);
  });
  setTimeout(finish, 500 + stages.length * step);
})();
