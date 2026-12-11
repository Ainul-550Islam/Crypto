/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * A margin market's id, 0x-prefixed 32-byte hex, as `GET /margin/markets` lists it in lowercase: `0x` followed by the sha256 of the UTF-8 string `<chainId>:<venue>:<venueMarketId>`, where `venue` is `morpho_blue`, `aave_v3` or `aave_v4` and `venueMarketId` is the venue's own id for the market in lowercase: Morpho's market id on Morpho, the one the listing serves as `venueMarkets[].venueMarketId`, `<collateral>:<debt>` on Aave v3, and `<spoke>:<collateralReserveId>:<debtReserveId>` on Aave v4. It names one market exactly. Take it from the listing rather than building it.
 */
export type marginMarketId = string;
