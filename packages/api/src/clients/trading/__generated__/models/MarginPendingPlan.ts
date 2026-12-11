/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MarginVenue } from './MarginVenue';
/**
 * The one plan-store read, and a deliberately weaker guarantee than the rest of this response: session-scoped and TTL-bound, so absent rather than wrong once a row ages out. Acceptable only because no funds are at risk in that state.
 */
export type MarginPendingPlan = {
    planId?: string;
    /**
     * Epoch milliseconds. Rendered as a string by proto3 JSON; the client does not sort on it.
     */
    createdAt?: number;
    /**
     * 0-based index of the first step that is not COMPLETE.
     */
    currentStep?: number;
    /**
     * False once an in-progress step carries a proof: that transaction may have landed, so cancelling could strand what it moved.
     */
    cancellable?: boolean;
    marketKey?: string;
    venue?: MarginVenue;
    collateralToken?: string;
    debtToken?: string;
    stepCount?: number;
};

