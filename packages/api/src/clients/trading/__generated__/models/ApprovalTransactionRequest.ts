/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { gasFee } from './gasFee';
import type { LPAction } from './LPAction';
import type { TransactionRequest } from './TransactionRequest';
/**
 * An approval transaction with metadata about whether it is a cancellation and which LP action it supports.
 */
export type ApprovalTransactionRequest = {
    transaction: TransactionRequest;
    /**
     * Whether this transaction cancels a previous approval.
     */
    cancelApproval: boolean;
    action: LPAction;
    gasFee?: gasFee;
};

