/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ChainContractAddress } from './ChainContractAddress';
import type { ChainId } from './ChainId';
export type SupportedChain = {
    chainId: ChainId;
    chainName: string;
    contractAddresses: Array<ChainContractAddress>;
    protocols: Array<'V2' | 'V3' | 'V4' | 'UniswapX'>;
    actions: Array<'SWAP' | 'LP'>;
};

