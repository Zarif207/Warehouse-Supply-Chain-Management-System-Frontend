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
