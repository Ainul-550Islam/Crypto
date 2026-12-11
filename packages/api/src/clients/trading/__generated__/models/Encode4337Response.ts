/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SponsorMetadata } from './SponsorMetadata';
import type { UserOperation } from './UserOperation';
/**
 * Response containing the encoded ERC-4337 UserOperation with gas and sponsorship details.
 */
export type Encode4337Response = {
    /**
     * Unique identifier for this request.
     */
    requestId: string;
    userOperation: UserOperation;
    sponsorMetadata?: SponsorMetadata;
    /**
     * Whether gas for this operation is sponsored by a paymaster.
     */
    gasSponsored: boolean;
    /**
     * Reason gas sponsorship was not granted. Present only when `gasSponsored` is `false`.
     */
    gasSponsorshipRejectionReason?: string;
};

