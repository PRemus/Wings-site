// Keep this literal: the server compiler can eliminate window-guarded function
// bodies, so serializing a compiled function would produce an empty script.
export const DOM_PATCH_SCRIPT = `(() => {
  if (typeof window === "undefined" || typeof Node === "undefined") return;

  if (window.__wingsDomPatchInstalled) return;

  const { removeChild, insertBefore } = Node.prototype;

  // Translators can detach React's text nodes without updating its DOM references.
  Node.prototype.removeChild = function (child) {
    if (child.parentNode !== this) return child;
    return removeChild.call(this, child);
  };

  Node.prototype.insertBefore = function (newNode, referenceNode) {
    if (referenceNode && referenceNode.parentNode !== this) return newNode;
    return insertBefore.call(this, newNode, referenceNode);
  };

  window.__wingsDomPatchInstalled = true;
})();`;
