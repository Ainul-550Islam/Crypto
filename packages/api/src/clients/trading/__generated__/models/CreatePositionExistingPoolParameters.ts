/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
/**
 * Parameters for creating a position in an existing pool.
 */
export type CreatePositionExistingPoolParameters = {
    token0Address: Address;
    token1Address: Address;
    /**
     * The pool address (V3) or pool ID (V4) identifying the existing pool.
     */
    poolReference: string;
};

