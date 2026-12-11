/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { gasFee } from './gasFee';
import type { NullablePermit } from './NullablePermit';
import type { Quote } from './Quote';
import type { RequestId } from './RequestId';
import type { Routing } from './Routing';
import type { SponsorshipInfo } from './SponsorshipInfo';
import type { TransactionRequest } from './TransactionRequest';
export type QuoteResponse = {
    requestId: RequestId;
    quote: Quote;
    routing: Routing;
    /**
     * Whether an ERC-20 token approval is applicable to this swap's input. `true` when the routing pulls the input token via an allowance, so an approval may be required — verify (or orchestrate) it via `/check_approval`. `false` when no approval is ever needed for this route (e.g. native-currency input, wrap/unwrap, or a native-gas-token input paid as native value). Reflects the routing mechanism, not the swapper's current on-chain allowance. If absent, assume an approval is applicable.
     */
    isTokenApprovalApplicable?: boolean;
    permitTransaction?: TransactionRequest;
    permitData: NullablePermit;
    permitGasFee?: gasFee;
    sponsorshipInfo?: SponsorshipInfo;
    /**
     * Ready-to-send swap transaction, returned for CLASSIC quotes when no permit signature needs to be embedded in the calldata. That's the case when the request used `x-permit2-disabled: true`, the swapper already holds a valid permit (`permitData` is `null`), or the permit was requested as a transaction (`generatePermitAsTransaction: true`). The returned calldata is built with default settings (`safetyMode: SAFE`, deadline 30 minutes ahead); use `/swap` to customize them. Not returned when `txFailureReasons` is populated; call `/swap` to build the calldata anyway. With `swapSource: "UNIVERSAL_ROUTER"` a failed simulation returns a 422 instead of a quote without calldata, except for `TRANSFER_FROM_FAILED` and `SLIPPAGE_TOO_LOW`, which still return calldata. `/swap` is unchanged for these quotes.
     */
    swapTransaction?: TransactionRequest;
    /**
     * The estimated gas fee for `swapTransaction`, equal to the `gasFee` that `/swap` would return without gas refresh. Only present when `swapTransaction` is present.
     */
    swapGasFee?: gasFee;
};

