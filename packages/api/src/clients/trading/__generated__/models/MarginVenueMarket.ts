/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { marginMarketId } from './marginMarketId';
import type { MarginVenue } from './MarginVenue';
/**
 * One market serving the pair, for the advanced breakdown. A venue can list several, each its own entry under its own `marketId`. The row's `maxLeverage` is the HEADLINE market's: the `venueMarkets` entry with the greatest `maxLeverage`, the first listed on a tie. `headlineMarketId` names it, and `headlineVenue` names only its venue, which several entries can share.
 */
export type MarginVenueMarket = {
    venue?: MarginVenue;
    adapter?: Address;
    /**
     * Morpho's own market id, for display and links. Absent where the (adapter, pair) IS the market. Never an input: an `open` names its market by `marketId`.
     */
    venueMarketId?: string;
    /**
     * Decimal string, derived from the venue's BORROW-side LTV with the LTV cliff buffer already applied. Server-authored: a client must not compute this from `lltv`, or its ceiling and the quote's refusal disagree. The policy ceiling, not a guarantee: a quote near it can still be refused once its swap is priced. Note the buffer SCALES the ceiling rather than subtracting from it, so 86% at 400bps is 82.56% and not 82%.
     */
    maxLeverage?: string;
    /**
     * The liquidation boundary itself, 18-decimal fixed point. Shown, never used to derive the ceiling.
     */
    lltv?: string;
    /**
     * Annual borrow rate, 18-decimal fixed point. Read from chain through the same function `POST /margin/quote` reads it through. Absent when the venue's rate read failed, which is not a rate of zero.
     */
    borrowRate?: string;
    /**
     * What the venue can actually lend, in raw debt-token units. On Aave this is `min(virtual balance, borrow cap - debt)`: the cap usually binds first, so the balance alone overstates it. Absent when the read failed, and always absent on `AAVE_V4`, whose liquidity is not read.
     */
    availableBorrowLiquidity?: string;
    /**
     * The market's id: what `open.marketId` names on `POST /margin/quote` to open on exactly this market.
     */
    marketId?: marginMarketId;
};

