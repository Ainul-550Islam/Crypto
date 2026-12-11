/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { ChainId } from './ChainId';
import type { GasUrgency } from './GasUrgency';
import type { LPAction } from './LPAction';
import type { LPToken } from './LPToken';
import type { ProtocolItemsAmm } from './ProtocolItemsAmm';
export type LPApprovalRequest = {
    walletAddress: Address;
    protocol: ProtocolItemsAmm;
    chainId: ChainId;
    /**
     * The tokens requiring approval, each with address and amount.
     */
    lpTokens: Array<LPToken>;
    action: LPAction;
    /**
     * If true, the response will include gas fee estimates for each approval transaction.
     */
    includeGasInfo?: boolean;
    /**
     * If true, approval transactions will be simulated to verify they succeed.
     */
    simulateTransaction?: boolean;
    /**
     * If true, permits are returned as on-chain transactions rather than off-chain signatures.
     */
    generatePermitAsTransaction?: boolean;
    urgency?: GasUrgency;
    /**
     * The V3 NFT position token ID. Required when approving a V3 position for migration.
     */
    v3NftTokenId?: number;
};

