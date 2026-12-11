/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { marginPositionId } from './marginPositionId';
import type { tokenAmount } from './tokenAmount';
/**
 * `addEquity` and `withdrawEquity`. Size is held and leverage follows, so no leverage target.
 *
 * `amount` is denominated in `walletToken` on `addEquity` and in the COLLATERAL token on `withdrawEquity`. That asymmetry is deliberate: how much collateral can leave before health hits the floor is answerable from the position alone, so denominating a withdrawal in `walletToken` would make whether it is allowed move with the funding route. It also matches the on-chain primitive, which takes a collateral amount.
 */
export type MarginEquityAction = {
    positionId: marginPositionId;
    amount: tokenAmount;
};

