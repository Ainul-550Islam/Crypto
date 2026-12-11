/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { BridgeQuote } from './BridgeQuote';
import type { ChainId } from './ChainId';
import type { Eip7702Authorization } from './Eip7702Authorization';
import type { inputToken } from './inputToken';
import type { outputToken } from './outputToken';
import type { SponsorshipInfo } from './SponsorshipInfo';
import type { tokenAmount } from './tokenAmount';
import type { Urgency } from './Urgency';
import type { WalletExecutionContext } from './WalletExecutionContext';
/**
 * Request body for building an ERC-4337 UserOperation that performs a token approval, optionally gas-sponsored.
 */
export type CheckApproval4337Request = {
    /**
     * Smart account address that will execute the UserOperation.
     */
    sender: Address;
    token: inputToken;
    amount: tokenAmount;
    chainId: ChainId;
    urgency?: Urgency;
    tokenOut?: outputToken;
    tokenOutChainId?: ChainId;
    /**
     * The `BRIDGE` quote from `/quote`, passed as `/swap` takes it. The approval then goes to the contract that quote's deposit pulls from (the Across SpokePool, or Relay's depository or approval proxy) instead of the inferred spender. A provider quote must be one this API issued, unaltered and unexpired, and the quote's ERC-20 input must be `token` on `chainId`.
     */
    quote?: BridgeQuote;
    walletExecutionContext?: WalletExecutionContext;
    eip7702Auth?: Eip7702Authorization;
    sponsorshipInfo?: SponsorshipInfo;
};

