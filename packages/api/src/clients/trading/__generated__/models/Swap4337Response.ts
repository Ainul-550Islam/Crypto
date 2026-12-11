/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaymasterServiceContext } from './PaymasterServiceContext';
import type { RequestId } from './RequestId';
import type { UserOperation } from './UserOperation';
/**
 * Response containing the partially-populated ERC-4337 UserOperation. Paymaster fields and `signature` must be filled in by the wallet before submission.
 */
export type Swap4337Response = {
    requestId: RequestId;
    userOperation: UserOperation;
    /**
     * Whether gas for this operation will be sponsored by a paymaster.
     */
    gasSponsored: boolean;
    /**
     * Reason gas sponsorship was not granted. Present only when `gasSponsored` is `false`.
     */
    gasSponsorshipRejectionReason?: string;
    paymasterServiceContext?: PaymasterServiceContext;
};

