/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { ChainId } from './ChainId';
import type { GasUrgency } from './GasUrgency';
import type { ProtocolItemsAmm } from './ProtocolItemsAmm';
export type DecreasePositionRequest = {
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
     * The percentage of liquidity to remove (1-100).
     */
    liquidityPercentageToDecrease: number;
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
     * If true, native tokens will be withdrawn as WETH instead of unwrapping to ETH.
     */
    withdrawAsWeth?: boolean;
    urgency?: GasUrgency;
};

