/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type V2SwapExactOutStep = {
    type: V2SwapExactOutStep.type;
    recipient: string;
    amountOut: string;
    amountInMax: string;
    path: Array<string>;
    minHopPriceX36?: Array<string>;
};
export namespace V2SwapExactOutStep {
    export enum type {
        V2_SWAP_EXACT_OUT = 'V2_SWAP_EXACT_OUT',
    }
}

