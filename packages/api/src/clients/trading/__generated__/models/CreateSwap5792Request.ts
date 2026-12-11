/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BridgeQuote } from './BridgeQuote';
import type { ClassicQuote } from './ClassicQuote';
import type { deadline } from './deadline';
import type { DutchQuote } from './DutchQuote';
import type { DutchQuoteV2 } from './DutchQuoteV2';
import type { DutchQuoteV3 } from './DutchQuoteV3';
import type { NullablePermit } from './NullablePermit';
import type { PriorityQuote } from './PriorityQuote';
import type { SponsorshipInfo } from './SponsorshipInfo';
import type { Urgency } from './Urgency';
import type { WrapUnwrapQuote } from './WrapUnwrapQuote';
export type CreateSwap5792Request = {
    quote: (ClassicQuote | WrapUnwrapQuote | BridgeQuote | DutchQuote | DutchQuoteV2 | DutchQuoteV3 | PriorityQuote);
    permitData?: NullablePermit;
    deadline?: deadline;
    urgency?: Urgency;
    sponsorshipInfo?: SponsorshipInfo;
    /**
     * Return only the ERC-20 approval call(s) for the quote's input token — no swap transaction. Required (and only supported) for UniswapX quotes, whose swap is an off-chain signed order.
     */
    approvalOnly?: boolean;
};

