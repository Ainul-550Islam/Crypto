/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BridgeProvider } from './BridgeProvider';
import type { ChainId } from './ChainId';
import type { inputToken } from './inputToken';
import type { outputToken } from './outputToken';
import type { PlanStepType } from './PlanStepType';
import type { slippageTolerance } from './slippageTolerance';
/**
 * A truncated representation of a plan step containing only routing information.
 */
export type TruncatedPlanStep = {
    /**
     * The expected value lost versus frictionless execution at current prices, as a percent between -100 and 100. Negative values indicate price improvement. The value for this step alone, computed according to the step's order type; the chained quote's top-level value compounds these.
     */
    priceDifference?: number;
    /**
     * The vendor currently winning a bridge step, ACROSS included. Absent on FASTEST previews, which quote no bridge, and on non-bridge steps. Indicative: plan creation re-runs the bridge competition.
     */
    bridgeProvider?: BridgeProvider;
    stepType: PlanStepType;
    tokenIn?: inputToken;
    tokenInChainId?: ChainId;
    tokenOut?: outputToken;
    tokenOutChainId?: ChainId;
    slippage?: slippageTolerance;
};

