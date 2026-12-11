/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { RequestId } from './RequestId';
import type { Routing } from './Routing';
import type { SponsorMetadata } from './SponsorMetadata';
import type { SwapStatus } from './SwapStatus';
import type { TransactionHash } from './TransactionHash';
export type GetSwapsResponse = {
    requestId: RequestId;
    swaps?: Array<{
        swapType?: Routing;
        status?: SwapStatus;
        /**
         * On-chain transaction hash. Present for transaction queries and for userOperation queries once the userOp has been included on-chain.
         */
        txHash?: TransactionHash;
        swapId?: string;
        /**
         * ERC-4337 userOperation hash. Present only when the row corresponds to a userOperation query.
         */
        userOpHash?: TransactionHash;
        /**
         * Identifies whether the row was resolved from a transaction hash or a userOperation hash. Omitted on transaction rows; absence is equivalent to `TX`.
         */
        hashType?: 'TX' | 'USER_OP';
        /**
         * Paymaster address from the userOperation receipt. Present only for userOperation queries when the receipt is available and a paymaster was used.
         */
        paymaster?: Address;
        /**
         * Present only when `swapper` is supplied and the transaction's gas fees were sponsored by Uniswap. Use this to display "Sponsored by Uniswap" in activity history.
         */
        sponsorship?: SponsorMetadata;
    }>;
};

