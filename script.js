/*
 * script.js
 * ------------------------------------------------------------------
 * FAKE SECURITY SCAN — 100% SIMULATED, PURELY VISUAL.
 *
 * Everything below only changes text, CSS classes, and a <progress>
 * element already sitting in the DOM. It never reads or requests any
 * real information about the visitor, their device, or their network,
 * and it never sends anything anywhere. There is no fetch(), no
 * XMLHttpRequest, no WebSocket, no navigator.geolocation, no
 * document.cookie, and no localStorage/sessionStorage use anywhere
 * in this file — that's intentional, not an oversight.
 * ------------------------------------------------------------------
 */

(function () {
  "use strict";

  // ---- Element references -------------------------------------------------
  const secretBtn = document.getElementById("secretBtn");
  const overlay = document.getElementById("scanOverlay");
  const runningView = document.getElementById("scanRunning");
  const profileView = document.getElementById("scanProfile");
  const revealView = document.getElementById("scanReveal");
  const progressEl = document.getElementById("scanProgress");
  const percentEl = document.getElementById("scanPercent");
  const logEl = document.getElementById("scanLog");
  const closeBtn = document.getElementById("closeScanBtn");
  const showPassBtn = document.getElementById("showPassBtn");
  const pfPass = document.getElementById("pfPass");

  // Fake status lines. Purely cosmetic strings — nothing here triggers
  // any real check of the browser, network, or device. Extended list so
  // the animation has more room to breathe before the reveal.
  const FAKE_MESSAGES = [
    "INITIALIZING SECURITY SCAN...",
    "Booting intrusion module...",
    "Analyzing browser fingerprint...",
    "Scanning open ports...",
    "Checking network route...",
    "Detecting connected device...",
    "Cross-referencing visitor profile...",
    "Bypassing firewall (simulated)...",
    "Decrypting local cache...",
    "Locating target account...",
    "Accessing personal database...",
    "Compiling breach report...",
  ];

  // ---- Entirely fictional "compromised profile" data ------------------
  // None of this refers to a real person, IP address, or account. It's
  // joke placeholder text written for this prank, nothing more.
  const FAKE_PROFILE = {
    name: "Ankit Poudel",
    ip: "10.42.187.203",
    facebook: "https://www.facebook.com/photo/?fbid=1461247422068750&set=a.198758568317648",
    instagram: "https://www.instagram.com/ankit_poudel_chess/",
    password: "ankit6767",
  };

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let scanTimers = []; // track timeouts so we can clear them on close
  let scanIntervals = []; // track intervals separately
  let scanRunning = false;
  let lastFocusedElement = null;

  // ---- Helpers --------------------------------------------------------------

  function clearTimers() {
    scanTimers.forEach(clearTimeout);
    scanTimers = [];
    scanIntervals.forEach(clearInterval);
    scanIntervals = [];
  }

  function resetScanUI() {
    logEl.innerHTML = "";
    progressEl.value = 0;
    percentEl.textContent = "0%";
    runningView.hidden = false;
    profileView.hidden = true;
    revealView.hidden = true;

    // Reset the fictional profile fields + password mask each run.
    document.getElementById("pfName").textContent = FAKE_PROFILE.name;
    document.getElementById("pfIp").textContent = FAKE_PROFILE.ip;
    document.getElementById("pfFb").textContent = FAKE_PROFILE.facebook;
    document.getElementById("pfIg").textContent = FAKE_PROFILE.instagram;
    pfPass.textContent = "••••••••••••";
    pfPass.dataset.revealed = "false";
    showPassBtn.textContent = "Show Password";
    showPassBtn.setAttribute("aria-pressed", "false");
  }

  function appendLogLine(text, index, total) {
    const line = document.createElement("p");
    line.className = "scan-log-line is-active";
    line.textContent = text;
    logEl.appendChild(line);

    // Mark the previous line as "done" once a new one appears.
    const prev = logEl.children[logEl.children.length - 2];
    if (prev) {
      prev.classList.remove("is-active");
      prev.classList.add("is-done");
      const okTag = document.createElement("span");
      okTag.className = "ok-tag";
      okTag.textContent = "[ok]";
      prev.appendChild(okTag);
    }
  }

  /**
   * Runs the fake scan animation: steps through FAKE_MESSAGES while
   * animating the progress bar from 0% to 100%, then shows the
   * "GOTCHA" reveal. Total runtime lands in the ~5-7s range requested.
   * Every step here is a setTimeout-driven DOM/text update — nothing
   * more.
   */
  function runFakeScan() {
    if (scanRunning) return;
    scanRunning = true;

    resetScanUI();

    // Longer overall runtime so the "hacking" sequence has room to play
    // out before the fictional profile and then the reveal appear.
    const logDurationMs = prefersReducedMotion ? 2600 : 8200;
    const profileDurationMs = prefersReducedMotion ? 1400 : 3200;
    const totalDurationMs = logDurationMs + profileDurationMs;

    const stepCount = FAKE_MESSAGES.length;
    const stepInterval = logDurationMs / stepCount;

    FAKE_MESSAGES.forEach((message, i) => {
      const t = setTimeout(() => {
        appendLogLine(message, i, stepCount);
      }, i * stepInterval);
      scanTimers.push(t);
    });

    // Animate the progress bar + percentage counter independently of the
    // log lines so it feels continuous rather than jumpy.
    const progressStepMs = 60;
    const totalProgressSteps = Math.round(totalDurationMs / progressStepMs);
    let currentStep = 0;

    const progressTimer = setInterval(() => {
      currentStep++;
      const pct = Math.min(100, Math.round((currentStep / totalProgressSteps) * 100));
      progressEl.value = pct;
      percentEl.textContent = pct + "%";

      if (currentStep >= totalProgressSteps) {
        clearInterval(progressTimer);
      }
    }, progressStepMs);
    scanIntervals.push(progressTimer);

    // Partway through, swap the scrolling log for the fictional
    // "target profile located" card — still just text/DOM changes.
    const profileTimer = setTimeout(() => {
      runningView.hidden = true;
      profileView.hidden = false;
      overlay.classList.add("is-danger");
    }, logDurationMs);
    scanTimers.push(profileTimer);

    // Reveal the "GOTCHA" screen after the scan finishes.
    const revealTimer = setTimeout(() => {
      clearInterval(progressTimer);
      progressEl.value = 100;
      percentEl.textContent = "100%";

      profileView.hidden = true;
      revealView.hidden = false;
      overlay.classList.remove("is-danger");
      closeBtn.focus();
      scanRunning = false;
    }, totalDurationMs + 200);
    scanTimers.push(revealTimer);
  }

  function openScanOverlay() {
    lastFocusedElement = document.activeElement;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleOverlayKeydown);
    runFakeScan();
  }

  function closeScanOverlay() {
    overlay.hidden = true;
    overlay.classList.remove("is-danger");
    document.body.style.overflow = "";
    document.removeEventListener("keydown", handleOverlayKeydown);
    clearTimers();
    // Also stop the setInterval used for the progress bar, in case it's
    // still running when the user closes early.
    scanRunning = false;

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    } else {
      secretBtn.focus();
    }
  }

  function handleOverlayKeydown(e) {
    if (e.key === "Escape") {
      closeScanOverlay();
      return;
    }
    // Simple focus trap between the two buttons/content in the panel.
    if (e.key === "Tab") {
      const focusable = overlay.querySelectorAll(
        "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  // ---- Event wiring -----------------------------------------------------

  secretBtn.addEventListener("click", openScanOverlay);
  closeBtn.addEventListener("click", closeScanOverlay);

  // Toggle the fake password's visibility. Purely a text swap between
  // a dot-mask and the joke placeholder string in FAKE_PROFILE.
  showPassBtn.addEventListener("click", () => {
    const revealed = pfPass.dataset.revealed === "true";
    if (revealed) {
      pfPass.textContent = "••••••••••••";
      pfPass.dataset.revealed = "false";
      showPassBtn.textContent = "Show Password";
      showPassBtn.setAttribute("aria-pressed", "false");
    } else {
      pfPass.textContent = FAKE_PROFILE.password;
      pfPass.dataset.revealed = "true";
      showPassBtn.textContent = "Hide Password";
      showPassBtn.setAttribute("aria-pressed", "true");
    }
  });

  // Keyboard easter egg: Ctrl+Shift+S. Avoids clashing with common
  // browser shortcuts by requiring both modifiers together with "S".
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && (e.key === "S" || e.key === "s")) {
      e.preventDefault();
      if (overlay.hidden) {
        openScanOverlay();
      }
    }
  });

  // URL trigger: ?scan=1 — reads only the current page's own URL
  // (via the standard URLSearchParams API) purely to decide whether to
  // start the animation. Nothing is read from or sent to a server.
  function checkUrlTrigger() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("scan") === "1") {
      openScanOverlay();
    }
  }

  checkUrlTrigger();
})();
