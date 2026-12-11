/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
/**
 * A token address and amount used in position creation.
 */
export type CreateToken = {
    tokenAddress: Address;
    /**
     * The token amount in raw (base unit) format.
     */
    amount: string;
};

