/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { ChainId } from './ChainId';
/**
 * A token as a response carries it. No symbol or name: this endpoint resolves markets, not token metadata, and a client merges display fields from its own token lists by address.
 */
export type MarginTokenMetadata = {
    address?: Address;
    chainId?: ChainId;
    decimals?: number;
};

