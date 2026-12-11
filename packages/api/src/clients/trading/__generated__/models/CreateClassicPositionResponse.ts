/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { gasFee } from './gasFee';
import type { LPToken } from './LPToken';
import type { RequestId } from './RequestId';
import type { TransactionRequest } from './TransactionRequest';
export type CreateClassicPositionResponse = {
    requestId: RequestId;
    independentToken: LPToken;
    dependentToken: LPToken;
    create: TransactionRequest;
    gasFee?: gasFee;
};

