/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SwapPoolKey } from './SwapPoolKey';
export type V4SwapExactOutSingle = {
    action: V4SwapExactOutSingle.action;
    poolKey: SwapPoolKey;
    zeroForOne: boolean;
    amountOut: string;
    amountInMaximum: string;
    hookData: string;
    minHopPriceX36?: string;
};
export namespace V4SwapExactOutSingle {
    export enum action {
        SWAP_EXACT_OUT_SINGLE = 'SWAP_EXACT_OUT_SINGLE',
    }
}

