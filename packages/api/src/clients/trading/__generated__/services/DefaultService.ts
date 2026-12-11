/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from '../models/Address';
import type { ChainId } from '../models/ChainId';
import type { MarginDirection } from '../models/MarginDirection';
import type { MarginMarketsResponse } from '../models/MarginMarketsResponse';
import type { MarginPositionsResponse } from '../models/MarginPositionsResponse';
import type { MarginPositionStatus } from '../models/MarginPositionStatus';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class DefaultService {
    /**
     * Discover the margin markets a chain can trade
     * The market picker's feed. One row per `(exposureToken, counterToken, direction)`.
     *
     * **Indicative by construction, and that is the point.** Rates move every block, so no listing agrees with a quote taken seconds later. The quote re-reads on chain and stamps its bounds into router calldata, so a stale row costs a re-quote and never a bad execution. That is what makes this endpoint cacheable.
     *
     * **The ceiling is policy, not a promise.** `maxLeverage` comes from the same policy function the quote refuses on, applied to the same `maxLtv` the support check read, so the quote never refuses a leverage under it for the ceiling alone. The router checks health at the leverage swap's fill, though, which pays the pool's price up to its slippage bound rather than the oracle mark, so a quote near the ceiling can still be refused with a 422 `MARGIN_LEVERAGE_EXCEEDS_MAX` once that swap is priced. Never recompute it client-side from `lltv`: the LTV cliff buffer SCALES the ceiling rather than subtracting from it, so 86% at 400bps is 82.56% and not 82%.
     *
     * **Each market yields BOTH readings.** A venue market is a (collateral, debt) pair, and the same on-chain position is a long of its collateral and a short of its debt. Shorting a token is only expressible as a market whose debt it is, so emitting one reading would leave a caller unable to find the side they wanted.
     *
     * **Always paginated**, on the same contract as `GET /orders` and `GET /plans`: `limit` (default and max 20) plus an opaque `cursor` in, `nextCursor` out. There is no unbounded response. Not user-scoped, so there is no `swapper`.
     *
     * `borrowRate` and `availableBorrowLiquidity` are best-effort per venue and absent rather than zero when unread, since a zero rate and an unread rate are different facts. A venue the quote would refuse (its adapter disallowed on the router, or its market identity unreadable) is left off the row, and a row with no venue left is not served.
     *
     * A failed chain or discovery read is a 503 `MARGIN_MARKET_READ_UNAVAILABLE`, never a 200 with an empty page.
     * @returns MarginMarketsResponse The markets this chain can trade.
     * @throws ApiError
     */
    public static marginMarkets({
        chainId,
        exposureToken,
        counterToken,
        direction,
        venues,
        cursor,
        limit = 20,
        xAgentInfo,
    }: {
        /**
         * The chain the markets live on.
         */
        chainId: ChainId,
        /**
         * Narrows to rows whose exposure is this token, in TRADER terms: it is the market's collateral on a LONG row and its debt on a SHORT one.
         */
        exposureToken?: Address,
        /**
         * Narrows to rows whose counter side is this token.
         */
        counterToken?: Address,
        /**
         * Narrows to one side.
         */
        direction?: MarginDirection,
        /**
         * Comma-separated LENDING allowlist, e.g. `MORPHO,AAVE_V3`. A named subset also re-decides `headlineVenue` over that subset, so it filters the answer and not only the search. An unrecognised value is a 400 rather than a silent drop, since answering over a different set than was asked for is undetectable by the caller.
         */
        venues?: string,
        /**
         * Opaque. Echo `nextCursor` back verbatim to get the following page. A KEYSET cursor over the row order, not an offset: the catalogue is rebuilt on a timer, and an offset taken against one build silently skips or repeats rows against the next. A cursor that is not base64 is a 400 `RequestValidationError`; one that is base64 but does not parse is a 400 `MARGIN_INVALID_CURSOR`. Neither restarts at page one, which would loop a client forever.
         */
        cursor?: string,
        /**
         * Rows per page. Defaults to 20 and caps at 20, matching `GET /orders` and `GET /plans`, so a client that already pages those needs no second set of rules. **Every** response is bounded whether or not a caller asks: nothing about this endpoint limits its own size, and the row count grows whenever governance allows a market.
         */
        limit?: number,
        /**
         * Optional attribution hint for AI-agent traffic; send it if an AI agent built or operates your integration. The value is a JSON object with up to three fields: `decision_origin` (required, exactly `autonomous` or `human_mediated`, case-sensitive), `integration_name` (optional string naming your integration, e.g. `my-trading-bot`), and `version` (optional string identifying your integration's version). Any other key is dropped, never rejected. The raw value must be at most 1024 bytes of printable US-ASCII (`0x20`-`0x7E`), so send non-ASCII text as JSON `\u` escapes; `integration_name` and `version` are each limited to 256 UTF-16 code units and may not contain control characters, U+2028, U+2029, or U+FFFD. Send the header once: repeated header lines are joined with `, ` and the joined string is what gets parsed, so two complete objects fail as invalid JSON while a single object split across two lines still parses. The header is analytics-only and never affects the request: omitting it, sending it, or sending a value that fails these rules never changes the response status, body, or swap behavior. A value that fails to parse is dropped and reported by the `x-agent-info-status` response header. Never put a user ID, wallet address, email, session token, or API key in these fields.
         */
        xAgentInfo?: string,
    }): CancelablePromise<MarginMarketsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/margin/markets',
            headers: {
                'x-agent-info': xAgentInfo,
            },
            query: {
                'chainId': chainId,
                'exposureToken': exposureToken,
                'counterToken': counterToken,
                'direction': direction,
                'venues': venues,
                'cursor': cursor,
                'limit': limit,
            },
            errors: {
                400: `The request was refused before anything was priced. \`errorCode\` is \`RequestValidationError\` when the body or query failed schema validation, which on \`POST /margin/quote\` includes sending no action key or more than one, a wallet block or \`slippageTolerance\` on a key that forbids it, a \`leverageTarget\` at or below 1, an \`autoSlippage\` or a missing or 100% \`swapConfig.slippageTolerance\`, an \`amount\` that is zero, has leading zeros or exceeds 2^128 - 1, and a \`positionId\` with leading zeros or above 2^256 - 1; it is \`BadRequest\` when the request parsed but the margin domain refused it, with the margin code in \`detail\`, optionally followed by \`: \` and a corrective hint.
                On \`POST /margin/quote\` the codes are: \`MARGIN_MARKET_NOT_SUPPORTED\`, the chain has no margin configuration (or no v4 quoter), the position's venue is not configured, or none of the named \`venues\` is configured (an unsupported pair is not this code: it is a 422 \`MARGIN_NO_ELIGIBLE_VENUE\` on \`open\` and \`MARGIN_POSITION_NOT_FOUND\` on the manage keys); \`MARGIN_INTENT_MISMATCH\`, the action key contradicts the numbers. A leverage target on the wrong side of the position's current leverage names the key to send instead on its leverage axis only (\`MARGIN_INTENT_MISMATCH: decreaseLeverage\` for an \`increaseLeverage\` aimed below current leverage, and likewise for the composites), a \`close\` of a position with no debt names \`withdrawEquity\`, whose full \`collateralAmount\` is that position's exit, a withdrawal of every last unit of collateral from a position that still owes debt, or a withdraw composite taking out all of the equity, names \`close\`, and a target that moves nothing, or an \`open\` whose target buys no collateral at all, carries no suffix; \`MARGIN_POSITION_NOT_FOUND\`, no live position with that \`positionId\` for this \`swapper\` on this market; \`MARGIN_FUNDING_SWAP_UNSUPPORTED\`, \`walletChainId\` differs from \`positionChainId\` on any key that carries the wallet block, pay-out keys included, since cross-chain funding is a bridge rather than a swap and is not served yet, or a pay-out key (\`close\`, \`withdrawEquity\` and the withdraw composites) named a \`walletToken\` other than the position's collateral, with the suffix \`pays out in <collateral address>\` naming the token to send as \`walletToken\` instead; \`MARGIN_SLIPPAGE_TOLERANCE_REQUIRED\`, a leg that swaps reached pricing without an explicit tolerance, a backstop behind the schema, which requires both; \`MARGIN_LEVERAGE_EXCEEDS_MAX\` on \`open\` only, every venue that carries the pair has a buffered leverage ceiling below \`leverageTarget\`, so lowering it is the fix (on the manage keys the same code is a 422, because the position's own state decides it).
                On \`GET /margin/markets\` the codes are: \`MARGIN_MARKET_NOT_SUPPORTED\`, the chain has no margin configuration; \`MARGIN_INVALID_CURSOR\`, a \`cursor\` that does not decode, refused rather than restarting at page one. An unrecognised \`venues\` value is a \`RequestValidationError\`.`,
                403: `Margin trading is switched off in this environment: \`detail\` is \`MARGIN_TRADING_DISABLED\` and \`errorCode\` is \`Forbidden\`. The kill switch is read per request and checked before any margin logic runs, so nothing about the request is wrong and nothing in it can be changed to get through. Production and staging default closed; dev, preview and local default open.`,
                503: `A venue's on-chain state could not be read. \`errorCode\` is \`ServiceUnavailable\` and \`detail\` is \`MARGIN_MARKET_READ_UNAVAILABLE\`. Retryable. On \`POST /margin/quote\`: a market snapshot, a token's decimals, the v4 quoter read that prices a leverage leg (an RPC failure, not a revert for want of a pool) or, on \`close\`, the borrow rate that sizes the accrual buffer was unavailable, or a venue's oracle answered a zero mark, so the mark and the risk numbers cannot be derived; an unavailable gas oracle does NOT produce this, since \`gasEstimate\` is indicative and is simply omitted. On \`GET /margin/markets\`: a market-discovery read (router or adapter multicall) failed.`,
            },
        });
    }
    /**
     * A wallet's margin positions on a chain
     * The positions tab's feed. One row per `(exposureToken, counterToken, direction)`, aggregated at read time from the legs a wallet actually holds.
     *
     * **Everything here is read on chain, per request.** There is no index and no store behind it: position accounts are a pure CREATE2 function of `(swapper, subId)`, so the addresses are known offchain for free and the only question the chain answers is which of them hold anything. That is what makes the feed correct from a device that has never seen this wallet before, and correct in the same block an open lands. A health factor is the one number a caller must not act on stale, which is why none of this is cached.
     *
     * **Legs are the unit of truth.** A logical position can span venues, and venues liquidate independently, so a row's risk numbers are the NEAREST leg's rather than an average. Balances add across legs; risk does not.
     *
     * **Risk is in TRADER terms.** `oraclePrice` and `liquidationPrice` are both reciprocated on a SHORT, so the price distance to liquidation equals `healthFactor` in either direction: `oraclePrice / liquidationPrice` on a LONG, `liquidationPrice / oraclePrice` on a SHORT. A row that mixed frames would still satisfy every type check and be wrong by a factor of the price.
     *
     * **`maxWithdrawable` is bounded by the BUFFERED ceiling, not the raw LLTV.** There is no on-chain guard on a withdraw, so this figure is the whole guard. Never recompute it client-side from `lltv`.
     *
     * **Always paginated**, on the same keyset contract and the same cursor as `GET /margin/markets`: `limit` (default and max 20) plus an opaque `cursor` in, `nextCursor` out.
     *
     * Cost-basis fields (`entryPrice`, `openedAt`, and the PnL fields) come from the position store and are ABSENT rather than zero for a position the store has not indexed: a zero PnL is a claim, an absent one is not. A non-`ACTIVE` `status` is served from the store, newest first, on its own opaque `cursor`; echo `nextCursor` back to page. Use a cursor only with the status that returned it.
     * @returns MarginPositionsResponse This wallet's positions on this chain.
     * @throws ApiError
     */
    public static marginPositions({
        swapper,
        chainId,
        status,
        cursor,
        limit,
        xAgentInfo,
    }: {
        /**
         * The wallet whose positions to read. Not taken from the session: a caller may legitimately read another address, and every number here is public on chain.
         */
        swapper: Address,
        /**
         * The chain the positions live on.
         */
        chainId: ChainId,
        /**
         * Selects the tab. Unset means `ACTIVE`. Terminal statuses parse and return an empty page until the event consumer ships.
         */
        status?: MarginPositionStatus,
        /**
         * Opaque. Echo `nextCursor` back verbatim. A KEYSET cursor over the row order, the same one `GET /margin/markets` issues. A cursor that is not base64 is a 400 `RequestValidationError`; one that is base64 but does not parse is a 400 `MARGIN_INVALID_CURSOR`. Neither restarts at page one, which would loop a client forever.
         */
        cursor?: string,
        /**
         * Rows per page. Defaults to 20 and caps at 20, matching `GET /margin/markets`, `GET /orders` and `GET /plans`.
         */
        limit?: number,
        /**
         * Optional attribution hint for AI-agent traffic; send it if an AI agent built or operates your integration. The value is a JSON object with up to three fields: `decision_origin` (required, exactly `autonomous` or `human_mediated`, case-sensitive), `integration_name` (optional string naming your integration, e.g. `my-trading-bot`), and `version` (optional string identifying your integration's version). Any other key is dropped, never rejected. The raw value must be at most 1024 bytes of printable US-ASCII (`0x20`-`0x7E`), so send non-ASCII text as JSON `\u` escapes; `integration_name` and `version` are each limited to 256 UTF-16 code units and may not contain control characters, U+2028, U+2029, or U+FFFD. Send the header once: repeated header lines are joined with `, ` and the joined string is what gets parsed, so two complete objects fail as invalid JSON while a single object split across two lines still parses. The header is analytics-only and never affects the request: omitting it, sending it, or sending a value that fails these rules never changes the response status, body, or swap behavior. A value that fails to parse is dropped and reported by the `x-agent-info-status` response header. Never put a user ID, wallet address, email, session token, or API key in these fields.
         */
        xAgentInfo?: string,
    }): CancelablePromise<MarginPositionsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/margin/positions',
            headers: {
                'x-agent-info': xAgentInfo,
            },
            query: {
                'swapper': swapper,
                'chainId': chainId,
                'status': status,
                'cursor': cursor,
                'limit': limit,
            },
            errors: {
                400: `The request was refused before anything was priced. \`errorCode\` is \`RequestValidationError\` when the body or query failed schema validation, which on \`POST /margin/quote\` includes sending no action key or more than one, a wallet block or \`slippageTolerance\` on a key that forbids it, a \`leverageTarget\` at or below 1, an \`autoSlippage\` or a missing or 100% \`swapConfig.slippageTolerance\`, an \`amount\` that is zero, has leading zeros or exceeds 2^128 - 1, and a \`positionId\` with leading zeros or above 2^256 - 1; it is \`BadRequest\` when the request parsed but the margin domain refused it, with the margin code in \`detail\`, optionally followed by \`: \` and a corrective hint.
                On \`POST /margin/quote\` the codes are: \`MARGIN_MARKET_NOT_SUPPORTED\`, the chain has no margin configuration (or no v4 quoter), the position's venue is not configured, or none of the named \`venues\` is configured (an unsupported pair is not this code: it is a 422 \`MARGIN_NO_ELIGIBLE_VENUE\` on \`open\` and \`MARGIN_POSITION_NOT_FOUND\` on the manage keys); \`MARGIN_INTENT_MISMATCH\`, the action key contradicts the numbers. A leverage target on the wrong side of the position's current leverage names the key to send instead on its leverage axis only (\`MARGIN_INTENT_MISMATCH: decreaseLeverage\` for an \`increaseLeverage\` aimed below current leverage, and likewise for the composites), a \`close\` of a position with no debt names \`withdrawEquity\`, whose full \`collateralAmount\` is that position's exit, a withdrawal of every last unit of collateral from a position that still owes debt, or a withdraw composite taking out all of the equity, names \`close\`, and a target that moves nothing, or an \`open\` whose target buys no collateral at all, carries no suffix; \`MARGIN_POSITION_NOT_FOUND\`, no live position with that \`positionId\` for this \`swapper\` on this market; \`MARGIN_FUNDING_SWAP_UNSUPPORTED\`, \`walletChainId\` differs from \`positionChainId\` on any key that carries the wallet block, pay-out keys included, since cross-chain funding is a bridge rather than a swap and is not served yet, or a pay-out key (\`close\`, \`withdrawEquity\` and the withdraw composites) named a \`walletToken\` other than the position's collateral, with the suffix \`pays out in <collateral address>\` naming the token to send as \`walletToken\` instead; \`MARGIN_SLIPPAGE_TOLERANCE_REQUIRED\`, a leg that swaps reached pricing without an explicit tolerance, a backstop behind the schema, which requires both; \`MARGIN_LEVERAGE_EXCEEDS_MAX\` on \`open\` only, every venue that carries the pair has a buffered leverage ceiling below \`leverageTarget\`, so lowering it is the fix (on the manage keys the same code is a 422, because the position's own state decides it).
                On \`GET /margin/markets\` the codes are: \`MARGIN_MARKET_NOT_SUPPORTED\`, the chain has no margin configuration; \`MARGIN_INVALID_CURSOR\`, a \`cursor\` that does not decode, refused rather than restarting at page one. An unrecognised \`venues\` value is a \`RequestValidationError\`.`,
                403: `Margin trading is switched off in this environment: \`detail\` is \`MARGIN_TRADING_DISABLED\` and \`errorCode\` is \`Forbidden\`. The kill switch is read per request and checked before any margin logic runs, so nothing about the request is wrong and nothing in it can be changed to get through. Production and staging default closed; dev, preview and local default open.`,
                503: `A venue's on-chain state could not be read. \`errorCode\` is \`ServiceUnavailable\` and \`detail\` is \`MARGIN_MARKET_READ_UNAVAILABLE\`. Retryable. On \`POST /margin/quote\`: a market snapshot, a token's decimals, the v4 quoter read that prices a leverage leg (an RPC failure, not a revert for want of a pool) or, on \`close\`, the borrow rate that sizes the accrual buffer was unavailable, or a venue's oracle answered a zero mark, so the mark and the risk numbers cannot be derived; an unavailable gas oracle does NOT produce this, since \`gasEstimate\` is indicative and is simply omitted. On \`GET /margin/markets\`: a market-discovery read (router or adapter multicall) failed.`,
            },
        });
    }
}
