/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { ChainId } from './ChainId';
import type { Eip7702Authorization } from './Eip7702Authorization';
import type { TransactionRequest5792 } from './TransactionRequest5792';
/**
 * Request body for encoding an ERC-4337 UserOperation.
 */
export type Encode4337Request = {
    /**
     * Batch of transactions to encode into the UserOperation.
     */
    calls: Array<TransactionRequest5792>;
    /**
     * Smart account address that will execute the operation.
     */
    sender: Address;
    chainId: ChainId;
    /**
     * JSON-RPC URL of a paymaster service for gas sponsorship.
     */
    paymasterUrl?: string;
    /**
     * Opaque context forwarded to the paymaster (e.g. `{ "policyId": "..." }`).
     */
    paymasterServiceContext?: Record<string, any>;
    eip7702Auth?: Eip7702Authorization;
};

