/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { ChainId } from './ChainId';
import type { tokenAmount } from './tokenAmount';
/**
 * A vault deposit input asset amount after all pre-vault routing has completed.
 */
export type EarnPreviewDepositAsset = {
    token: Address;
    chainId: ChainId;
    amount: tokenAmount;
};

