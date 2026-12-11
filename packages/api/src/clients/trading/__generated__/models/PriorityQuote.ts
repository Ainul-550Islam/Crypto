/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AggregatedOutput } from './AggregatedOutput';
import type { ClassicGasUseEstimateUSD } from './ClassicGasUseEstimateUSD';
import type { encodedOrder } from './encodedOrder';
import type { orderId } from './orderId';
import type { portionAmount } from './portionAmount';
import type { portionAmountReceiverAddress } from './portionAmountReceiverAddress';
import type { portionBips } from './portionBips';
import type { PriorityOrderInfo } from './PriorityOrderInfo';
import type { quoteId } from './quoteId';
import type { QuoteInput } from './QuoteInput';
import type { QuoteOutput } from './QuoteOutput';
import type { slippageTolerance } from './slippageTolerance';
import type { tokenAmount } from './tokenAmount';
export type PriorityQuote = {
    /**
     * The expected value lost versus frictionless execution at current prices, as a percent between -100 and 100. Negative values indicate price improvement. For UniswapX orders this prefers USD parity, computed as 1 - (outputUSD + classicGasUseEstimateUSD) / inputUSD over the auction start amounts (the gas estimate is added back because the filler's gas is baked into the output), and falls back to comparing the execution price against the mid price implied by the classic quote (its execution price divided by 1 - priceImpact). Absent when neither source is available.
     */
    priceDifference?: number;
    encodedOrder: encodedOrder;
    orderId: orderId;
    orderInfo: PriorityOrderInfo;
    input?: QuoteInput;
    output?: QuoteOutput;
    portionBips?: portionBips;
    portionAmount?: portionAmount;
    portionRecipient?: portionAmountReceiverAddress;
    quoteId?: quoteId;
    slippageTolerance?: slippageTolerance;
    deadlineBufferSecs?: number;
    classicGasUseEstimateUSD?: ClassicGasUseEstimateUSD;
    expectedAmountIn?: tokenAmount;
    expectedAmountOut?: tokenAmount;
    aggregatedOutputs?: Array<AggregatedOutput>;
};

