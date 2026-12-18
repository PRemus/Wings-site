import assert from "node:assert/strict";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { DOM_PATCH_SCRIPT } from "../lib/dom-patch.ts";

function fixture() {
  const calls = { remove: 0, insert: 0 };
  class TestNode {
    parentNode: TestNode | null = null;
    removeChild(child: TestNode) {
      calls.remove++;
      if (child.parentNode !== this) throw new Error("NotFoundError");
      child.parentNode = null;
      return child;
    }
    insertBefore(newNode: TestNode, referenceNode: TestNode | null) {
      calls.insert++;
      if (referenceNode && referenceNode.parentNode !== this)
        throw new Error("NotFoundError");
      if (newNode === this) throw new Error("HierarchyRequestError");
      newNode.parentNode = this;
      return newNode;
    }
  }
  const browser: { __wingsDomPatchInstalled?: boolean } = {};
  const context = { window: browser, Node: TestNode };
  runInNewContext(DOM_PATCH_SCRIPT, context);
  return { TestNode, browser, context, calls };
}

test("DOM patch is safe during SSR and when Node is unavailable", () => {
  assert.doesNotThrow(() => runInNewContext(DOM_PATCH_SCRIPT, {}));
  assert.doesNotThrow(() => runInNewContext(DOM_PATCH_SCRIPT, { window: {} }));
});

test("DOM patch skips removal of detached or reparented text nodes", () => {
  const { TestNode, calls } = fixture();
  const parent = new TestNode();
  const child = new TestNode();
  assert.equal(parent.removeChild(child), child);
  child.parentNode = new TestNode();
  assert.equal(parent.removeChild(child), child);
  assert.equal(calls.remove, 0);
  assert.notEqual(child.parentNode, null);
});

test("DOM patch skips insertion before a stale reference without moving nodes", () => {
  const { TestNode, calls } = fixture();
  const parent = new TestNode();
  const reference = new TestNode();
  const child = new TestNode();
  const originalParent = new TestNode();
  child.parentNode = originalParent;
  assert.equal(parent.insertBefore(child, reference), child);
  reference.parentNode = new TestNode();
  assert.equal(parent.insertBefore(child, reference), child);
  assert.equal(calls.insert, 0);
  assert.equal(child.parentNode, originalParent);
});

test("valid mutations still use native operations, return values and errors", () => {
  const { TestNode, calls } = fixture();
  const parent = new TestNode();
  const reference = new TestNode();
  const child = new TestNode();
  reference.parentNode = parent;
  assert.equal(parent.insertBefore(child, reference), child);
  assert.equal(child.parentNode, parent);
  assert.equal(parent.removeChild(child), child);
  assert.equal(child.parentNode, null);
  assert.equal(parent.insertBefore(child, null), child);
  assert.throws(() => parent.insertBefore(parent, null), /HierarchyRequestError/);
  assert.deepEqual(calls, { remove: 1, insert: 3 });
});

test("DOM patch is installed only once per browser window", () => {
  const { TestNode, browser, context } = fixture();
  assert.equal(browser.__wingsDomPatchInstalled, true);
  const remove = TestNode.prototype.removeChild;
  const insert = TestNode.prototype.insertBefore;
  runInNewContext(DOM_PATCH_SCRIPT, context);
  assert.equal(TestNode.prototype.removeChild, remove);
  assert.equal(TestNode.prototype.insertBefore, insert);
});
