/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ChainId } from './ChainId';
import type { liquidity } from './liquidity';
import type { lpTickCurrent } from './lpTickCurrent';
import type { poolFee } from './poolFee';
import type { ProtocolItemsAmm } from './ProtocolItemsAmm';
import type { sqrtRatioX96 } from './sqrtRatioX96';
import type { tickSpacing } from './tickSpacing';
import type { tokenAmount } from './tokenAmount';
export type PoolInformation = {
    /**
     * The unique identifier for the pool reference, which can be a pool address, pool id, or pair address depending on the protocol.
     */
    poolReferenceIdentifier?: string;
    poolProtocol?: ProtocolItemsAmm;
    tokenAddressA?: string;
    tokenAddressB?: string;
    tickSpacing?: tickSpacing;
    fee?: poolFee;
    /**
     * The address of the hook for the pool, if any.
     */
    hookAddress?: string;
    chainId?: ChainId;
    tokenAmountA?: tokenAmount;
    tokenAmountB?: tokenAmount;
    /**
     * The number of decimals for token A.
     */
    tokenDecimalsA?: number;
    /**
     * The number of decimals for token B.
     */
    tokenDecimalsB?: number;
    poolLiquidity?: liquidity;
    sqrtRatioX96?: sqrtRatioX96;
    currentTick?: lpTickCurrent;
    /**
     * Pool reserves of token0, denominated in the token's base units. Populated for v2 pools (pair reserves) and v4 pools. For v4 pools this is the fee-excluded core principal computed from on-chain pool state: uncollected LP fees, donations, and hook-held assets are excluded, and for pools whose hooks perform custom accounting the value is an approximation of swappable reserves. Computed best-effort and omitted if unavailable. Not returned for v3 pools.
     */
    token0Reserves?: string;
    /**
     * Pool reserves of token1, denominated in the token's base units. Populated for v2 pools (pair reserves) and v4 pools. For v4 pools this is the fee-excluded core principal computed from on-chain pool state: uncollected LP fees, donations, and hook-held assets are excluded, and for pools whose hooks perform custom accounting the value is an approximation of swappable reserves. Computed best-effort and omitted if unavailable. Not returned for v3 pools.
     */
    token1Reserves?: string;
};

