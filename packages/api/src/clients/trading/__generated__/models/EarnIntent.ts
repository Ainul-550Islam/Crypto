/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { ChainId } from './ChainId';
import type { EarnAction } from './EarnAction';
import type { EarnWithdrawMode } from './EarnWithdrawMode';
/**
 * Earn vault intent supplied on /quote and repeated on /plan. Earn currently supports the allowlisted Mainnet Morpho vaults.
 */
export type EarnIntent = {
    action: EarnAction;
    vault: Address;
    chainId: ChainId;
    withdrawMode?: EarnWithdrawMode;
};

