/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { marginMarketId } from './marginMarketId';
import type { MarginOperation } from './MarginOperation';
import type { marginPositionId } from './marginPositionId';
import type { MarginVenue } from './MarginVenue';
/**
 * One venue's share of the action, as an ordered list of on-chain operations. One venue carries the whole position today, so `legs` has exactly one entry.
 */
export type MarginExecutionLeg = {
    /**
     * The lending venue this leg routes to. Always present, including at its default `MORPHO`.
     */
    venue: MarginVenue;
    /**
     * Server-resolved on the manage keys, where it is the `positionId` the request addressed. Absent on `open` until plan create allocates one.
     */
    subId?: marginPositionId;
    /**
     * Ordered, in the sequence they execute. One on the simple keys. A composite populates more than one, with the equity side on opposite ends depending on which way it moves: a supply (`ADD_COLLATERAL`) goes FIRST, because it strictly lowers LTV, and a withdrawal (`WITHDRAW`) goes LAST, matching what the router does. `close` is a `DECREASE_POSITION` followed by a `SWEEP`.
     */
    operations: Array<MarginOperation>;
    /**
     * On `open` only: the market the quote priced, `open.marketId` in lowercase, which `POST /plan` opens on. Absent on the manage keys, whose market is the position's.
     */
    marketId?: marginMarketId;
};

