/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type V3SwapExactOutStep = {
    type: V3SwapExactOutStep.type;
    recipient: string;
    amountOut: string;
    amountInMax: string;
    /**
     * Hex-encoded packed V3 path (e.g. `0xa0b8...000bb8c02aaa...`).
     */
    path: string;
    minHopPriceX36?: Array<string>;
};
export namespace V3SwapExactOutStep {
    export enum type {
        V3_SWAP_EXACT_OUT = 'V3_SWAP_EXACT_OUT',
    }
}

