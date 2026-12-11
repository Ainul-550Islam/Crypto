/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { EarnPreviewDepositAsset } from './EarnPreviewDepositAsset';
import type { tokenAmount } from './tokenAmount';
/**
 * Deposit preview. Asset amounts are vault-underlying assets, and share amounts are vault shares.
 */
export type EarnDepositPreview = {
    type: EarnDepositPreview.type;
    /**
     * Vault underlying assets that will be deposited after any swap, bridge, wrap, or unwrap steps.
     */
    depositAssets: Array<EarnPreviewDepositAsset>;
    /**
     * Estimated vault shares received from the deposit.
     */
    estimatedSharesOut: tokenAmount;
};
export namespace EarnDepositPreview {
    export enum type {
        DEPOSIT = 'DEPOSIT',
    }
}

