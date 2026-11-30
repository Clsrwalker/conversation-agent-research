/* View only recorded, server-rendered evidence. No network calls or simulation. */
(() => {
  "use strict";
  const root = document.querySelector(".rr-study");
  if (!root) return;
  const tasks = Array.from(root.querySelectorAll("[data-rr-task]"));
  const tabs = Array.from(root.querySelectorAll("[data-rr-task-button]"));
  const tablist = root.querySelector("[data-rr-task-tabs]");
  if (tasks.length !== tabs.length || !tasks.length || !tablist) return;
  let activeTask = 0;
  let activeStep = 0;

  const activateStep = (index, focus = false) => {
    activeStep = Math.max(0, Math.min(5, index));
    tasks.forEach((task, taskIndex) => {
      const buttons = Array.from(task.querySelectorAll("[data-rr-step-button]"));
      task.querySelectorAll("[data-rr-step]").forEach((step) => {
        step.hidden = Number(step.dataset.rrStep) !== activeStep;
      });
      buttons.forEach((button, stepIndex) => {
        button.setAttribute("aria-pressed", String(stepIndex === activeStep));
      });
      task.querySelector("[data-rr-previous]").disabled = activeStep === 0;
      task.querySelector("[data-rr-next]").disabled = activeStep === 5;
      const status = task.querySelector("[data-rr-status]");
      // Hidden tasks do not announce duplicate live-region updates.
      status.setAttribute("aria-live", taskIndex === activeTask ? "polite" : "off");
      const stage = buttons[activeStep].textContent.replace(/^\s*\d+\s*/, "").trim();
      status.textContent = `Step ${activeStep + 1} of 6 · ${stage}`;
      if (focus && taskIndex === activeTask) buttons[activeStep].focus();
    });
  };

  const activateTask = (index, focus = false) => {
    activeTask = index;
    tasks.forEach((task, taskIndex) => {
      const selected = taskIndex === index;
      task.hidden = !selected;
      tabs[taskIndex].setAttribute("aria-selected", String(selected));
      tabs[taskIndex].tabIndex = selected ? 0 : -1;
    });
    activateStep(activeStep);
    if (focus) tabs[index].focus();
  };

  const keyIndex = (event, current, length) => {
    if (event.key === "Home") return 0;
    if (event.key === "End") return length - 1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") return (current + 1) % length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") return (current + length - 1) % length;
    return null;
  };

  tablist.setAttribute("role", "tablist");
  tabs.forEach((tab, index) => {
    tab.setAttribute("role", "tab");
    tab.addEventListener("click", () => activateTask(index));
    tab.addEventListener("keydown", (event) => {
      const next = keyIndex(event, index, tabs.length);
      if (next !== null) {
        event.preventDefault();
        activateTask(next, true);
      }
    });
    const task = tasks[index];
    task.setAttribute("role", "tabpanel");
    task.setAttribute("aria-labelledby", tab.id);
    const buttons = Array.from(task.querySelectorAll("[data-rr-step-button]"));
    buttons.forEach((button, step) => {
      button.addEventListener("click", () => activateStep(step));
      button.addEventListener("keydown", (event) => {
        const next = keyIndex(event, step, buttons.length);
        if (next !== null) {
          event.preventDefault();
          activateStep(next, true);
        }
      });
    });
    task.querySelector("[data-rr-previous]").addEventListener("click", () => activateStep(activeStep - 1));
    task.querySelector("[data-rr-next]").addEventListener("click", () => activateStep(activeStep + 1));
    task.querySelector("[data-rr-controls]").hidden = false;
  });
  tablist.hidden = false;
  root.querySelector("[data-rr-keyboard]").hidden = false;
  root.classList.add("rr-enhanced");
  activateTask(0);
})();
