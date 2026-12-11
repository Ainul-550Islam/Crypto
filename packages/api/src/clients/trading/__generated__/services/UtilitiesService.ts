/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from '../models/Address';
import type { ChainId } from '../models/ChainId';
import type { Encode4337Request } from '../models/Encode4337Request';
import type { Encode4337Response } from '../models/Encode4337Response';
import type { GetSupportedChainsResponse } from '../models/GetSupportedChainsResponse';
import type { GetSwappableTokensResponse } from '../models/GetSwappableTokensResponse';
import type { GetTokensResponse } from '../models/GetTokensResponse';
import type { PermissionsRequest } from '../models/PermissionsRequest';
import type { PermissionsResponse } from '../models/PermissionsResponse';
import type { PoolInfoRequest } from '../models/PoolInfoRequest';
import type { PoolInfoResponse } from '../models/PoolInfoResponse';
import type { TokenListSort } from '../models/TokenListSort';
import type { WalletCheckDelegationRequestBody } from '../models/WalletCheckDelegationRequestBody';
import type { WalletCheckDelegationResponseBody } from '../models/WalletCheckDelegationResponseBody';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UtilitiesService {
    /**
     * Check token KYC permissions
     * For each token in the request, reports whether the token requires a permissioned adapter and whether the supplied `walletAddress` is allowlisted to trade it. If the token is permissioned but the wallet is not allowlisted, the response includes a `kycUrl` the wallet holder must complete to gain access. The request supports a maximum of 2 tokens.
     * @returns PermissionsResponse Token permissions lookup successful.
     * @throws ApiError
     */
    public static permissions({
        xAgentInfo,
        requestBody,
    }: {
        /**
         * Optional attribution hint for AI-agent traffic; send it if an AI agent built or operates your integration. The value is a JSON object with up to three fields: `decision_origin` (required, exactly `autonomous` or `human_mediated`, case-sensitive), `integration_name` (optional string naming your integration, e.g. `my-trading-bot`), and `version` (optional string identifying your integration's version). Any other key is dropped, never rejected. The raw value must be at most 1024 bytes of printable US-ASCII (`0x20`-`0x7E`), so send non-ASCII text as JSON `\u` escapes; `integration_name` and `version` are each limited to 256 UTF-16 code units and may not contain control characters, U+2028, U+2029, or U+FFFD. Send the header once: repeated header lines are joined with `, ` and the joined string is what gets parsed, so two complete objects fail as invalid JSON while a single object split across two lines still parses. The header is analytics-only and never affects the request: omitting it, sending it, or sending a value that fails these rules never changes the response status, body, or swap behavior. A value that fails to parse is dropped and reported by the `x-agent-info-status` response header. Never put a user ID, wallet address, email, session token, or API key in these fields.
         */
        xAgentInfo?: string,
        requestBody?: PermissionsRequest,
    }): CancelablePromise<PermissionsResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/permissions',
            headers: {
                'x-agent-info': xAgentInfo,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `RequestValidationError, Bad Input`,
                401: `UnauthorizedError eg. Account is blocked.`,
                404: `ResourceNotFound eg. Failed to fetch token permissions.`,
                500: `Unexpected error`,
                504: `Request duration limit reached.`,
            },
        });
    }
    /**
     * Get bridgable tokens
     * Returns the list of destination bridge chains for a given token on a given chain.
     * @returns GetSwappableTokensResponse Get swappable tokens successful.
     * @throws ApiError
     */
    public static getSwappableTokens({
        tokenIn,
        tokenInChainId,
        xAgentInfo,
    }: {
        tokenIn: Address,
        tokenInChainId: ChainId,
        /**
         * Optional attribution hint for AI-agent traffic; send it if an AI agent built or operates your integration. The value is a JSON object with up to three fields: `decision_origin` (required, exactly `autonomous` or `human_mediated`, case-sensitive), `integration_name` (optional string naming your integration, e.g. `my-trading-bot`), and `version` (optional string identifying your integration's version). Any other key is dropped, never rejected. The raw value must be at most 1024 bytes of printable US-ASCII (`0x20`-`0x7E`), so send non-ASCII text as JSON `\u` escapes; `integration_name` and `version` are each limited to 256 UTF-16 code units and may not contain control characters, U+2028, U+2029, or U+FFFD. Send the header once: repeated header lines are joined with `, ` and the joined string is what gets parsed, so two complete objects fail as invalid JSON while a single object split across two lines still parses. The header is analytics-only and never affects the request: omitting it, sending it, or sending a value that fails these rules never changes the response status, body, or swap behavior. A value that fails to parse is dropped and reported by the `x-agent-info-status` response header. Never put a user ID, wallet address, email, session token, or API key in these fields.
         */
        xAgentInfo?: string,
    }): CancelablePromise<GetSwappableTokensResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/swappable_tokens',
            headers: {
                'x-agent-info': xAgentInfo,
            },
            query: {
                'tokenIn': tokenIn,
                'tokenInChainId': tokenInChainId,
            },
            errors: {
                400: `RequestValidationError, Bad Input`,
                401: `UnauthorizedError eg. Account is blocked.`,
                404: `ResourceNotFound eg. No quotes available or Gas fee/price not available`,
                429: `Ratelimited`,
                500: `Unexpected error`,
                504: `Request duration limit reached.`,
            },
        });
    }
    /**
     * Get supported chains
     * Returns the list of chains supported by the Trading API, including protocol contract addresses and the protocols and actions available on each chain.
     * @returns GetSupportedChainsResponse Get supported chains successful.
     * @throws ApiError
     */
    public static getSupportedChains({
        xAgentInfo,
    }: {
        /**
         * Optional attribution hint for AI-agent traffic; send it if an AI agent built or operates your integration. The value is a JSON object with up to three fields: `decision_origin` (required, exactly `autonomous` or `human_mediated`, case-sensitive), `integration_name` (optional string naming your integration, e.g. `my-trading-bot`), and `version` (optional string identifying your integration's version). Any other key is dropped, never rejected. The raw value must be at most 1024 bytes of printable US-ASCII (`0x20`-`0x7E`), so send non-ASCII text as JSON `\u` escapes; `integration_name` and `version` are each limited to 256 UTF-16 code units and may not contain control characters, U+2028, U+2029, or U+FFFD. Send the header once: repeated header lines are joined with `, ` and the joined string is what gets parsed, so two complete objects fail as invalid JSON while a single object split across two lines still parses. The header is analytics-only and never affects the request: omitting it, sending it, or sending a value that fails these rules never changes the response status, body, or swap behavior. A value that fails to parse is dropped and reported by the `x-agent-info-status` response header. Never put a user ID, wallet address, email, session token, or API key in these fields.
         */
        xAgentInfo?: string,
    }): CancelablePromise<GetSupportedChainsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/supported_chains',
            headers: {
                'x-agent-info': xAgentInfo,
            },
            errors: {
                401: `UnauthorizedError eg. Account is blocked.`,
                429: `Ratelimited`,
                500: `Unexpected error`,
                504: `Request duration limit reached.`,
            },
        });
    }
    /**
     * Get tokens
     * Returns a list of tokens and their associated metadata, formatted in the style of a token list. `sort=tvl` and `sort=volume_24h` return the top `limit` tokens ranked across the requested chains, expanded to one entry per chain instance. `sort=default` (the default) returns the full Uniswap default token list; `limit` and `chainId` are ignored. `sort=bridgeable` returns all tokens with at least one bridgeable chain executable via the Uniswap API. This endpoint never returns `404`: an empty result (e.g. a ranked sort with no data for the requested chain) is a `200` with an empty `tokens` array, and internal data-source failures surface as `500`, or `504` on timeout.
     * @returns GetTokensResponse Get tokens successful. An empty `tokens` array is a valid result when no tokens match the requested sort and chains.
     * @throws ApiError
     */
    public static getTokens({
        sort,
        limit = 100,
        chainId,
        xAgentInfo,
    }: {
        sort?: TokenListSort,
        /**
         * Number of ranked tokens to return. Applies only when sort is `tvl` or `volume_24h`. Defaults to 100.
         */
        limit?: number,
        /**
         * Filter ranked token results to a specific chain. When omitted, ranked results include all supported chains. Ignored when sort is `default`.
         */
        chainId?: 1 | 10 | 56 | 130 | 137 | 143 | 196 | 324 | 480 | 1868 | 4217 | 4326 | 4663 | 5042 | 8453 | 10143 | 42161 | 42220 | 43114 | 57073 | 59144 | 81457 | 7777777 | 1301 | 84532 | 11155111,
        /**
         * Optional attribution hint for AI-agent traffic; send it if an AI agent built or operates your integration. The value is a JSON object with up to three fields: `decision_origin` (required, exactly `autonomous` or `human_mediated`, case-sensitive), `integration_name` (optional string naming your integration, e.g. `my-trading-bot`), and `version` (optional string identifying your integration's version). Any other key is dropped, never rejected. The raw value must be at most 1024 bytes of printable US-ASCII (`0x20`-`0x7E`), so send non-ASCII text as JSON `\u` escapes; `integration_name` and `version` are each limited to 256 UTF-16 code units and may not contain control characters, U+2028, U+2029, or U+FFFD. Send the header once: repeated header lines are joined with `, ` and the joined string is what gets parsed, so two complete objects fail as invalid JSON while a single object split across two lines still parses. The header is analytics-only and never affects the request: omitting it, sending it, or sending a value that fails these rules never changes the response status, body, or swap behavior. A value that fails to parse is dropped and reported by the `x-agent-info-status` response header. Never put a user ID, wallet address, email, session token, or API key in these fields.
         */
        xAgentInfo?: string,
    }): CancelablePromise<GetTokensResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tokens',
            headers: {
                'x-agent-info': xAgentInfo,
            },
            query: {
                'sort': sort,
                'limit': limit,
                'chainId': chainId,
            },
            errors: {
                400: `RequestValidationError, Bad Input`,
                401: `UnauthorizedError eg. Account is blocked.`,
                429: `Ratelimited`,
                500: `Unexpected error`,
                504: `Request duration limit reached.`,
            },
        });
    }
    /**
     * Get pool state
     * Fetches detailed information about one or more liquidity pools across Uniswap v2, v3, and v4. Returns pool state including token addresses, reserves, liquidity, current tick, sqrtRatioX96, fee tier, tick spacing, and hook addresses (V4).
     *
     * Provide one of `poolParameters` or `poolReferences` (not both):
     * - `poolParameters`: Look up pools by token pair. Provide token addresses and optional fee/tickSpacing/hooks to find matching pools.
     * - `poolReferences`: Look up specific known pools by their reference identifier (pool address for v3, pool ID for v4, pair address for v2). Limited to 20 references per request; larger batches are rejected with an HTTP 400 error.
     *
     * Pool reserves (`token0Reserves`/`token1Reserves`) are returned for v2 pools and, best-effort, for v4 pools. v4 reserves are the fee-excluded core principal computed from on-chain pool state: uncollected LP fees, donations, and hook-held assets are excluded, and for pools whose hooks perform custom accounting the value approximates swappable reserves.
     * @returns PoolInfoResponse Pool information response successful.
     * @throws ApiError
     */
    public static poolInfo({
        xAgentInfo,
        requestBody,
    }: {
        /**
         * Optional attribution hint for AI-agent traffic; send it if an AI agent built or operates your integration. The value is a JSON object with up to three fields: `decision_origin` (required, exactly `autonomous` or `human_mediated`, case-sensitive), `integration_name` (optional string naming your integration, e.g. `my-trading-bot`), and `version` (optional string identifying your integration's version). Any other key is dropped, never rejected. The raw value must be at most 1024 bytes of printable US-ASCII (`0x20`-`0x7E`), so send non-ASCII text as JSON `\u` escapes; `integration_name` and `version` are each limited to 256 UTF-16 code units and may not contain control characters, U+2028, U+2029, or U+FFFD. Send the header once: repeated header lines are joined with `, ` and the joined string is what gets parsed, so two complete objects fail as invalid JSON while a single object split across two lines still parses. The header is analytics-only and never affects the request: omitting it, sending it, or sending a value that fails these rules never changes the response status, body, or swap behavior. A value that fails to parse is dropped and reported by the `x-agent-info-status` response header. Never put a user ID, wallet address, email, session token, or API key in these fields.
         */
        xAgentInfo?: string,
        requestBody?: PoolInfoRequest,
    }): CancelablePromise<PoolInfoResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/lp/pool_info',
            headers: {
                'x-agent-info': xAgentInfo,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `RequestValidationError, Bad Input`,
                401: `UnauthorizedError eg. Account is blocked.`,
                404: `ResourceNotFound eg. No pool information on given chain`,
                429: `Ratelimited`,
                500: `Unexpected error`,
                504: `Request duration limit reached.`,
            },
        });
    }
    /**
     * Get wallet delegations
     * Gets the current delegation status and message for a smart contract wallet across different chains. Returns delegation information for each chain ID in the request.
     * @returns WalletCheckDelegationResponseBody Wallet delegation info request successful.
     * @throws ApiError
     */
    public static walletCheckDelegation({
        xAgentInfo,
        requestBody,
    }: {
        /**
         * Optional attribution hint for AI-agent traffic; send it if an AI agent built or operates your integration. The value is a JSON object with up to three fields: `decision_origin` (required, exactly `autonomous` or `human_mediated`, case-sensitive), `integration_name` (optional string naming your integration, e.g. `my-trading-bot`), and `version` (optional string identifying your integration's version). Any other key is dropped, never rejected. The raw value must be at most 1024 bytes of printable US-ASCII (`0x20`-`0x7E`), so send non-ASCII text as JSON `\u` escapes; `integration_name` and `version` are each limited to 256 UTF-16 code units and may not contain control characters, U+2028, U+2029, or U+FFFD. Send the header once: repeated header lines are joined with `, ` and the joined string is what gets parsed, so two complete objects fail as invalid JSON while a single object split across two lines still parses. The header is analytics-only and never affects the request: omitting it, sending it, or sending a value that fails these rules never changes the response status, body, or swap behavior. A value that fails to parse is dropped and reported by the `x-agent-info-status` response header. Never put a user ID, wallet address, email, session token, or API key in these fields.
         */
        xAgentInfo?: string,
        requestBody?: WalletCheckDelegationRequestBody,
    }): CancelablePromise<WalletCheckDelegationResponseBody> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/wallet/check_delegation',
            headers: {
                'x-agent-info': xAgentInfo,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `RequestValidationError, Bad Input`,
                401: `UnauthorizedError eg. Account is blocked.`,
                404: `ResourceNotFound eg. No quotes available or Gas fee/price not available`,
                429: `Ratelimited`,
                500: `Unexpected error`,
                504: `Request duration limit reached.`,
            },
        });
    }
    /**
     * Encode ERC-4337 UserOperation
     * Builds and returns a fully-populated ERC-4337 v0.8 UserOperation for the given batch of calls. When a `paymasterUrl` is provided the endpoint attempts gas sponsorship via the paymaster; the response indicates whether sponsorship was granted and includes sponsor metadata when available.
     * @returns Encode4337Response UserOperation encoded successfully.
     * @throws ApiError
     */
    public static encode4337({
        xAgentInfo,
        requestBody,
    }: {
        /**
         * Optional attribution hint for AI-agent traffic; send it if an AI agent built or operates your integration. The value is a JSON object with up to three fields: `decision_origin` (required, exactly `autonomous` or `human_mediated`, case-sensitive), `integration_name` (optional string naming your integration, e.g. `my-trading-bot`), and `version` (optional string identifying your integration's version). Any other key is dropped, never rejected. The raw value must be at most 1024 bytes of printable US-ASCII (`0x20`-`0x7E`), so send non-ASCII text as JSON `\u` escapes; `integration_name` and `version` are each limited to 256 UTF-16 code units and may not contain control characters, U+2028, U+2029, or U+FFFD. Send the header once: repeated header lines are joined with `, ` and the joined string is what gets parsed, so two complete objects fail as invalid JSON while a single object split across two lines still parses. The header is analytics-only and never affects the request: omitting it, sending it, or sending a value that fails these rules never changes the response status, body, or swap behavior. A value that fails to parse is dropped and reported by the `x-agent-info-status` response header. Never put a user ID, wallet address, email, session token, or API key in these fields.
         */
        xAgentInfo?: string,
        requestBody?: Encode4337Request,
    }): CancelablePromise<Encode4337Response> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/wallet/encode_4337',
            headers: {
                'x-agent-info': xAgentInfo,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `RequestValidationError, Bad Input`,
                401: `UnauthorizedError eg. Account is blocked.`,
                429: `Ratelimited`,
                500: `Unexpected error`,
                504: `Request duration limit reached.`,
            },
        });
    }
}
