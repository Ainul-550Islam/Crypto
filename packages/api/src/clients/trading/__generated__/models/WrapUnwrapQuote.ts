/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ChainId } from './ChainId';
import type { gasFee } from './gasFee';
import type { gasFeeInCurrency } from './gasFeeInCurrency';
import type { gasFeeUSD } from './gasFeeUSD';
import type { gasLimit } from './gasLimit';
import type { gasPrice } from './gasPrice';
import type { maxFeePerGas } from './maxFeePerGas';
import type { maxPriorityFeePerGas } from './maxPriorityFeePerGas';
import type { QuoteInput } from './QuoteInput';
import type { QuoteOutput } from './QuoteOutput';
import type { receiverWalletAddress } from './receiverWalletAddress';
import type { TradeType } from './TradeType';
export type WrapUnwrapQuote = {
    /**
     * The expected value lost versus frictionless execution at current prices, as a percent between -100 and 100. Negative values indicate price improvement. Always 0, since wraps and unwraps are 1:1.
     */
    priceDifference?: number;
    swapper?: receiverWalletAddress;
    input?: QuoteInput;
    output?: QuoteOutput;
    chainId?: ChainId;
    tradeType?: TradeType;
    gasFee?: gasFee;
    gasFeeUSD?: gasFeeUSD;
    gasFeeQuote?: gasFeeInCurrency;
    gasUseEstimate?: gasLimit;
    gasPrice?: gasPrice;
    maxFeePerGas?: maxFeePerGas;
    maxPriorityFeePerGas?: maxPriorityFeePerGas;
};

