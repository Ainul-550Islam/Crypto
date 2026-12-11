/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Eip7702Authorization } from './Eip7702Authorization';
/**
 * ERC-4337 v0.8 UserOperation.
 */
export type UserOperation = {
    /**
     * Smart account address that will execute the operation.
     */
    sender: string;
    /**
     * Anti-replay nonce from the EntryPoint.
     */
    nonce: string;
    /**
     * ABI-encoded call data for the batch execution.
     */
    callData: string;
    /**
     * Gas limit for the main execution call.
     */
    callGasLimit: string;
    /**
     * Gas limit for the verification step.
     */
    verificationGasLimit: string;
    /**
     * Gas to cover bundler overhead and L1 data costs.
     */
    preVerificationGas: string;
    /**
     * EIP-1559 max fee per gas.
     */
    maxFeePerGas: string;
    /**
     * EIP-1559 max priority fee per gas.
     */
    maxPriorityFeePerGas: string;
    /**
     * Account factory address (present for first-time account deployment).
     */
    factory?: string;
    /**
     * Calldata for the account factory.
     */
    factoryData?: string;
    /**
     * Paymaster contract address (present when gas is sponsored).
     */
    paymaster?: string;
    /**
     * Gas limit for paymaster verification.
     */
    paymasterVerificationGasLimit?: string;
    /**
     * Gas limit for paymaster post-operation.
     */
    paymasterPostOpGasLimit?: string;
    /**
     * Paymaster-specific data.
     */
    paymasterData?: string;
    /**
     * Dummy signature placeholder; the client signs the UserOperation after receiving this response.
     */
    signature: string;
    eip7702Auth?: Eip7702Authorization;
};

