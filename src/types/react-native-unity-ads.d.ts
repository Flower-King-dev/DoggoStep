declare module 'react-native-unity-ads' {
  export interface UnityAdsInitializeOptions {
    gameId: string
    testMode?: boolean
    enablePerPlacementLoad?: boolean
  }

  export interface UnityAdsLoadOptions {
    placementId: string
  }

  export type UnityAdsFinishState = 'completed' | 'skipped' | 'finished'

  export function initialize(gameId: string, testMode?: boolean, enablePerPlacementLoad?: boolean): Promise<boolean>
  export function load(placementId: string): Promise<boolean>
  export function show(placementId: string): Promise<UnityAdsFinishState>
  export function isReady(placementId: string): Promise<boolean>
  export function getPlacementState(placementId: string): Promise<string>
  export function isInitialized(): Promise<boolean>
}
