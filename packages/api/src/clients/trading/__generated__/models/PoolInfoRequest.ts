/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ChainId } from './ChainId';
import type { PoolParameters } from './PoolParameters';
import type { PoolReferenceByProtocol } from './PoolReferenceByProtocol';
import type { ProtocolItemsAmm } from './ProtocolItemsAmm';
export type PoolInfoRequest = {
    protocol: ProtocolItemsAmm;
    poolParameters?: PoolParameters;
    /**
     * Array of pool reference identifiers to query. Each reference should include the protocol, chainId, and either the pool address (v3), pool id (v4), or pair address (v2). At most 20 references may be provided per request; requests exceeding this limit are rejected with an HTTP 400 error.
     */
    poolReferences?: Array<PoolReferenceByProtocol>;
    chainId?: ChainId;
    pageSize?: number;
    currentPage?: number;
};

