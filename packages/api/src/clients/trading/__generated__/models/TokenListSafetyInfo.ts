/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type TokenListSafetyInfo = {
    /**
     * Derived from Uniswap-hosted token list membership: `verified` if the token is on the [default token list](https://tokens.uniswap.org), `blocked` if it is on the [unsupported token list](https://unsupportedtokens.uniswap.org), `info` if it is on neither.
     */
    safetyLevel?: TokenListSafetyInfo.safetyLevel;
    /**
     * Populated only when safetyLevel is `info`; null otherwise.
     */
    safetyDescription?: string | null;
    /**
     * Token buy fee as a percent. 0 when no fee or unknown.
     */
    buyFee?: number;
    /**
     * Token sell fee as a percent. 0 when no fee or unknown.
     */
    sellFee?: number;
};
export namespace TokenListSafetyInfo {
    /**
     * Derived from Uniswap-hosted token list membership: `verified` if the token is on the [default token list](https://tokens.uniswap.org), `blocked` if it is on the [unsupported token list](https://unsupportedtokens.uniswap.org), `info` if it is on neither.
     */
    export enum safetyLevel {
        VERIFIED = 'verified',
        INFO = 'info',
        BLOCKED = 'blocked',
    }
}

