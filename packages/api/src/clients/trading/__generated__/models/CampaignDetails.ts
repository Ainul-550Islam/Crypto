/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CampaignAllowance } from './CampaignAllowance';
/**
 * Display information about the sponsorship campaign covering gas fees for the swap.
 */
export type CampaignDetails = {
    /**
     * Machine-readable campaign identifier.
     */
    name?: string;
    /**
     * Subheader text for the campaign.
     */
    description?: string;
    /**
     * Human-readable headline for the campaign.
     */
    headline?: string;
    /**
     * URL of the campaign's thumbnail image.
     */
    thumbnailUrl?: string;
    /**
     * Per-wallet caps and utilization, one entry per dimension (free-swap count and/or cost).
     */
    allowances?: Array<CampaignAllowance>;
    /**
     * Chain IDs the campaign covers, for the eligible-chains modal.
     */
    eligibleChains?: Array<number>;
};

