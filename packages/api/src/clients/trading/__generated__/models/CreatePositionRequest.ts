/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { ChainId } from './ChainId';
import type { CreatePoolParameters } from './CreatePoolParameters';
import type { CreatePositionExistingPoolParameters } from './CreatePositionExistingPoolParameters';
import type { CreateToken } from './CreateToken';
import type { GasUrgency } from './GasUrgency';
import type { NullablePermit } from './NullablePermit';
import type { PositionPriceBounds } from './PositionPriceBounds';
import type { PositionTickBounds } from './PositionTickBounds';
import type { ProtocolItemsAmm } from './ProtocolItemsAmm';
export type CreatePositionRequest = {
    walletAddress: Address;
    /**
     * Parameters for an existing pool. Provide either existingPool or newPool, not both.
     */
    existingPool?: CreatePositionExistingPoolParameters;
    /**
     * Parameters for creating a new pool. Provide either existingPool or newPool, not both.
     */
    newPool?: CreatePoolParameters;
    chainId: ChainId;
    protocol: ProtocolItemsAmm;
    /**
     * The token whose amount you are specifying.
     */
    independentToken: CreateToken;
    /**
     * The other token. The server computes the required amount. If provided, the amount is used as a maximum.
     */
    dependentToken?: CreateToken;
    /**
     * Price bounds for the position range. Provide either priceBounds or tickBounds, not both.
     */
    priceBounds?: PositionPriceBounds;
    /**
     * Tick bounds for the position range. Provide either priceBounds or tickBounds, not both.
     */
    tickBounds?: PositionTickBounds;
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
    urgency?: GasUrgency;
    /**
     * Batch permit data for V4 positions.
     */
    batchPermitData?: NullablePermit;
    /**
     * The signed permit.
     */
    signature?: string;
    /**
     * The wallet's native token balance, used for wrapping calculations when one of the tokens is the native token.
     */
    nativeTokenBalance?: string;
};

