/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
/**
 * Parameters for creating a new pool along with a position.
 */
export type CreatePoolParameters = {
    token0Address: Address;
    token1Address: Address;
    /**
     * The pool fee in basis points.
     */
    fee: number;
    /**
     * The tick spacing for the pool.
     */
    tickSpacing: number;
    /**
     * Optional hooks contract address (V4 only).
     */
    hooks?: Address;
    /**
     * The initial price of the pool (token1 per token0).
     */
    initialPrice: string;
};

