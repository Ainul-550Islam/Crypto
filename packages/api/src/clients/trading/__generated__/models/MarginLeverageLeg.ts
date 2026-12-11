/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { slippageTolerance } from './slippageTolerance';
/**
 * The LEVERAGE leg's controls: the flash-accounted, debt-funded swap inside the router. Required on every action that moves leverage, and forbidden on `addEquity` and `withdrawEquity`, which hold size and let leverage follow.
 */
export type MarginLeverageLeg = {
    /**
     * The leverage leg's tolerance, always an explicit percentage. Independent of `swapConfig.slippageTolerance`; neither defaults from the other. There is deliberately no `autoSlippage` counterpart here, because this tolerance derives `maxDebtIn`/`maxCollateralIn`, which stamp into calldata as the MEV backstop, and a routing heuristic must not size a binding fund-safety bound.
     */
    slippageTolerance: slippageTolerance;
};

