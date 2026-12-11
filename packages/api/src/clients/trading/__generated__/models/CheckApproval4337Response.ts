/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaymasterServiceContext } from './PaymasterServiceContext';
import type { RequestId } from './RequestId';
import type { UserOperation } from './UserOperation';
/**
 * Response containing the approval ERC-4337 UserOperation. `userOperation` is omitted when no approval is required.
 */
export type CheckApproval4337Response = {
    requestId: RequestId;
    userOperation?: UserOperation;
    /**
     * Whether gas for this approval will be sponsored.
     */
    gasSponsored: boolean;
    /**
     * Reason gas sponsorship was not granted. Present only when `gasSponsored` is `false`.
     */
    gasSponsorshipRejectionReason?: string;
    paymasterServiceContext?: PaymasterServiceContext;
};

