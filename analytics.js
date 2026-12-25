// Fill in these three values from your own accounts
const SC_PROJECT = 13383704;            // Statcounter: the sc_project number
const SC_SECURITY = "0786812f";  // Statcounter: the sc_security text
const CLARITY_ID = "zykok6i2di"; // Clarity: your project ID

function loadScript(src) {
  const s = document.createElement("script");
  s.src = src;
  s.async = true;
  document.head.appendChild(s);
}

function startTracking() {
  // Statcounter
  window.sc_project = SC_PROJECT;
  window.sc_security = SC_SECURITY;
  window.sc_invisible = 1;
  loadScript("https://www.statcounter.com/counter/counter.js");

  // Microsoft Clarity
  window.clarity = window.clarity || function () {
    (window.clarity.q = window.clarity.q || []).push(arguments);
  };
  if (CLARITY_ID !== "XXXXXXXXXX") loadScript("https://www.clarity.ms/tag/" + CLARITY_ID);
}

startTracking();

// Small notice, no buttons
const note = document.createElement("div");
note.textContent = "This site records your activity.";
note.style.cssText =
  "position:fixed;left:0;right:0;bottom:4px;color:#fff;background:rgba(0,0,0,.7);padding:8px;font:13px sans-serif;text-align:center;pointer-events:none";
document.body.appendChild(note);
setTimeout(() => note.remove(), 3000); // hide after 3 seconds
