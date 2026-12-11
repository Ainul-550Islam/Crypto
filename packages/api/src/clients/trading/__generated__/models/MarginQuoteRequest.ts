/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MarginQuoteAddEquityAndDecreaseLeverageRequest } from './MarginQuoteAddEquityAndDecreaseLeverageRequest';
import type { MarginQuoteAddEquityAndIncreaseLeverageRequest } from './MarginQuoteAddEquityAndIncreaseLeverageRequest';
import type { MarginQuoteAddEquityRequest } from './MarginQuoteAddEquityRequest';
import type { MarginQuoteCloseRequest } from './MarginQuoteCloseRequest';
import type { MarginQuoteDecreaseLeverageRequest } from './MarginQuoteDecreaseLeverageRequest';
import type { MarginQuoteIncreaseLeverageRequest } from './MarginQuoteIncreaseLeverageRequest';
import type { MarginQuoteOpenRequest } from './MarginQuoteOpenRequest';
import type { MarginQuoteWithdrawEquityAndDecreaseLeverageRequest } from './MarginQuoteWithdrawEquityAndDecreaseLeverageRequest';
import type { MarginQuoteWithdrawEquityAndIncreaseLeverageRequest } from './MarginQuoteWithdrawEquityAndIncreaseLeverageRequest';
import type { MarginQuoteWithdrawEquityRequest } from './MarginQuoteWithdrawEquityRequest';
/**
 * Prices one margin action. The request is the shared block plus EXACTLY ONE of the ten action keys: `open`, `close`, `increaseLeverage`, `decreaseLeverage`, `addEquity`, `withdrawEquity`, `addEquityAndIncreaseLeverage`, `addEquityAndDecreaseLeverage`, `withdrawEquityAndIncreaseLeverage`, `withdrawEquityAndDecreaseLeverage`. Sending none of them, or more than one, is rejected: both are structural, not field-presence rules applied after the fact.
 *
 * Every field inside an action key is required, so what a caller must send follows entirely from which action it is doing. There are no optional fields inside a key and no field whose absence carries meaning.
 *
 * Two shared blocks are required-or-forbidden per key, never optional. The wallet block (`walletToken`, `walletChainId`, `swapConfig`) is forbidden on `increaseLeverage` and `decreaseLeverage`, which hold equity, and required on the other eight. The top-level `slippageTolerance`, the leverage leg's, is forbidden on `addEquity` and `withdrawEquity`, which hold size, and required on the other eight. Each variant below states its own rule.
 *
 * Amounts are decimal strings in the token's native decimals. Leverage is a decimal string. Prices, the liquidation health factors and borrow rates are unsuffixed 18-decimal fixed point.
 *
 * Unknown fields are rejected with a 400 rather than ignored, so a retired or misspelled field fails loudly instead of silently doing nothing. This cannot be stated in the schema itself: the variants compose their shared blocks with `allOf`, and `additionalProperties: false` under `allOf` would reject the very fields the sibling blocks contribute.
 */
export type MarginQuoteRequest = (MarginQuoteOpenRequest | MarginQuoteCloseRequest | MarginQuoteIncreaseLeverageRequest | MarginQuoteDecreaseLeverageRequest | MarginQuoteAddEquityRequest | MarginQuoteWithdrawEquityRequest | MarginQuoteAddEquityAndIncreaseLeverageRequest | MarginQuoteAddEquityAndDecreaseLeverageRequest | MarginQuoteWithdrawEquityAndIncreaseLeverageRequest | MarginQuoteWithdrawEquityAndDecreaseLeverageRequest);

