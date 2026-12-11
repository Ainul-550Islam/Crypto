/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Signed EIP-7702 authorization tuple.
 */
export type Eip7702Authorization = {
    /**
     * Contract address to delegate to.
     */
    address: string;
    /**
     * Hex-encoded chain ID.
     */
    chainId: string;
    /**
     * Hex-encoded nonce.
     */
    nonce: string;
    /**
     * ECDSA r value.
     */
    'r': string;
    /**
     * ECDSA s value.
     */
    's': string;
    /**
     * ECDSA y parity.
     */
    yParity: string;
};

