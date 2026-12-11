/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ProtocolItemsAmm } from './ProtocolItemsAmm';
/**
 * The AMM allowlist for the swap legs, distinct from `venues`, which is the lending allowlist. Only Uniswap AMM protocols are eligible: a margin leg is flash-accounted inside the router, so UniswapX order types cannot serve it.
 */
export type MarginProtocols = Array<ProtocolItemsAmm>;
