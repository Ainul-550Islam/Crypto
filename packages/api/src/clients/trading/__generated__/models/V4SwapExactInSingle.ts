/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SwapPoolKey } from './SwapPoolKey';
export type V4SwapExactInSingle = {
    action: V4SwapExactInSingle.action;
    poolKey: SwapPoolKey;
    zeroForOne: boolean;
    amountIn: string;
    amountOutMinimum: string;
    hookData: string;
    minHopPriceX36?: string;
};
export namespace V4SwapExactInSingle {
    export enum action {
        SWAP_EXACT_IN_SINGLE = 'SWAP_EXACT_IN_SINGLE',
    }
}

