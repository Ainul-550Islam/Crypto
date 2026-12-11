/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Only `ACTIVE` is served today. The walk finds positions that still exist, so a terminal row has to come from events rather than from the chain's current state.
 */
export enum MarginPositionStatus {
    ACTIVE = 'ACTIVE',
    COMPLETED = 'COMPLETED',
    LIQUIDATED = 'LIQUIDATED',
    PARTIALLY_LIQUIDATED = 'PARTIALLY_LIQUIDATED',
}
