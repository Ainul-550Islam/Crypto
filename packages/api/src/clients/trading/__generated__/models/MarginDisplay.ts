/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { marginFixedPoint18 } from './marginFixedPoint18';
import type { marginLeverage } from './marginLeverage';
import type { tokenAmount } from './tokenAmount';
/**
 * What the confirmation modal renders: projections of the position IF this action executes. Present state lives on the positions read, not here. Ignored by `POST /plan`: projections are not execution inputs.
 *
 * Two prices, never mixed: `oraclePrice` is the venue's own mark and drives every risk output, while `effectivePrice` is what the leverage swap realizes and drives sizing. They differ by the spread, and substituting one for the other sizes a position against a figure the swap will not achieve.
 *
 * A `close` describes a position that will not exist, so it reports `size` `"0"`, `effectivePrice`, `oraclePrice`, `collateralReturned` and `debtRepaid` only: no leverage, liquidation price, buffer, health factor or borrow rate, because zeroes there would read as real, and `legs` is `[]`.
 */
export type MarginDisplay = {
    /**
     * Exposure asset, native decimals, summed across legs. `"0"` on `close`.
     */
    size?: string;
    /**
     * Position over equity as a decimal string. Echoes the request's target on `open` and the six leverage-target keys, and is DERIVED from the position on `addEquity` and `withdrawEquity`, where leverage follows from the collateral moving. Absent on `close`.
     */
    leverage?: marginLeverage;
    /**
     * The quoted fill including fees, impact and slippage, size-weighted across legs. A property of a swap, so it is absent on `addEquity` and `withdrawEquity`, which perform none: reporting the mark there would be the exact substitution this field exists to prevent. In TRADER terms (counter per exposure): on a short, the reciprocal of the operation's `effectivePrice`.
     */
    effectivePrice?: marginFixedPoint18;
    /**
     * The oracle price at which LTV reaches LLTV. Multi-leg: the nearest leg's, because legs liquidate independently. Absent on `close`. In TRADER terms (counter per exposure), the same frame as `oraclePrice` and `effectivePrice`.
     */
    liquidationPrice?: marginFixedPoint18;
    /**
     * collateral x LLTV / debt; liquidatable below 1, that is below `"1000000000000000000"`. Nearest leg. The one risk number that normalizes across venues, so it is what a client bands into Healthy / Caution / Risky; the band thresholds are a product call and stay client-side. Absent on `close`.
     */
    healthFactor?: marginFixedPoint18;
    /**
     * Annualized borrow rate on the debt, size-weighted across legs. Absent when the selected venue's rate read supplied none, and on `close`.
     */
    borrowRate?: marginFixedPoint18;
    /**
     * The venue's liquidation-reference price, in TRADER terms (counter per exposure): reciprocated on a short, the same frame as `effectivePrice` and `liquidationPrice`.
     */
    oraclePrice?: marginFixedPoint18;
    /**
     * `close` only: the collateral handed back after the router has sold what `maxCollateralIn` allows to buy the debt back. The floor of the payout, since the cap is padded against the caller.
     */
    collateralReturned?: tokenAmount;
    /**
     * `close` only: the debt the position owed as read, which is what the close clears. Smaller than the operation's `debtToRepay`, whose excess the `SWEEP` returns.
     */
    debtRepaid?: tokenAmount;
};

