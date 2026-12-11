/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ChainId } from './ChainId';
import type { QuoteInput } from './QuoteInput';
import type { QuoteOutput } from './QuoteOutput';
import type { slippageTolerance } from './slippageTolerance';
import type { tokenAmount } from './tokenAmount';
/**
 * The wallet-side swap as priced, in the same shape `/quote` uses for an ordinary swap, so the funding leg reads natively rather than inventing a fourth swap-quote vocabulary. Present IFF a swap was actually priced, so its presence is the signal that one happened. `output.minimumAmount` is the equity the position was SIZED on, not `output.amount`: collateral the swap does not deliver is collateral the venue never receives. Carries no `protocols` and no `autoSlippage`: the first was a request echo that no consumer read and that could not express absence, and the second is a request-side mode whose only useful answer is the percent it resolved to, which `slippageTolerance` already carries.
 */
export type MarginFunding = {
    /**
     * Where `walletToken` sits. Equal to `tokenOutChainId` today, since cross-chain funding is not served.
     */
    tokenInChainId: ChainId;
    /**
     * The caller's spend in `walletToken`. Exact-in, so `maximumAmount` equals `amount`.
     */
    input: QuoteInput;
    /**
     * The collateral bought. `minimumAmount` is the floor the position is sized against; `recipient` is the `swapper`.
     */
    output: QuoteOutput;
    /**
     * The wallet-side tolerance the floor was derived at, which `POST /plan` re-derives against. Echoed from `swapConfig.slippageTolerance`, which is required in practice today since `autoSlippage` is not resolved yet.
     */
    slippageTolerance?: slippageTolerance;
    /**
     * Cross-chain pay-in only: the guaranteed bridge floor. Not populated today, since cross-chain funding is refused with `MARGIN_FUNDING_SWAP_UNSUPPORTED`.
     */
    minBridgeOut?: tokenAmount;
    /**
     * How far this swap lands from the pool's price, as a percent, exactly as `/quote` reports it. Reported, never refused: this leg spends the caller's own funds at the tolerance they chose, unlike the leverage leg, whose impact is multiplied by leverage and is refused past a ceiling with a 422 `MARGIN_SWAP_PRICE_IMPACT`. Absent when the quote carried no measurement, which is not the same as zero.
     */
    priceImpact?: number;
};

