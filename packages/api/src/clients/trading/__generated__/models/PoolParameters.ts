/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type PoolParameters = {
    /**
     * The address of the first token in the pair.
     */
    tokenAddressA: string;
    /**
     * The address of the second token in the pair.
     */
    tokenAddressB: string;
    /**
     * The fee tier of the pool. Must be provided for v3 and v4 pools.
     */
    fee?: number;
    /**
     * The width of ticks in this pool (e.g. the price range between two ticks) specified in basis points. Must be provided for v4 pools.
     */
    tickSpacing?: number;
    /**
     * The address of the hook for the pool, if any.
     */
    hookAddress?: string;
};

