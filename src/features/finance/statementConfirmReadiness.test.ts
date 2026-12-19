import { describe, expect, it } from "vitest";
import { canConfirmStatement } from "./statementConfirmReadiness";

const ready = {
  editable: true,
  reconciliationPassed: true,
  pendingCount: 0,
  invalidIncludedCount: 0,
  adjustedMissingReasonCount: 0,
  changedRowCount: 0,
};

describe("canConfirmStatement", () => {
  it("allows confirming when no expense rows are included", () => {
    expect(canConfirmStatement(ready)).toBe(true);
  });

  it.each([
    { editable: false },
    { reconciliationPassed: false },
    { pendingCount: 1 },
    { invalidIncludedCount: 1 },
    { adjustedMissingReasonCount: 1 },
    { changedRowCount: 1 },
  ])("blocks when %o", (override) => {
    expect(canConfirmStatement({ ...ready, ...override })).toBe(false);
  });
});
