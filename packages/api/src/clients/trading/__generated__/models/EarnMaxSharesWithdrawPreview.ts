/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { tokenAmount } from './tokenAmount';
/**
 * Max-shares withdraw preview. Assets are vault-underlying assets, and shares are vault shares.
 */
export type EarnMaxSharesWithdrawPreview = {
    type: EarnMaxSharesWithdrawPreview.type;
    /**
     * Vault shares spent by the max-shares redeem.
     */
    maxRedeemableSharesIn: tokenAmount;
    /**
     * Estimated vault underlying assets received by redeeming max redeemable shares.
     */
    previewAssetsOut: tokenAmount;
};
export namespace EarnMaxSharesWithdrawPreview {
    export enum type {
        MAX_SHARES_WITHDRAW = 'MAX_SHARES_WITHDRAW',
    }
}

