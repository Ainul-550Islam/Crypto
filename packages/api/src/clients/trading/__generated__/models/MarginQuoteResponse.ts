/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { gasFee } from './gasFee';
import type { gasLimit } from './gasLimit';
import type { gasPrice } from './gasPrice';
import type { MarginDisplay } from './MarginDisplay';
import type { MarginExecution } from './MarginExecution';
import type { maxFeePerGas } from './maxFeePerGas';
import type { maxPriorityFeePerGas } from './maxPriorityFeePerGas';
import type { RequestId } from './RequestId';
/**
 * A priced margin action. `execution` is what `POST /plan` consumes; `display` is what the confirmation modal renders and is ignored by `/plan`.
 *
 * Every enum field is serialized, including at its protobuf default value, so an absent enum never has to be read as a default, and every `repeated` field is serialized, as `[]` when empty. `optional` fields are absent when unset.
 */
export type MarginQuoteResponse = {
    requestId: RequestId;
    execution: MarginExecution;
    display: MarginDisplay;
    /**
     * Indicative gas estimate for the resulting plan, and INDICATIVE is the operative word: the transaction does not exist at quote time, so there is no calldata to estimate against. Exactly one of `eip1559` and `legacy` is set. `gasLimit` is a per-intent measured fallback rather than a per-request estimate; `maxFeePerGas` and `maxPriorityFeePerGas` are live network readings. No `strategy` is served: the fee comes from an urgency path that returns none, so any strategy shown would describe an algorithm that did not run. Absent entirely when the gas oracle is unavailable, which does not fail the quote.
     */
    gasEstimate?: {
        eip1559?: {
            type?: MarginQuoteResponse.type;
            gasLimit?: gasLimit;
            gasFee?: gasFee;
            maxPriorityFeePerGas?: maxPriorityFeePerGas;
            maxFeePerGas?: maxFeePerGas;
        };
        legacy?: {
            type?: MarginQuoteResponse.type;
            gasLimit?: gasLimit;
            gasFee?: gasFee;
            gasPrice?: gasPrice;
        };
    };
};
export namespace MarginQuoteResponse {
    export enum type {
        EIP1559 = 'EIP1559',
    }
}

