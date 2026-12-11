/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MarginVenue } from './MarginVenue';
/**
 * One venue's share of a position. Legs liquidate independently, which is why the row's risk numbers are the nearest leg's rather than a blend.
 */
export type MarginPositionLeg = {
    venue?: MarginVenue;
    /**
     * The `positionId` handle every quote action key echoes back. Returned whether or not a screen renders it.
     */
    subId?: string;
    /**
     * The MarginAccount this leg lives at, derived offchain from (swapper, subId).
     */
    account?: string;
    debt?: string;
    /**
     * Best effort, like the markets feed: absent when the venue's rate read did not return, never zero, because an unread rate and a zero rate differ.
     */
    borrowRate?: string;
};

