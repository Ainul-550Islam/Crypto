/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type V2SwapExactInStep = {
    type: V2SwapExactInStep.type;
    recipient: string;
    amountIn: string;
    amountOutMin: string;
    path: Array<string>;
    minHopPriceX36?: Array<string>;
};
export namespace V2SwapExactInStep {
    export enum type {
        V2_SWAP_EXACT_IN = 'V2_SWAP_EXACT_IN',
    }
}

