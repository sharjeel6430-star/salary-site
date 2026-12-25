// Internal links always do a full page load, so pages from different builds never share scripts.
window.addEventListener("click",function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var a=e.target&&e.target.closest?e.target.closest('a[href^="/"]'):null;if(a&&!a.target&&!a.hasAttribute("download"))e.stopImmediatePropagation()},true);
