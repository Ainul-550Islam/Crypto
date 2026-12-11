/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { ChainId } from './ChainId';
import type { EarnAction } from './EarnAction';
import type { EarnDestinationGasMode } from './EarnDestinationGasMode';
import type { EarnPreview } from './EarnPreview';
import type { EarnWithdrawMode } from './EarnWithdrawMode';
import type { tokenAmount } from './tokenAmount';
/**
 * Validated Earn intent returned by /quote and /plan. Internal vault execution metadata is kept off the public contract.
 */
export type EarnQuoteIntent = {
    action: EarnAction;
    vault: Address;
    chainId: ChainId;
    withdrawMode?: EarnWithdrawMode;
    destinationGasMode?: EarnDestinationGasMode;
    underlyingAsset: Address;
    /**
     * Requested underlying asset amount for EXACT_ASSETS withdraw intents.
     */
    requestedAssets?: tokenAmount;
    preview?: EarnPreview;
};

