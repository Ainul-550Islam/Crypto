/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Caller-supplied caps applied on top of the gas service's computed quote. All fields are absolute wei (decimal string). `maxPriorityFeePerGas` and `maxFeePerGas` are treated as caps - they lower the quote, never raise it. `gasLimit`, if set, replaces the limit calculation entirely.
 */
export type UrgencyOverrides = {
    /**
     * Maximum priority fee in wei (decimal string).
     */
    maxPriorityFeePerGas?: string;
    /**
     * Maximum total fee per gas in wei (decimal string).
     */
    maxFeePerGas?: string;
    /**
     * Gas limit cap (in gas units, decimal string).
     */
    gasLimit?: string;
};

