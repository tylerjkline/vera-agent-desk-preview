const replay = document.querySelector(".replay");
if (replay) {
  const scenes = [
    [
      "09:20 · Service Desk Triage",
      "Blocked",
      "Backup receipt missing",
      "The 03:00 window closed. Triage has one verified recovery point, from 01:00.",
      "Last verified",
      "01:00 UTC",
      "03:00 receipt",
      "Missing",
      "Assign analyst →",
    ],
    [
      "09:22 · Duty engineer",
      "Assigned",
      "Direct the backup analyst",
      "Ask Backup Analyst to reconcile the scheduler and storage records before anyone updates the client.",
      "Worker",
      "Backup Analyst",
      "Assignment",
      "Verify job B2048",
      "Inspect receipt →",
    ],
    [
      "09:23 · Backup Analyst",
      "Verified",
      "Two records, one recovery point",
      "The analyst matches the job receipt to a stored recovery point. The monitoring feed arrived late.",
      "Scheduler / B2048",
      "Completed · 03:14 UTC",
      "Storage receipt",
      "Matched · 03:14 UTC",
      "Prepare brief →",
    ],
    [
      "09:25 · Incident Scribe",
      "In review",
      "Engineer brief prepared",
      "The draft records the verified recovery point and flags the delayed feed for follow-up. The engineer owns the client update.",
      "Recovery point",
      "Verified · 03:14 UTC",
      "Client update",
      "Draft · awaiting review",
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
    play.textContent = index === 3 ? "↺ Replay tour" : "▶ Play tour";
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
    play.textContent = "Ⅱ Pause tour";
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
