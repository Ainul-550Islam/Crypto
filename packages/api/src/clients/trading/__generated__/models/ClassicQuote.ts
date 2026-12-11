/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AggregatedOutput } from './AggregatedOutput';
import type { ChainId } from './ChainId';
import type { gasFee } from './gasFee';
import type { gasFeeInCurrency } from './gasFeeInCurrency';
import type { gasFeeUSD } from './gasFeeUSD';
import type { gasPrice } from './gasPrice';
import type { maxFeePerGas } from './maxFeePerGas';
import type { maxPriorityFeePerGas } from './maxPriorityFeePerGas';
import type { portionAmount } from './portionAmount';
import type { portionAmountReceiverAddress } from './portionAmountReceiverAddress';
import type { portionBips } from './portionBips';
import type { quoteId } from './quoteId';
import type { QuoteInput } from './QuoteInput';
import type { QuoteOutput } from './QuoteOutput';
import type { RouteGraph } from './RouteGraph';
import type { senderWalletAddress } from './senderWalletAddress';
import type { slippageTolerance } from './slippageTolerance';
import type { SwapStep } from './SwapStep';
import type { TradeType } from './TradeType';
import type { TransactionFailureReason } from './TransactionFailureReason';
import type { V2PoolInRoute } from './V2PoolInRoute';
import type { V3PoolInRoute } from './V3PoolInRoute';
import type { V4PoolInRoute } from './V4PoolInRoute';
export type ClassicQuote = {
    /**
     * The expected value lost versus frictionless execution at current prices, as a percent between -100 and 100. Negative values indicate price improvement. For classic swaps this equals priceImpact, the pool-based impact reported by routing.
     */
    priceDifference?: number;
    input?: QuoteInput;
    output?: QuoteOutput;
    swapper?: senderWalletAddress;
    chainId?: ChainId;
    slippage?: slippageTolerance;
    tradeType?: TradeType;
    gasFee?: gasFee;
    gasFeeUSD?: gasFeeUSD;
    gasFeeQuote?: gasFeeInCurrency;
    /**
     * The pools used by the route, as a list of paths. Empty when Guidestar routes the quote; read `swapSteps` instead.
     */
    route?: Array<Array<(V2PoolInRoute | V3PoolInRoute | V4PoolInRoute)>>;
    portionBips?: portionBips;
    portionAmount?: portionAmount;
    portionRecipient?: portionAmountReceiverAddress;
    /**
     * The route in string format. When Guidestar routes the quote, this is a free-form summary intended for debugging rather than the standard path format, so do not parse it.
     */
    routeString?: string;
    quoteId?: quoteId;
    /**
     * The estimated gas use. It does NOT include the additional gas for token approvals.
     */
    gasUseEstimate?: string;
    /**
     * The current block number.
     */
    blockNumber?: string;
    gasPrice?: gasPrice;
    maxFeePerGas?: maxFeePerGas;
    maxPriorityFeePerGas?: maxPriorityFeePerGas;
    /**
     * The reason(s) why the transaction failed during simulation.
     */
    txFailureReasons?: Array<TransactionFailureReason>;
    /**
     * The impact the trade has on the market price of the pool, between 0-100 percent
     */
    priceImpact?: number;
    aggregatedOutputs?: Array<AggregatedOutput>;
    /**
     * The Universal Router swap sequence for this quote, in execution order. Present only when Guidestar routes the quote, which requires the `x-universal-router-swapsteps` header. Amounts are in the token's smallest unit.
     */
    swapSteps?: Array<SwapStep>;
    routeGraph?: RouteGraph;
};

