/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { marginLeverage } from './marginLeverage';
import type { marginPositionId } from './marginPositionId';
/**
 * `increaseLeverage` and `decreaseLeverage`. Equity is held, so no amount.
 */
export type MarginLeverageAction = {
    positionId: marginPositionId;
    leverageTarget: marginLeverage;
};

