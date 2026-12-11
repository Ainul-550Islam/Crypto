/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { inputToken } from './inputToken';
export type PermissionsResult = {
    token: inputToken;
    /**
     * Whether the token requires a permissioned adapter to trade.
     */
    isPermissioned: boolean;
    /**
     * Only provided when isPermissioned is true. Indicates whether the wallet is allowed to swap this token.
     */
    isAllowlisted?: boolean;
    /**
     * Address of the permissioned adapter token to use in place of the underlying token. Always provided when isPermissioned is true.
     */
    adapterTokenAddress?: string;
    /**
     * URL the wallet holder must visit to complete KYC and become allowlisted. Always provided when isAllowlisted is false.
     */
    kycUrl?: string;
    /**
     * KYC provider display name (e.g. "Superstate"). Always provided when isPermissioned is true.
     */
    issuer?: string;
};

