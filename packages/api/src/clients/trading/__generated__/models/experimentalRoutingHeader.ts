/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Requests Guidestar routing. Requires `x-universal-router-swapsteps: true`. Supported for `EXACT_INPUT` quotes on Ethereum (1), Base (8453), and Robinhood Chain (4663); any other request, including one without the swap steps header, returns a 400 `InputValidationError`. A Guidestar request does not fall back to standard routing: if Guidestar cannot produce a quote, the request returns a 404. Guidestar routing is in beta and its behavior may change. Omitting the header or setting it to `false` keeps standard routing.
 */
export type experimentalRoutingHeader = boolean;
