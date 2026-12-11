/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { GasUrgency } from './GasUrgency';
import type { LPToken } from './LPToken';
import type { V2PoolParameters } from './V2PoolParameters';
/**
 * Request to create a full-range V2 liquidity position.
 */
export type CreateClassicPositionRequest = {
    walletAddress: Address;
    poolParameters: V2PoolParameters;
    independentToken: LPToken;
    dependentToken?: LPToken;
    /**
     * Slippage tolerance as a decimal (e.g., 0.5 for 0.5%).
     */
    slippageTolerance?: number;
    /**
     * Transaction deadline in seconds.
     */
    deadline?: number;
    /**
     * If true, the response will include the gas fee.
     */
    simulateTransaction?: boolean;
    urgency?: GasUrgency;
    /**
     * If true, the response will include approval simulation data.
     */
    includeApprovalSimulation?: boolean;
};

