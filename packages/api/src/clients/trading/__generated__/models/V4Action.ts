/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { V4Settle } from './V4Settle';
import type { V4SettleAll } from './V4SettleAll';
import type { V4SwapExactIn } from './V4SwapExactIn';
import type { V4SwapExactInSingle } from './V4SwapExactInSingle';
import type { V4SwapExactOut } from './V4SwapExactOut';
import type { V4SwapExactOutSingle } from './V4SwapExactOutSingle';
import type { V4Take } from './V4Take';
import type { V4TakeAll } from './V4TakeAll';
import type { V4TakePortion } from './V4TakePortion';
/**
 * V4 action. Discriminated by the `action` field.
 */
export type V4Action = (V4SwapExactIn | V4SwapExactInSingle | V4SwapExactOut | V4SwapExactOutSingle | V4Settle | V4SettleAll | V4Take | V4TakeAll | V4TakePortion);

