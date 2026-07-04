const platform = navigator.userAgentData?.platform || navigator.platform || "";
const platformName = platform.toLowerCase();
const preferredPlatform = platformName.includes("mac")
  ? "mac"
  : platformName.includes("win")
    ? "windows"
    : null;

if (preferredPlatform) {
  document.querySelectorAll(`[data-platform="${preferredPlatform}"]`).forEach((button) => {
    button.setAttribute("aria-current", "true");
  });
}
