/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * How tokens are selected and ordered. `tvl`: largest TVL first. `volume_24h`: highest 24h volume first. `default`: the Uniswap default token list (tokens.uniswap.org). `bridgeable`: tokens bridgeable via Uniswap.
 */
export enum TokenListSort {
    DEFAULT = 'default',
    TVL = 'tvl',
    VOLUME_24H = 'volume_24h',
    BRIDGEABLE = 'bridgeable',
}
