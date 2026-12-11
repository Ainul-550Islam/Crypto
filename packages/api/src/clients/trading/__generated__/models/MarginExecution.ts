/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { ChainId } from './ChainId';
import type { MarginDirection } from './MarginDirection';
import type { MarginExecutionLeg } from './MarginExecutionLeg';
import type { MarginFunding } from './MarginFunding';
import type { MarginIntent } from './MarginIntent';
import type { marginLeverage } from './marginLeverage';
import type { marginPositionId } from './marginPositionId';
import type { senderWalletAddress } from './senderWalletAddress';
import type { slippageTolerance } from './slippageTolerance';
/**
 * Everything `POST /plan` needs, and nothing it does not. This subtree is what a client echoes back to create a plan; `display` never is.
 */
export type MarginExecution = {
    positionChainId: ChainId;
    swapper: senderWalletAddress;
    exposureToken: Address;
    counterToken: Address;
    /**
     * Echoed from the request. Always present, including at its default `LONG`.
     */
    direction: MarginDirection;
    /**
     * Which action was priced, derived from the request's action key. Always present.
     */
    intent: MarginIntent;
    /**
     * The position addressed. Absent on `open`.
     */
    positionId?: marginPositionId;
    /**
     * Echoed from the request. Present iff the action key names a leverage target: `open` and the six leverage-target keys. Absent on `close`, `addEquity` and `withdrawEquity`.
     */
    leverageTarget?: marginLeverage;
    /**
     * The leverage leg's confirmed tolerance, echoed from the top-level `slippageTolerance`. Absent on `addEquity` and `withdrawEquity`, which forbid it because they price no leverage leg. There is no AMM allowlist beside it: the leverage leg is v4 by construction, so it could not honour one; the wallet-side swap carries its own in the request's `swapConfig.protocols`.
     */
    slippageTolerance?: slippageTolerance;
    /**
     * The wallet-side swap as priced. Present IFF a swap was actually priced, so its presence is the signal that one happened. Absent when the action moves no equity in (`close`, `increaseLeverage`, `decreaseLeverage`, `withdrawEquity` and the two withdraw composites), and absent when `walletToken` already IS the position's collateral, since paying in the collateral itself needs no swap and a block whose input and output name the same token and amount describes no trade.
     */
    funding?: MarginFunding;
    /**
     * Always present. One entry today: a single venue carries the whole position.
     */
    legs: Array<MarginExecutionLeg>;
};

