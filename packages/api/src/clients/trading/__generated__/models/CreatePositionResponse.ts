/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { gasFee } from './gasFee';
import type { LPToken } from './LPToken';
import type { RequestId } from './RequestId';
import type { TransactionRequest } from './TransactionRequest';
export type CreatePositionResponse = {
    requestId: RequestId;
    token0: LPToken;
    token1: LPToken;
    /**
     * The actual minimum price after tick adjustment.
     */
    adjustedMinPrice: string;
    /**
     * The actual maximum price after tick adjustment.
     */
    adjustedMaxPrice: string;
    /**
     * The adjusted lower tick.
     */
    tickLower: number;
    /**
     * The adjusted upper tick.
     */
    tickUpper: number;
    create: TransactionRequest;
    gasFee?: gasFee;
};

