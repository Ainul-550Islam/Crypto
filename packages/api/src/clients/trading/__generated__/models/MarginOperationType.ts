/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * One on-chain call inside the router's `execute([...actions])` stream. Which fields of the operation are set follows from this type. `INCREASE_POSITION` buys collateral with borrowed debt; `DECREASE_POSITION` sells collateral to repay debt; `ADD_COLLATERAL` and `WITHDRAW` move collateral across the wallet boundary without swapping; `SWEEP` carries no fields and returns whatever a `close`'s deliberate debt over-buy did not need, so the dust is not stranded in a position the caller believes is gone.
 */
export enum MarginOperationType {
    INCREASE_POSITION = 'INCREASE_POSITION',
    DECREASE_POSITION = 'DECREASE_POSITION',
    ADD_COLLATERAL = 'ADD_COLLATERAL',
    WITHDRAW = 'WITHDRAW',
    SWEEP = 'SWEEP',
}
