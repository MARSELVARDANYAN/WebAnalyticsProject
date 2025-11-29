export function getDeviceInfo() {
  const ua = navigator.userAgent;

  return {
    userAgent: ua,
    platform: navigator.platform,
    vendor: navigator.vendor,
    language: navigator.language,
  };
}

export function getScreenResolution() {
  return `${window.screen.width}x${window.screen.height}`;
}
