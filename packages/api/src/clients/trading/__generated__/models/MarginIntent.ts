/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * The action that was priced, carried as the proto enum's full member name (`MARGIN_INTENT_OPEN`, not `OPEN`). Mirrors the request's action key one to one, so a client can tell what it got without re-deriving it from its own request, and matches the vocabulary of the `MARGIN_INTENT_MISMATCH` error and the plan steps. Always present, including at its default `MARGIN_INTENT_OPEN`.
 */
export enum MarginIntent {
    MARGIN_INTENT_OPEN = 'MARGIN_INTENT_OPEN',
    MARGIN_INTENT_CLOSE = 'MARGIN_INTENT_CLOSE',
    MARGIN_INTENT_INCREASE_LEVERAGE = 'MARGIN_INTENT_INCREASE_LEVERAGE',
    MARGIN_INTENT_DECREASE_LEVERAGE = 'MARGIN_INTENT_DECREASE_LEVERAGE',
    MARGIN_INTENT_ADD_EQUITY = 'MARGIN_INTENT_ADD_EQUITY',
    MARGIN_INTENT_WITHDRAW_EQUITY = 'MARGIN_INTENT_WITHDRAW_EQUITY',
    MARGIN_INTENT_ADD_EQUITY_AND_INCREASE_LEVERAGE = 'MARGIN_INTENT_ADD_EQUITY_AND_INCREASE_LEVERAGE',
    MARGIN_INTENT_ADD_EQUITY_AND_DECREASE_LEVERAGE = 'MARGIN_INTENT_ADD_EQUITY_AND_DECREASE_LEVERAGE',
    MARGIN_INTENT_WITHDRAW_EQUITY_AND_INCREASE_LEVERAGE = 'MARGIN_INTENT_WITHDRAW_EQUITY_AND_INCREASE_LEVERAGE',
    MARGIN_INTENT_WITHDRAW_EQUITY_AND_DECREASE_LEVERAGE = 'MARGIN_INTENT_WITHDRAW_EQUITY_AND_DECREASE_LEVERAGE',
}
