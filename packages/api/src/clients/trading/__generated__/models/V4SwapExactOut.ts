/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SwapPathKey } from './SwapPathKey';
export type V4SwapExactOut = {
    action: V4SwapExactOut.action;
    currencyOut: string;
    path: Array<SwapPathKey>;
    amountOut: string;
    amountInMaximum: string;
    minHopPriceX36?: Array<string>;
};
export namespace V4SwapExactOut {
    export enum action {
        SWAP_EXACT_OUT = 'SWAP_EXACT_OUT',
    }
}

