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
  window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  if (CLARITY_ID !== "XXXXXXXXXX") loadScript("https://www.clarity.ms/tag/" + CLARITY_ID);
}

function showBanner() {
  const bar = document.createElement("div");
  bar.style.cssText =
    "position:fixed;left:0;right:0;bottom:0;padding:16px;background:#222;color:#fff;font:14px sans-serif;text-align:center;z-index:9999";
  bar.innerHTML =
    "This site uses Statcounter and Microsoft Clarity to record your IP address, device, pages viewed, clicks and scrolling. " +
    '<button id="ok">Accept</button> <button id="no">Decline</button>';
  document.body.appendChild(bar);

  function choose(value) {
    try { localStorage.setItem("consent", value); } catch (e) {}
    bar.remove();
    if (value === "yes") startTracking();
  }
  bar.querySelector("#ok").onclick = () => choose("yes");
  bar.querySelector("#no").onclick = () => choose("no");
}

let saved = null;
try { saved = localStorage.getItem("consent"); } catch (e) {}

if (saved === "yes") startTracking();
else if (saved !== "no") showBanner();
