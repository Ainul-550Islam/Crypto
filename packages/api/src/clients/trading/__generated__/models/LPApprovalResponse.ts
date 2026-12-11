/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApprovalTransactionRequest } from './ApprovalTransactionRequest';
import type { NullablePermit } from './NullablePermit';
import type { RequestId } from './RequestId';
export type LPApprovalResponse = {
    requestId: RequestId;
    /**
     * The approval transactions needed. Empty if all approvals are already in place.
     */
    transactions?: Array<ApprovalTransactionRequest>;
    /**
     * Batch permit data for V4 positions, if applicable.
     */
    v4BatchPermitData?: NullablePermit;
    /**
     * NFT permit data for V3 positions, if applicable.
     */
    v3NftPermitData?: NullablePermit;
};

