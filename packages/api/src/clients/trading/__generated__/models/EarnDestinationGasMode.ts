/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Backend-selected funding mode for destination-chain gas on standard cross-chain Earn deposits. WALLET_BALANCE means the swapper has enough destination native gas; SELF_FUNDED means the route bridges native gas and reserves part of it for the remaining destination transactions.
 */
export enum EarnDestinationGasMode {
    WALLET_BALANCE = 'WALLET_BALANCE',
    SELF_FUNDED = 'SELF_FUNDED',
}
