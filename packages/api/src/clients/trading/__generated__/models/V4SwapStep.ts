/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { V4Action } from './V4Action';
export type V4SwapStep = {
    type: V4SwapStep.type;
    v4Actions: Array<V4Action>;
};
export namespace V4SwapStep {
    export enum type {
        V4_SWAP = 'V4_SWAP',
    }
}

