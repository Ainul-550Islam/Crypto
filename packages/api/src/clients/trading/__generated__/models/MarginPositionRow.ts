/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MarginDirection } from './MarginDirection';
import type { MarginPositionLeg } from './MarginPositionLeg';
import type { MarginPositionStatus } from './MarginPositionStatus';
import type { MarginTokenMetadata } from './MarginTokenMetadata';
/**
 * One logical position, keyed on (exposureToken, counterToken, direction) — the same key the markets cursor orders on, which is why both endpoints page identically. Balances add across legs; risk does not.
 */
export type MarginPositionRow = {
    status?: MarginPositionStatus;
    direction?: MarginDirection;
    exposureToken?: MarginTokenMetadata;
    counterToken?: MarginTokenMetadata;
    /**
     * Exposure held, in exposure-token base units.
     */
    size?: string;
    legs?: Array<MarginPositionLeg>;
    /**
     * Cost basis. Absent in v1 pending the margin event consumer.
     */
    entryPrice?: string;
    /**
     * Cost basis. Absent in v1 pending the margin event consumer.
     */
    openedAt?: number;
    /**
     * Cost basis. Absent in v1 pending the margin event consumer.
     */
    accruedInterest?: string;
    /**
     * Cost basis. Absent in v1 pending the margin event consumer.
     */
    unrealizedPnl?: string;
    /**
     * Cost basis. Absent in v1 pending the margin event consumer.
     */
    roe?: string;
    /**
     * Collateral net of debt, each leg's debt valued at its own venue mark, in COLLATERAL-token base units: the exposure token on a LONG, the counter token on a SHORT, so scale it by that token's decimals. Absent when a leg's mark could not be read.
     */
    equity?: string;
    /**
     * Collateral over equity, as a decimal string (`"1.83"`): the encoding `POST /margin/quote` serves as `display.leverage` and reads back as a leverage target, never a raw WAD integer. Absent when the position is underwater: with no equity there is no finite leverage, and `healthFactor` is below 1e18.
     */
    leverage?: string;
    /**
     * The nearest leg's VENUE mark, in trader terms. This is the price risk is measured against, and it is not the price a swap would fill at.
     */
    oraclePrice?: string;
    /**
     * Nearest leg, in trader terms. `oraclePrice / liquidationPrice` equals `healthFactor` on a LONG; on a SHORT, where both prices are reciprocated, `liquidationPrice / oraclePrice` does.
     */
    liquidationPrice?: string;
    /**
     * How far the mark can move before the nearest leg liquidates, as a WAD fraction of the mark. Zero at or past liquidation, never negative: `healthFactor` says how far past.
     */
    buffer?: string;
    /**
     * Nearest leg. Below 1e18 is liquidatable.
     */
    healthFactor?: string;
    /**
     * Debt-weighted across legs that reported one. Legs whose rate read failed are excluded rather than counted as zero.
     */
    borrowRate?: string;
    /**
     * Collateral that can be withdrawn while staying under the BUFFERED ceiling. There is no on-chain guard on a withdraw, so this figure is the whole guard — do not recompute it from `lltv`.
     */
    maxWithdrawable?: string;
    /**
     * Terminal only. Absent in v1 pending the margin event consumer.
     */
    closedAt?: number;
    /**
     * Terminal only. Absent in v1 pending the margin event consumer.
     */
    exitPrice?: string;
    /**
     * Terminal only. Absent in v1 pending the margin event consumer.
     */
    realizedPnl?: string;
};

