"use strict";

const scenarios = {
  incident: {
    steps: ["Intake", "Assign", "Evidence", "Handoff"],
    scenes: [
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
    ],
  },
  access: {
    steps: ["Observe", "Choose", "Request", "Read back"],
    scenes: [
      ["09:20 · Platform operator", "Observed", "Find the agent’s attached boundary",
        "The enrolled agent’s dedicated execution role reports the Operations boundary.",
        "Runtime", "Amazon Bedrock", "Observed boundary", "Operations", "Review the approved profile →"],
      ["09:21 · Platform operator", "Selected", "Choose the approved Review profile",
        "With maintenance complete, the operator selects the customer’s Review boundary for this role.",
        "Current boundary", "Operations", "Requested boundary", "Review", "Inspect the request →"],
      ["09:22 · Customer connector", "Pending", "The request waits for provider readback",
        "The connector checks the alias, dedicated role and approved policy version, then requests the boundary change.",
        "Target", "Dedicated execution role", "Confirmation", "Pending readback", "Read the provider result →"],
      ["09:23 · Customer connector", "Verified", "AWS reports the Review boundary attached",
        "The change record keeps the requested profile and the observed boundary on the dedicated role.",
        "Requested", "Review", "Observed", "Review", "Start again ↺"],
    ],
  },
  catalog: {
    steps: ["Flag", "Trace", "Correct", "Review"],
    scenes: [
      ["09:20 · Inventory agent", "Blocked", "Two sources show different prices",
        "SKU A17 is $185 in the catalog and $205 in the storefront draft. Publication pauses for review.",
        "SKU", "A17", "Difference", "$20", "Trace the approved price →"],
      ["09:23 · Pricing agent", "Reported", "The storefront draft uses an older revision",
        "The pricing agent traces the approved $185 value to P17. The draft references P16.",
        "Approved revision", "P17", "Draft reference", "P16", "Review the correction →"],
      ["09:25 · Publishing worker", "Corrected", "The revised draft uses the approved value",
        "The publishing worker updates the draft to $185 and records which revision supports the change.",
        "Draft value", "$185", "Evidence", "Catalog revision P17", "See the handoff →"],
      ["09:26 · Release reviewer", "In review", "The draft is ready for a release decision",
        "The reviewer can inspect the original conflict and the corrected draft before deciding whether to publish.",
        "Draft", "Returned for review", "Decision owner", "Release reviewer", "Start again ↺"],
    ],
  },
};

const replay = document.querySelector(".replay");
if (replay) {
  const panel = replay.querySelector(".scene");
  const next = replay.querySelector(".next");
  const play = replay.querySelector(".play");
  const picker = replay.querySelector("[data-scenario]");
  const count = replay.querySelector(".scene-count");
  const tabs = [...replay.querySelectorAll(".steps button")];
  const fields = [...panel.querySelectorAll(".owner small,.owner b,h2,p,dt,dd"), next];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let scenario = scenarios.incident;
  let index = 0;
  let timer = null;

  function stop() {
    clearTimeout(timer);
    timer = null;
    play.textContent = index === scenario.scenes.length - 1 ? "↺ Replay tour" : "▶ Play tour";
  }

  function show(step, animate = true) {
    index = step;
    replay.dataset.step = step;
    fields.forEach((field, i) => { field.textContent = scenario.scenes[step][i]; });
    tabs.forEach((tab, i) => {
      tab.textContent = scenario.steps[i];
      tab.setAttribute("aria-pressed", String(i === step));
    });
    if (count) count.textContent = "Step " + (step + 1) + " of " + scenario.scenes.length;
    if (animate && !reduced.matches && typeof panel.animate === "function") {
      panel.animate([{opacity: .55}, {opacity: 1}], {duration: 200, easing: "ease-out"});
    }
  }

  function schedule() {
    timer = setTimeout(() => {
      show(index + 1);
      if (index === scenario.scenes.length - 1) stop();
      else schedule();
    }, 4000);
  }

  play.addEventListener("click", () => {
    if (timer !== null) {
      stop();
      return;
    }
    if (index === scenario.scenes.length - 1) show(0);
    play.textContent = "Pause tour";
    schedule();
  });
  tabs.forEach((tab, i) => tab.addEventListener("click", () => {
    show(i);
    stop();
  }));
  next.addEventListener("click", () => {
    show((index + 1) % scenario.scenes.length);
    stop();
  });
  if (picker) {
    const selectScenario = (animate) => {
      scenario = Object.hasOwn(scenarios, picker.value) ? scenarios[picker.value] : scenarios.incident;
      show(0, animate);
      stop();
    };
    picker.closest("label").hidden = false;
    if (count) count.hidden = false;
    picker.addEventListener("change", () => selectScenario(true));
    selectScenario(false);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  reduced.addEventListener("change", stop);
}
