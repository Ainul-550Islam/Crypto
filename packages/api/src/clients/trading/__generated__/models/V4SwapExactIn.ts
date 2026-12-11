/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SwapPathKey } from './SwapPathKey';
export type V4SwapExactIn = {
    action: V4SwapExactIn.action;
    currencyIn: string;
    path: Array<SwapPathKey>;
    amountIn: string;
    amountOutMinimum: string;
    minHopPriceX36?: Array<string>;
};
export namespace V4SwapExactIn {
    export enum action {
        SWAP_EXACT_IN = 'SWAP_EXACT_IN',
    }
}

