/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { RouteGraphPool } from './RouteGraphPool';
/**
 * Pool-level graph of the quoted route: one entry per pool hop, in swap direction. Omitted whenever it cannot be built completely (unresolvable token, shares that do not reconcile, a revisited token), so it is either whole or absent.
 */
export type RouteGraph = {
    /**
     * One entry per pool hop (edge). The same pool traversed in both directions appears twice.
     */
    pools: Array<RouteGraphPool>;
};

