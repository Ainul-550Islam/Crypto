/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AutoSlippage } from './AutoSlippage';
import type { BridgeProvider } from './BridgeProvider';
import type { ChainId } from './ChainId';
import type { EarnPreview } from './EarnPreview';
import type { EarnQuoteIntent } from './EarnQuoteIntent';
import type { gasFee } from './gasFee';
import type { gasFeeInCurrency } from './gasFeeInCurrency';
import type { gasFeeUSD } from './gasFeeUSD';
import type { gasLimit } from './gasLimit';
import type { gasPrice } from './gasPrice';
import type { GasStrategy } from './GasStrategy';
import type { HooksOptions } from './HooksOptions';
import type { maxFeePerGas } from './maxFeePerGas';
import type { maxPriorityFeePerGas } from './maxPriorityFeePerGas';
import type { Protocols } from './Protocols';
import type { quoteId } from './quoteId';
import type { QuoteInput } from './QuoteInput';
import type { QuoteOutput } from './QuoteOutput';
import type { senderWalletAddress } from './senderWalletAddress';
import type { slippageTolerance } from './slippageTolerance';
import type { TradeType } from './TradeType';
import type { TruncatedPlanStep } from './TruncatedPlanStep';
/**
 * A quote for a chained transaction flow that spans multiple steps, potentially across multiple chains.
 */
export type ChainedQuote = {
    /**
     * The expected value lost versus frictionless execution at current prices, as a percent between -100 and 100. Negative values indicate price improvement. For chained trades this compounds the per-step values multiplicatively as 1 - product of (1 - stepValue/100) over the value-moving steps. Absent if any of those steps is missing its value.
     */
    priceDifference?: number;
    /**
     * The quote request's bridge vendor allow-list. Echo it back with the quote to /plan so plan creation and later re-quotes keep it.
     */
    bridgeProviders?: Array<BridgeProvider>;
    swapper: senderWalletAddress;
    input: QuoteInput;
    output: QuoteOutput;
    tokenInChainId: ChainId;
    tokenOutChainId: ChainId;
    tradeType: TradeType;
    quoteId: quoteId;
    /**
     * Gas estimates for each step in the chained flow.
     */
    gasEstimates?: Array<Record<string, any>>;
    /**
     * Estimated time in milliseconds to complete the entire chained flow.
     */
    timeEstimateMs?: number;
    gasUseEstimate?: gasLimit;
    gasFeeUSD?: gasFeeUSD;
    gasFeeQuote?: gasFeeInCurrency;
    gasPrice?: gasPrice;
    maxFeePerGas?: maxFeePerGas;
    maxPriorityFeePerGas?: maxPriorityFeePerGas;
    gasFee?: gasFee;
    protocols?: Protocols;
    hooksOptions?: HooksOptions;
    /**
     * Gas strategies for the chained flow.
     */
    gasStrategies: Array<GasStrategy>;
    /**
     * Truncated plan steps for the chained transaction flow.
     */
    steps?: Array<TruncatedPlanStep>;
    slippageTolerance?: slippageTolerance;
    autoSlippage?: AutoSlippage;
    earnIntent?: EarnQuoteIntent;
    earnPreview?: EarnPreview;
};

