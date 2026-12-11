/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { ChainId } from './ChainId';
import type { ProtocolItemsAmm } from './ProtocolItemsAmm';
export type ClaimFeesRequest = {
    protocol: ProtocolItemsAmm;
    walletAddress: Address;
    chainId: ChainId;
    /**
     * The NFT token ID identifying the position.
     */
    tokenId: string;
    /**
     * If true, the response will include the gas fee.
     */
    simulateTransaction?: boolean;
    /**
     * If true, native tokens will be collected as WETH instead of unwrapping to ETH.
     */
    collectAsWeth?: boolean;
};

