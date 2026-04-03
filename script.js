const URLS = {
  appStore: "https://apps.apple.com/gb/app/my-dance-record/id6757710547",
  googlePlay:
    "https://play.google.com/store/apps/details?id=com.barnabywood.mydancerecord&hl=en",
  allLinks: "https://linktr.ee/barnaby.wood",
};

const REDIRECT_DELAY_MS = 1000;

function detectDeviceType() {
  const userAgent = navigator.userAgent || "";
  const platform = navigator.platform || "";
  const userAgentDataMobile = navigator.userAgentData?.mobile;

  const isIPad =
    /iPad/i.test(userAgent) ||
    (platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isIPhoneOrIPod = /iPhone|iPod/i.test(userAgent);
  const isAndroid = /Android/i.test(userAgent) || userAgentDataMobile === true;

  if (isIPad || isIPhoneOrIPod) {
    return "ios";
  }

  if (isAndroid) {
    return "android";
  }

  return "desktop";
}

function showRedirectState(message, destination) {
  const redirectPanel = document.getElementById("redirect-panel");
  const redirectMessage = document.getElementById("redirect-message");
  const supportingText = document.getElementById("supporting-text");

  document.body.classList.add("is-redirecting");
  redirectPanel.hidden = false;
  redirectMessage.textContent = message;
  supportingText.textContent =
    "If nothing happens, you can use the store links below.";

  window.setTimeout(() => {
    window.location.href = destination;
  }, REDIRECT_DELAY_MS);
}

function initialiseLinks() {
  document.getElementById("app-store-link").href = URLS.appStore;
  document.getElementById("google-play-link").href = URLS.googlePlay;
  document.getElementById("all-links-link").href = URLS.allLinks;
}

function initialisePage() {
  initialiseLinks();

  const deviceType = detectDeviceType();

  if (deviceType === "ios") {
    showRedirectState("Redirecting to the App Store...", URLS.appStore);
    return;
  }

  if (deviceType === "android") {
    showRedirectState("Redirecting to Google Play...", URLS.googlePlay);
  }
}

document.addEventListener("DOMContentLoaded", initialisePage);
