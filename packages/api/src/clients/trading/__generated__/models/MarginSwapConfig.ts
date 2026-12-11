/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MarginProtocols } from './MarginProtocols';
import type { RoutingPreference } from './RoutingPreference';
import type { slippageTolerance } from './slippageTolerance';
/**
 * Execution policy for the WALLET-side swap, and nothing else. It names no token, no chain, no amount and no trade type: identity lives at the top level in `walletToken`/`walletChainId`, the magnitude lives in the action key, and exact-in versus exact-out follows from whether the action pays in or pays out.
 *
 * `slippageTolerance` is required and must be below 100, since at 100% the floor the position is sized on is zero. `autoSlippage` is refused by name with a `RequestValidationError`, as on the leverage leg: this tolerance derives that floor, and a resolved auto-slippage value is not visible to the sizing path.
 *
 * Kept separate from `walletToken` because the two have different lifetimes: `walletToken` is always meaningful, while this block can be moot, since paying in the collateral token needs no funding swap at all and whether one is needed is a routing outcome not knowable at request time.
 */
export type MarginSwapConfig = {
    /**
     * The WALLET-side swap’s tolerance, from 0 up to but excluding 100. Derives `funding.output.minimumAmount`, which is the equity the position is sized on — not `funding.output.amount`.
     */
    slippageTolerance: slippageTolerance;
    protocols?: MarginProtocols;
    /**
     * Defaults to `BEST_PRICE`, matching every other quote in this API. This leg is the slowest call in a margin quote, and `FASTEST` takes roughly a second off it for a handful of basis points -- which `slippageTolerance` already floors before the position is sized. Send `FASTEST` when the quote is indicative and the latency matters more than the last few bps.
     */
    routingPreference?: RoutingPreference;
};

