const replay = document.querySelector(".replay");
if (replay) {
  const scenes = [
    [
      "09:20 · Service Desk Triage",
      "Blocked",
      "A backup receipt is missing",
      "The service desk has an alert but no evidence the overnight backup finished.",
      "Ticket",
      "INC 2048",
      "Last verified backup",
      "01:00 UTC",
      "Assign the check →",
    ],
    [
      "09:22 · Duty engineer",
      "Assigned",
      "Give Backup Analyst the check",
      "Ask the analyst to match the scheduler entry to a stored recovery point.",
      "Assigned to",
      "Backup Analyst",
      "Job to inspect",
      "B2048",
      "Read the evidence →",
    ],
    [
      "09:23 · Backup Analyst",
      "Verified",
      "Two records confirm the backup",
      "The scheduler and storage records agree. The monitoring receipt arrived late.",
      "Recovery point",
      "03:14 UTC",
      "Job B2048",
      "Completed",
      "Review the handoff →",
    ],
    [
      "09:25 · Incident Scribe",
      "In review",
      "The engineer has a client brief",
      "The scribe records the recovery point and flags the delayed receipt for follow-up.",
      "Client update",
      "Draft ready",
      "Next owner",
      "Duty engineer",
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
