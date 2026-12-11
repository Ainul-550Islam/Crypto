/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TokenListAddress } from './TokenListAddress';
import type { TokenListBridgeInfo } from './TokenListBridgeInfo';
import type { TokenListSafetyInfo } from './TokenListSafetyInfo';
import type { tokenSymbol } from './tokenSymbol';
export type TokenListEntry = {
    /**
     * The name of the token.
     */
    name: string;
    address: TokenListAddress;
    /**
     * The unique ID of the blockchain the entry lives on. Not limited to chains supported for trading: `sort=default` mirrors the hosted token list, which includes non-EVM chains (e.g. Solana).
     */
    chainId: number;
    symbol: tokenSymbol;
    /**
     * The number of decimals supported by the token.
     */
    decimals?: number;
    /**
     * URI of the token logo. Null when no logo is available.
     */
    logoURI?: string | null;
    extensions?: {
        bridgeInfo?: TokenListBridgeInfo;
        safetyInfo?: TokenListSafetyInfo;
    };
};

