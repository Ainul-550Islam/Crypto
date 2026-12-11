/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UrgencyOverrides } from './UrgencyOverrides';
/**
 * High-level fee tier selection with optional caller-supplied caps. Use this form when you need to override one or more gas fields; otherwise send the bare `Urgency` string.
 */
export type UrgencyWithOverrides = {
    level: UrgencyWithOverrides.level;
    overrides?: UrgencyOverrides;
};
export namespace UrgencyWithOverrides {
    export enum level {
        NORMAL = 'normal',
        FAST = 'fast',
        URGENT = 'urgent',
    }
}

