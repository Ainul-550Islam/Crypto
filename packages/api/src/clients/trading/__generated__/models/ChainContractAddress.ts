/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ChainContractAddress = {
    name: string;
    /**
     * Only present where it distinguishes deployments: contract release lines (e.g. UniversalRouter 2.0/2.1.1/2.2.0, CaliburEntry tags) and same-named contracts (Quoter V3 vs V4).
     */
    version?: string;
    address: string;
};

