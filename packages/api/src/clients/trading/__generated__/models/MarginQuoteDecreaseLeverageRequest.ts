/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MarginLeverageAction } from './MarginLeverageAction';
import type { MarginLeverageLeg } from './MarginLeverageLeg';
import type { MarginQuoteRequestBase } from './MarginQuoteRequestBase';
/**
 * Lower leverage on an existing position. Equity is held, so nothing crosses the wallet boundary. `walletToken`, `walletChainId` and `swapConfig` are forbidden. Leverage moves, so the leverage leg's `slippageTolerance` is required. The nine other action keys are forbidden, which is what makes EXACTLY ONE enforceable: the ten `oneOf` branches alone do not say it, because a pair drawn from two different peer-rule groups (say `open` with `increaseLeverage`) matches exactly one branch.
 */
export type MarginQuoteDecreaseLeverageRequest = (MarginQuoteRequestBase & MarginLeverageLeg & {
    decreaseLeverage: MarginLeverageAction;
});

