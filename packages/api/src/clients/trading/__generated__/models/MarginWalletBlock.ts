/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { ChainId } from './ChainId';
import type { MarginSwapConfig } from './MarginSwapConfig';
/**
 * The wallet-side block: the token crossing the wallet boundary, where it sits, and how its swap should execute. Required in full on every action that moves equity, and forbidden in full on `increaseLeverage` and `decreaseLeverage`, which hold equity. It is never genuinely optional: whether it applies follows from the action key alone.
 */
export type MarginWalletBlock = {
    /**
     * The token crossing the wallet boundary. Deliberately not named `tokenIn`: `close` and the `withdrawEquity*` keys pay OUT, so an "in" name would be wrong on four of the ten keys. Flow direction is read off the action key and never restated here. The action key's `amount` is denominated in this token, except on `withdrawEquity`.
     */
    walletToken: Address;
    /**
     * Where `walletToken` sits. Differing from `positionChainId` means cross-chain funding, which is pay-in only.
     */
    walletChainId: ChainId;
    swapConfig: MarginSwapConfig;
};

