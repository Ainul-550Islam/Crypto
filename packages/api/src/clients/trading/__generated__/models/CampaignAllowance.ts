/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * A per-wallet cap and remaining utilization, e.g. "5 of 5 free swaps remaining".
 */
export type CampaignAllowance = {
    /**
     * Unit the allowance is denominated in.
     */
    unit?: CampaignAllowance.unit;
    /**
     * Total per-wallet allowance.
     */
    total?: string;
    /**
     * Allowance still available to this wallet.
     */
    remaining?: string;
};
export namespace CampaignAllowance {
    /**
     * Unit the allowance is denominated in.
     */
    export enum unit {
        FREE_SWAPS = 'FREE_SWAPS',
        USD_CENT = 'USD_CENT',
    }
}

