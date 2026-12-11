/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UnwrapWethStep } from './UnwrapWethStep';
import type { V2SwapExactInStep } from './V2SwapExactInStep';
import type { V2SwapExactOutStep } from './V2SwapExactOutStep';
import type { V3SwapExactInStep } from './V3SwapExactInStep';
import type { V3SwapExactOutStep } from './V3SwapExactOutStep';
import type { V4SwapStep } from './V4SwapStep';
import type { WrapEthStep } from './WrapEthStep';
/**
 * Universal Router swap step. Discriminated by the `type` field.
 */
export type SwapStep = (V2SwapExactInStep | V2SwapExactOutStep | V3SwapExactInStep | V3SwapExactOutStep | V4SwapStep | WrapEthStep | UnwrapWethStep);

