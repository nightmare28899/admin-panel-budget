export type StatementConfirmReadinessInput = {
  editable: boolean;
  reconciliationPassed: boolean;
  pendingCount: number;
  invalidIncludedCount: number;
  adjustedMissingReasonCount: number;
  changedRowCount: number;
};

/**
 * A reviewed statement can be confirmed even when no row is included as a new
 * expense (every charge may already be registered); confirming is what unlocks
 * payment registration.
 */
export function canConfirmStatement(input: StatementConfirmReadinessInput): boolean {
  return (
    input.editable &&
    input.reconciliationPassed &&
    input.pendingCount === 0 &&
    input.invalidIncludedCount === 0 &&
    input.adjustedMissingReasonCount === 0 &&
    input.changedRowCount === 0
  );
}
