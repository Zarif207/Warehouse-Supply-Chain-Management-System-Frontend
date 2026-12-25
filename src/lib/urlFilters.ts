// Keep list filters in the URL so a view can be shared. The native history calls sync with
// Next's useSearchParams, so no server round trip happens while the user types.
export function setUrlParam(key: string, value: string, defaultValue = "") {
  const params = new URLSearchParams(window.location.search);
  if (value && value !== defaultValue) {
    params.set(key, value);
  } else {
    params.delete(key);
  }
  const search = params.toString();
  window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
}

export function clearUrlParams() {
  window.history.replaceState(null, "", window.location.pathname);
}

// Several filters in one write, for example a new status that also goes back to page 1.
export function setUrlParams(updates: Record<string, string>) {
  const params = new URLSearchParams(window.location.search);
  for (const [key, value] of Object.entries(updates)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  const search = params.toString();
  window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
}
