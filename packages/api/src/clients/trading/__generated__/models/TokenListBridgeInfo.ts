/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TokenListAddress } from './TokenListAddress';
/**
 * Map of chainId to the token's counterpart address on that chain.
 */
export type TokenListBridgeInfo = Record<string, {
    tokenAddress?: TokenListAddress;
}>;
