/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * An unsuffixed 18-decimal fixed-point value as an integer string: divide by 10^18 to read it. Prices, the liquidation buffer, health factors, borrow rates, LTVs and equity shares all use this scale regardless of the tokens' own decimals. Every field on this scale is non-negative, `buffer` included: it is a distance to liquidation, not a signed move.
 */
export type marginFixedPoint18 = string;
