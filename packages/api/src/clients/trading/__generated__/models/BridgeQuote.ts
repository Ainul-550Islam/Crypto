/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BridgeProvider } from './BridgeProvider';
import type { ChainId } from './ChainId';
import type { gasFee } from './gasFee';
import type { gasFeeUSD } from './gasFeeUSD';
import type { gasLimit } from './gasLimit';
import type { gasPrice } from './gasPrice';
import type { maxFeePerGas } from './maxFeePerGas';
import type { maxPriorityFeePerGas } from './maxPriorityFeePerGas';
import type { portionAmount } from './portionAmount';
import type { portionAmountReceiverAddress } from './portionAmountReceiverAddress';
import type { portionBips } from './portionBips';
import type { quoteId } from './quoteId';
import type { QuoteInput } from './QuoteInput';
import type { QuoteOutput } from './QuoteOutput';
import type { receiverWalletAddress } from './receiverWalletAddress';
import type { TradeType } from './TradeType';
import type { TransactionRequest } from './TransactionRequest';
export type BridgeQuote = {
    /**
     * The expected value lost versus frictionless execution at current prices, as a percent between -100 and 100. Negative values indicate price improvement. For bridges this is the relayer fee as a percent of the input, 1 - amountOut / amountIn, computed on raw amounts since the same asset with the same decimals is bridged on both chains.
     */
    priceDifference?: number;
    provider?: BridgeProvider;
    /**
     * The contract the swapper must approve to spend the input token for this quote. Absent for native input. Differs by provider (the Across SpokePool or a Relay contract), so approve against this address rather than assuming one.
     */
    approvalSpender?: string;
    /**
     * The deposit transaction the provider built, present on Relay quotes. Send the quote unchanged to /swap, which returns this transaction with gas fields attached.
     */
    transactionRequest?: TransactionRequest;
    quoteId?: quoteId;
    chainId?: ChainId;
    destinationChainId?: ChainId;
    swapper?: receiverWalletAddress;
    input?: QuoteInput;
    output?: QuoteOutput;
    tradeType?: TradeType;
    quoteTimestamp?: number;
    gasPrice?: gasPrice;
    maxFeePerGas?: maxFeePerGas;
    maxPriorityFeePerGas?: maxPriorityFeePerGas;
    gasFee?: gasFee;
    gasUseEstimate?: gasLimit;
    gasFeeUSD?: gasFeeUSD;
    portionBips?: portionBips;
    portionAmount?: portionAmount;
    portionRecipient?: portionAmountReceiverAddress;
    /**
     * The estimated time it will take to fill the order in milliseconds.
     */
    estimatedFillTimeMs?: number;
    /**
     * The address of the exclusive filler (the relayer).
     */
    exclusiveRelayer?: string;
    /**
     * The deadline (unix timestamp) by which the exclusive relayer must fill the order before other relayers can fill it.
     */
    exclusivityDeadline?: number;
    /**
     * The deadline by which, if the order is not filled, the order will be reverted.
     */
    fillDeadline?: number;
};

