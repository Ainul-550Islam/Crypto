/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MarginDirection } from './MarginDirection';
import type { marginMarketId } from './marginMarketId';
import type { MarginTokenMetadata } from './MarginTokenMetadata';
import type { MarginVenue } from './MarginVenue';
import type { MarginVenueMarket } from './MarginVenueMarket';
/**
 * One row per (exposureToken, counterToken, direction). A venue market is a (collateral, debt) pair, and each one produces BOTH readings: the same on-chain position is a long of its collateral and a short of its debt, and shorting a token is only ever expressible as a market whose debt it is. Carries no `oraclePrice`: a mark belongs to a VENUE's oracle and two venues on one market need not agree, so a row-level price is a number no venue necessarily quoted. Carries no `feeBps` either: a pool fee tier is not a cost, since a 5bps pool with thin liquidity fills worse than a 30bps pool with depth. `effectivePrice` on a quote answers that, carrying the fee and the impact together.
 */
export type MarginMarketRow = {
    exposureToken?: MarginTokenMetadata;
    counterToken?: MarginTokenMetadata;
    direction?: MarginDirection;
    /**
     * The venue of the headline market, the one behind `maxLeverage`. Several `venueMarkets` entries can share it, so it does not name the market.
     */
    headlineVenue?: MarginVenue;
    /**
     * The `marketId` of the headline market, the one behind `maxLeverage`: always the `marketId` of one of the row's `venueMarkets` entries. A quote opens on the market its `open.marketId` names, which need not be this one.
     */
    headlineMarketId?: marginMarketId;
    maxLeverage?: string;
    /**
     * Every market serving the pair that is open to new positions, one entry per market, each under its own `marketId`: a venue with several markets on the pair appears once for each.
     */
    venueMarkets?: Array<MarginVenueMarket>;
};

