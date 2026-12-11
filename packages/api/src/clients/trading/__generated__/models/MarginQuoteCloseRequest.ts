/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MarginLeverageLeg } from './MarginLeverageLeg';
import type { MarginPositionAction } from './MarginPositionAction';
import type { MarginQuoteRequestBase } from './MarginQuoteRequestBase';
import type { MarginWalletBlock } from './MarginWalletBlock';
/**
 * Close the whole position. Structurally neither a leverage target nor an amount: it is the entire position. Equity crosses the wallet boundary, so `walletToken`, `walletChainId` and `swapConfig` are required. Leverage moves, so the leverage leg's `slippageTolerance` is required. The nine other action keys are forbidden, which is what makes EXACTLY ONE enforceable: the ten `oneOf` branches alone do not say it, because a pair drawn from two different peer-rule groups (say `open` with `increaseLeverage`) matches exactly one branch.
 */
export type MarginQuoteCloseRequest = (MarginQuoteRequestBase & MarginWalletBlock & MarginLeverageLeg & {
    close: MarginPositionAction;
});

