/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MarginEquityAction } from './MarginEquityAction';
import type { MarginQuoteRequestBase } from './MarginQuoteRequestBase';
import type { MarginWalletBlock } from './MarginWalletBlock';
/**
 * Add equity and let leverage fall. Size is held, so there is no leverage swap to bound. Equity crosses the wallet boundary, so `walletToken`, `walletChainId` and `swapConfig` are required. Leverage is not targeted, so the top-level `slippageTolerance` is forbidden. The nine other action keys are forbidden, which is what makes EXACTLY ONE enforceable: the ten `oneOf` branches alone do not say it, because a pair drawn from two different peer-rule groups (say `open` with `increaseLeverage`) matches exactly one branch.
 */
export type MarginQuoteAddEquityRequest = (MarginQuoteRequestBase & MarginWalletBlock & {
    addEquity: MarginEquityAction;
});

