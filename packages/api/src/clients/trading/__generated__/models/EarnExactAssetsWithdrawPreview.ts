/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { tokenAmount } from './tokenAmount';
/**
 * Exact-assets withdraw preview. Assets are vault-underlying assets, and shares are vault shares.
 */
export type EarnExactAssetsWithdrawPreview = {
    type: EarnExactAssetsWithdrawPreview.type;
    /**
     * Requested vault underlying assets returned by the withdraw.
     */
    requestedAssetsOut: tokenAmount;
    /**
     * Estimated vault shares spent to withdraw the requested assets.
     */
    estimatedSharesIn: tokenAmount;
};
export namespace EarnExactAssetsWithdrawPreview {
    export enum type {
        EXACT_ASSETS_WITHDRAW = 'EXACT_ASSETS_WITHDRAW',
    }
}

