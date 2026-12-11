/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AutoSlippage } from './AutoSlippage';
import type { BridgeProvider } from './BridgeProvider';
import type { ChainId } from './ChainId';
import type { EarnIntent } from './EarnIntent';
import type { EnforceExactIn } from './EnforceExactIn';
import type { generatePermitAsTransaction } from './generatePermitAsTransaction';
import type { HooksOptions } from './HooksOptions';
import type { inputToken } from './inputToken';
import type { IntegratorFee } from './IntegratorFee';
import type { outputToken } from './outputToken';
import type { PermitAmount } from './PermitAmount';
import type { Protocols } from './Protocols';
import type { receiverWalletAddress } from './receiverWalletAddress';
import type { RoutingPreference } from './RoutingPreference';
import type { senderWalletAddress } from './senderWalletAddress';
import type { slippageTolerance } from './slippageTolerance';
import type { SpreadOptimization } from './SpreadOptimization';
import type { SwapSource } from './SwapSource';
import type { tokenAmount } from './tokenAmount';
import type { TradeType } from './TradeType';
import type { Urgency } from './Urgency';
import type { WalletExecutionContext } from './WalletExecutionContext';
export type QuoteRequest = {
    type: TradeType;
    amount: tokenAmount;
    tokenInChainId: ChainId;
    tokenOutChainId: ChainId;
    tokenIn: inputToken;
    tokenOut: outputToken;
    generatePermitAsTransaction?: generatePermitAsTransaction;
    swapper: senderWalletAddress;
    slippageTolerance?: slippageTolerance;
    autoSlippage?: AutoSlippage;
    routingPreference?: RoutingPreference;
    protocols?: Protocols;
    hooksOptions?: HooksOptions;
    spreadOptimization?: SpreadOptimization;
    urgency?: Urgency;
    permitAmount?: PermitAmount;
    recipient?: receiverWalletAddress;
    /**
     * Your fee on the swap, as up to 4 entries of recipient plus `bips`, taken from the gross output. Each entry can be up to 500 bips and together they can't exceed 500 bips; recipients must be distinct. More than one entry needs Universal Router 2.1.1 or higher and an exact-input swap. An empty array means no fee. How split fees are paid out: /docs/trading/swapping-api/faqs#fees
     */
    integratorFees?: Array<IntegratorFee>;
    walletExecutionContext?: WalletExecutionContext;
    earnIntent?: EarnIntent;
    swapSource?: SwapSource;
    enforceExactIn?: EnforceExactIn;
    /**
     * The bridge vendors allowed to serve this request's bridge routes, whether a direct bridge or a leg of a chained quote. Omit to allow every vendor; an empty array is rejected. A FASTEST chained quote is estimated on Across, so it needs ACROSS in the list.
     */
    bridgeProviders?: Array<BridgeProvider>;
};

