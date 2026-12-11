/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { BridgeQuote } from './BridgeQuote';
import type { ClassicQuote } from './ClassicQuote';
import type { deadline } from './deadline';
import type { Eip7702Authorization } from './Eip7702Authorization';
import type { NullablePermit } from './NullablePermit';
import type { SponsorshipInfo } from './SponsorshipInfo';
import type { WrapUnwrapQuote } from './WrapUnwrapQuote';
/**
 * Request body for building an ERC-4337 UserOperation that executes a swap.
 */
export type Swap4337Request = {
    quote: (ClassicQuote | WrapUnwrapQuote | BridgeQuote);
    /**
     * Smart account address that will execute the UserOperation.
     */
    sender: Address;
    permitData?: NullablePermit;
    deadline?: deadline;
    eip7702Auth?: Eip7702Authorization;
    sponsorshipInfo?: SponsorshipInfo;
};

