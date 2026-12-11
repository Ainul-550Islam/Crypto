/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaymasterServiceContext } from './PaymasterServiceContext';
/**
 * EIP-7677 paymasterService capability. Present only when this swap is sponsored. The wallet forwards `context` as-is to the URL; the trading service does not expect the wallet to inspect or modify it.
 */
export type PaymasterServiceCapability = {
    /**
     * uniRPC paymaster endpoint, e.g. https://unirpc.uniswap.org/paymaster/v1/<chainId>
     */
    url: string;
    context: PaymasterServiceContext;
};

