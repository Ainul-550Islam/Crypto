/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { ChainId } from './ChainId';
import type { GasUrgency } from './GasUrgency';
import type { LPToken } from './LPToken';
import type { NullablePermit } from './NullablePermit';
import type { ProtocolItemsAmm } from './ProtocolItemsAmm';
export type IncreasePositionRequest = {
    walletAddress: Address;
    chainId: ChainId;
    protocol: ProtocolItemsAmm;
    token0Address: Address;
    token1Address: Address;
    /**
     * The NFT token ID for V3/V4 positions. Not required for V2.
     */
    nftTokenId?: string;
    /**
     * The token whose amount you are specifying.
     */
    independentToken: LPToken;
    /**
     * Slippage tolerance as a decimal (e.g., 0.5 for 0.5%).
     */
    slippageTolerance?: number;
    /**
     * Unix timestamp after which the transaction will revert.
     */
    deadline?: number;
    /**
     * If true, the response will include the gas fee.
     */
    simulateTransaction?: boolean;
    /**
     * Batch permit data for V4 positions.
     */
    v4BatchPermitData?: NullablePermit;
    /**
     * The signed permit.
     */
    signature?: string;
    urgency?: GasUrgency;
};

