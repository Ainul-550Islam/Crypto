/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { marginLeverage } from './marginLeverage';
import type { marginPositionId } from './marginPositionId';
import type { tokenAmount } from './tokenAmount';
/**
 * The four composites. Both axes move, so both magnitudes are carried.
 */
export type MarginEquityLeverageAction = {
    positionId: marginPositionId;
    leverageTarget: marginLeverage;
    /**
     * The equity magnitude, in `walletToken`'s native decimals.
     */
    amount: tokenAmount;
};

