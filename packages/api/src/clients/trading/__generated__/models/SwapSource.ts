/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Where the input tokens come from. Leave unset (or send "WALLET") to pull them from the swapper's wallet as usual. Send "UNIVERSAL_ROUTER" to get calldata that swaps whatever balance of the input token the Universal Router holds when it runs, for bridge-and-swap flows where a bridge deposits into the router and executes the swap in the same transaction. In this mode, quote on the destination chain, use `amount` as your estimate of what will arrive, and put the end user in `swapper`. Exact-input, single-chain swaps only; the returned transaction has no `from` and a `value` of "0". Works on both /quote and /swap. Read the guide before using it: /docs/trading/swapping-api/start-building/integration-guide#swapping-funds-already-in-the-universal-router
 */
export enum SwapSource {
    UNIVERSAL_ROUTER = 'UNIVERSAL_ROUTER',
    WALLET = 'WALLET',
}
