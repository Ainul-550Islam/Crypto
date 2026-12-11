/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { tokenAmount } from './tokenAmount';
/**
 * A token with its address and amount, used in LP operations.
 */
export type LPToken = {
    tokenAddress: Address;
    amount: tokenAmount;
};

