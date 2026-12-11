/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { ChainId } from './ChainId';
import type { MarginDirection } from './MarginDirection';
import type { senderWalletAddress } from './senderWalletAddress';
/**
 * The fields every margin action sends, whichever action key it uses. Never sent on its own: a request is one of the ten `MarginQuote*Request` variants, each of which is this block plus its action key and that key's required peers.
 */
export type MarginQuoteRequestBase = {
    /**
     * The chain the POSITION lives on. Named rather than left as a bare `chainId` because two chains are in play: with one of them unqualified a client reasonably reads it as "the" chain, sets it to the chain it is paying from, and silently gets a cross-chain funding flow it never asked for.
     */
    positionChainId: ChainId;
    /**
     * The token the position is exposed to. Which side of the market this is depends on `direction`, never on the order of the pair.
     */
    exposureToken: Address;
    /**
     * The other side of the market. Which side of the market this is depends on `direction`, never on the order of the pair.
     */
    counterToken: Address;
    direction: MarginDirection;
    swapper: senderWalletAddress;
};

