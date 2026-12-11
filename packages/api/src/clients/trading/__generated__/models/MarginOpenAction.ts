/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { marginLeverage } from './marginLeverage';
import type { marginMarketId } from './marginMarketId';
import type { tokenAmount } from './tokenAmount';
/**
 * `open`. No `positionId`: the server allocates one at plan create.
 */
export type MarginOpenAction = {
    leverageTarget: marginLeverage;
    /**
     * The equity magnitude, in `walletToken`'s native decimals.
     */
    amount: tokenAmount;
    /**
     * The market to open on, as `GET /margin/markets` lists it in `venueMarkets[].marketId`. The quote prices this market alone and never moves the open to another market or venue. A missing or malformed id is a 400 `RequestValidationError`; one that names no market `GET /margin/markets` lists on `positionChainId` is a 422 `MARGIN_MARKET_NOT_FOUND`; one whose market is not the request's pair on the side `direction` puts it is a 400 `MARGIN_MARKET_MISMATCH`; one whose market `direction` reads in a way `GET /margin/markets` does not list it, a USD stablecoin as the exposure against a volatile token or the `SHORT` of a stablecoin against a stablecoin, is a 400 `MARGIN_MIRRORED_READING`; and one on a market closed to new positions is a 422 `MARGIN_NO_ELIGIBLE_VENUE`.
     */
    marketId: marginMarketId;
};

