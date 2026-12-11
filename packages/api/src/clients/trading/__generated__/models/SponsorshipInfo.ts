/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CampaignDetails } from './CampaignDetails';
import type { SponsorMetadata } from './SponsorMetadata';
/**
 * Gas sponsorship information for the quoted swap. When `sponsored` is `true`, gas fees for executing this swap will be covered by the sponsor described in `sponsorMetadata`, under the campaign described in `campaign`. When `sponsored` is `false`, `rejectionReason` describes why sponsorship was not granted.
 */
export type SponsorshipInfo = {
    /**
     * Whether gas for this swap is sponsored.
     */
    sponsored?: boolean;
    /**
     * Reason gas sponsorship was not granted. Present only when `sponsored` is `false`.
     */
    rejectionReason?: string;
    campaign?: CampaignDetails;
    sponsorMetadata?: SponsorMetadata;
};

