/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Leverage as a decimal string (`"3"`, `"2.55"`), never a number. Leverage is money-adjacent, so it is carried as a string to keep it out of float rounding. Must be greater than 1: leverage buys collateral with borrowed funds, so 1x buys nothing and opens no position. Rejected at the boundary rather than deep in sizing.
 */
export type marginLeverage = string;
