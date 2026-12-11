/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TokenInRoute } from './TokenInRoute';
/**
 * One pool hop of the quoted route, oriented in swap direction (input -> output) regardless of tradeType. `tokenIn`/`tokenOut` carry `address` and `symbol`; `decimals` is present only for the native currency and its wrapped token, so do not do amount math on it. A graph node is a token plus its visit index (`tokenInVisit`/`tokenOutVisit`), so a token the route passes through more than once appears as several nodes.
 */
export type RouteGraphPool = {
    /**
     * WRAP is the native <-> wrapped-native conversion step.
     */
    protocol: RouteGraphPool.protocol;
    /**
     * V2/V3 pool address (checksummed); V4 pool id (bytes32). Omitted for WRAP.
     */
    address?: string;
    /**
     * V4 hook contract. Omitted when the pool has no hook (never the zero address).
     */
    hooks?: string;
    /**
     * Pool fee in the same units as V3PoolInRoute.fee (hundredths of a bip). Omitted for WRAP and for dynamic-fee pools.
     */
    fee?: string;
    /**
     * Set for V4 dynamic-fee pools.
     */
    isDynamicFee?: boolean;
    tokenIn: TokenInRoute;
    /**
     * Disambiguates repeated visits of the same token within the graph; absent means the first visit.
     */
    tokenInVisit?: number;
    tokenOut: TokenInRoute;
    /**
     * Disambiguates repeated visits of the same token within the graph; absent means the first visit.
     */
    tokenOutVisit?: number;
    /**
     * Share of the trade's total input VALUE routed through this pool (USD-equivalent), in bps. Downstream pools trade a different token, so an amount share is undefined there; edges leaving the input token's first visit and edges entering the output token's first visit each sum to 10000 (within rounding), and flow is conserved at every other node.
     */
    shareOfInputBps: number;
    /**
     * USD value entering the pool, as a decimal string. Omitted when no USD valuation is available.
     */
    usdIn?: string;
    /**
     * USD value leaving the pool, as a decimal string. Omitted when no USD valuation is available.
     */
    usdOut?: string;
};
export namespace RouteGraphPool {
    /**
     * WRAP is the native <-> wrapped-native conversion step.
     */
    export enum protocol {
        V2 = 'V2',
        V3 = 'V3',
        V4 = 'V4',
        WRAP = 'WRAP',
        OTHER = 'OTHER',
    }
}

