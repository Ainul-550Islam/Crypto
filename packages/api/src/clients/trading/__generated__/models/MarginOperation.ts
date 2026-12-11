/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { marginFixedPoint18 } from './marginFixedPoint18';
import type { MarginOperationType } from './MarginOperationType';
import type { tokenAmount } from './tokenAmount';
/**
 * The confirmed bounds for one operation. Which fields are set follows from `type`; they are the numbers that stamp into router calldata, so token amounts are in the token's native decimals while LTV and prices are 18-decimal fixed point.
 */
export type MarginOperation = {
    /**
     * Which on-chain router call this operation compiles to. Always present.
     */
    type: MarginOperationType;
    /**
     * `INCREASE_POSITION` only: the exact-out buy of the collateral asset.
     */
    collateralToBuy?: tokenAmount;
    /**
     * `INCREASE_POSITION` only: the binding cap on debt spent, the expected debt padded UP by the leverage leg's `slippageTolerance`. Mandatory and non-zero on-chain, since the router refuses a zero bound outright; a fill too small to bound is refused as a 422 `MARGIN_SWAP_INSUFFICIENT_LIQUIDITY`. Derived from the top-level tolerance and never from `swapConfig`'s, so widening the wallet-side swap cannot loosen the MEV backstop.
     */
    maxDebtIn?: tokenAmount;
    /**
     * `DECREASE_POSITION` only: the debt cleared at the venue. On `close` this deliberately EXCEEDS the debt read at quote time by the projected accrual over the inclusion window, so the repay does not come up short and revert; the trailing `SWEEP` returns the excess.
     */
    debtToRepay?: tokenAmount;
    /**
     * `DECREASE_POSITION` only: the cap on collateral sold to raise `debtToRepay`, padded UP by the leverage leg's `slippageTolerance`.
     */
    maxCollateralIn?: tokenAmount;
    /**
     * The health assertion the router checks AFTER executing, so the calldata enforces the ceiling the quote refused to cross rather than trusting the fill to respect it. Set on every operation of the equity keys and the six leverage-target keys; absent on `open`, on `close` and on `SWEEP`.
     */
    maxLtvAfter?: marginFixedPoint18;
    /**
     * `ADD_COLLATERAL` and `WITHDRAW` only: the magnitude in the collateral token, always positive, since the direction is the operation's own. On an add that was funded by a wallet-side swap this is the swap's FLOOR (`funding.output.minimumAmount`) rather than its expected output, because collateral the swap does not deliver is collateral the venue never receives.
     */
    amount?: tokenAmount;
    /**
     * Optional per-hop bound; `"0"` disables it. 18-decimal on the wire, X36 at encode. Not populated today.
     */
    minHopPrice?: marginFixedPoint18;
    /**
     * This operation's quoted fill, and the price-drift reference when `POST /plan` re-stamps. On the venue's own (collateral, debt) orientation, debt per collateral, so a short's reads inverted relative to `display.effectivePrice`. Present on `INCREASE_POSITION` and `DECREASE_POSITION`, the two operations that swap; absent on the rest.
     */
    effectivePrice?: marginFixedPoint18;
};

