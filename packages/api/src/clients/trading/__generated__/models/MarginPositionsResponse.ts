/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MarginPendingPlan } from './MarginPendingPlan';
import type { MarginPositionRow } from './MarginPositionRow';
/**
 * A page of positions. Rows are in a total order over (exposureToken, counterToken, direction), the same order the markets feed uses.
 */
export type MarginPositionsResponse = {
    requestId?: string;
    positions?: Array<MarginPositionRow>;
    /**
     * Absent on the last page, which is how a client knows to stop. Present means more rows exist, never that the next page is non-empty.
     */
    nextCursor?: string;
    /**
     * The margin plans this swapper started and has not finished, newest first, so a client can offer to resume or cancel one. Terminal plans are excluded server-side, and so is a plan whose execute deadline has passed, since its MARGIN_EXECUTE can only revert; one with an in-progress step carrying a proof stays, uncancellable, because that transaction may have landed. Served on the first page only: a request carrying `cursor` gets [] here, so concatenating pages never repeats a plan. Serializes as [] when the read ran and found nothing; it cannot express "not read", so a degraded plan-store read logs a warning and reports empty rather than failing the page.
     */
    pendingPlans?: Array<MarginPendingPlan>;
};

