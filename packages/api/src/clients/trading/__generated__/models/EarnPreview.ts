/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { EarnDepositPreview } from './EarnDepositPreview';
import type { EarnExactAssetsWithdrawPreview } from './EarnExactAssetsWithdrawPreview';
import type { EarnMaxSharesWithdrawPreview } from './EarnMaxSharesWithdrawPreview';
/**
 * Action-specific preview amounts computed while normalizing an Earn intent.
 */
export type EarnPreview = (EarnDepositPreview | EarnExactAssetsWithdrawPreview | EarnMaxSharesWithdrawPreview);

