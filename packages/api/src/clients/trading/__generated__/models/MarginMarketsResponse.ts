/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MarginMarketRow } from './MarginMarketRow';
/**
 * A page of markets. Rows are in a total order over (exposureToken, counterToken, direction), so a token's rows are contiguous and a cursor resolves to the same row across a catalogue rebuild.
 */
export type MarginMarketsResponse = {
    requestId?: string;
    markets?: Array<MarginMarketRow>;
    /**
     * Absent on the last page, which is how a client knows to stop. Present means more rows exist, never that the next page is non-empty.
     */
    nextCursor?: string;
};

