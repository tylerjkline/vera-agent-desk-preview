const replay = document.querySelector(".replay");
if (replay) {
  const scenes = [
    [
      "09:20 · Platform engineering",
      "Observed",
      "Find the deployed agent",
      "The customer’s Bedrock service agent already runs in production. Its connector reports the boundary on its dedicated execution role.",
      "Runtime",
      "Amazon Bedrock",
      "Observed profile",
      "Operations",
      "Inspect profiles →",
    ],
    [
      "09:21 · Workspace owner",
      "Selected",
      "Choose an approved boundary",
      "The maintenance window is over. The operator selects the customer’s narrower Review profile for this agent’s role.",
      "Current",
      "Operations",
      "Requested",
      "Review",
      "Request change →",
    ],
    [
      "09:22 · Customer connector",
      "Pending",
      "Wait for the provider",
      "The connector checks the alias, role and approved policy version, then requests the boundary change in the customer’s AWS account.",
      "Target",
      "Dedicated agent role",
      "Change request",
      "Pending readback",
      "Read provider state →",
    ],
    [
      "09:23 · IAM readback",
      "Verified",
      "Confirm the attached boundary",
      "The connector reads the role again and finds Review attached. The change record keeps the requested profile and observed outcome.",
      "Requested profile",
      "Review",
      "Observed profile",
      "Review · 09:23",
      "Start again ↺",
    ],
  ];
  const panel = replay.querySelector(".scene"),
    next = replay.querySelector(".next"),
    play = replay.querySelector(".play"),
    tabs = [...replay.querySelectorAll(".steps button")];
  const nodes = [
    ...panel.querySelectorAll(".owner small,.owner b,h2,p,dt,dd"),
    next,
  ];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0,
    timer = null;
  function stop() {
    clearTimeout(timer);
    timer = null;
    play.textContent = index === 3 ? "â†º Replay tour" : "â–¶ Play tour";
  }
  function show(i) {
    index = i;
    replay.dataset.step = i;
    nodes.forEach((node, n) => (node.textContent = scenes[i][n]));
    tabs.forEach((tab, n) => tab.setAttribute("aria-pressed", String(n === i)));
    if (!reduced.matches)
      panel.animate(
        [
          { opacity: 0.45, transform: "translateY(4px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 210, easing: "ease-out" },
      );
  }
  function schedule() {
    timer = setTimeout(() => {
      show(index + 1);
      if (index === 3) stop();
      else schedule();
    }, 4000);
  }
  play.onclick = () => {
    if (timer !== null) {
      stop();
      return;
    }
    if (index === 3) show(0);
    play.textContent = "â…¡ Pause tour";
    schedule();
  };
  tabs.forEach(
    (tab, i) =>
      (tab.onclick = () => {
        show(i);
        stop();
      }),
  );
  next.onclick = () => {
    show((index + 1) % scenes.length);
    stop();
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  reduced.addEventListener("change", stop);
}
