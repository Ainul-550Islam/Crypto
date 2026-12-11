/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Which side of the pair the position is exposed to. `LONG` borrows the counter token and buys the exposure token, so collateral is the exposure token and debt is the counter token. `SHORT` borrows the exposure token and sells it for the counter token, so collateral is the counter token and debt is the exposure token. The market is always addressed in trader terms: a client never sends a collateral/debt pair and never reorders `exposureToken`/`counterToken` to mean short.
 */
export enum MarginDirection {
    LONG = 'LONG',
    SHORT = 'SHORT',
}
