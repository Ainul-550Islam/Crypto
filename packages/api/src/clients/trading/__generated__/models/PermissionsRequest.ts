/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ChainId } from './ChainId';
import type { inputToken } from './inputToken';
import type { senderWalletAddress } from './senderWalletAddress';
export type PermissionsRequest = {
    walletAddress: senderWalletAddress;
    /**
     * Tokens to check permissions for. Maximum of 2 per request.
     */
    tokens: Array<inputToken>;
    chainId: ChainId;
};

