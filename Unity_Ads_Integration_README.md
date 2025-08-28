# Unity Ads Integration for DoggoStep

## Overview

This implementation adds Unity Ads SDK integration alongside the existing AdMob setup, with dynamic ad network switching via Firebase Remote Config.

## Features

- ✅ **Dual Ad Network Support**: Both AdMob and Unity Ads
- ✅ **Dynamic Network Switching**: Via Firebase Remote Config
- ✅ **Rewarded Ads**: Both networks support rewarded video ads
- ✅ **Banner Ads**: AdMob supports banners (Unity Ads limited in this package)
- ✅ **Production Ready**: Error handling, fallbacks, and logging
- ✅ **Admin Interface**: In-app controls for testing and switching

## Architecture

### Core Components

1. **AdNetworkManager** (`src/services/AdNetworkManager.ts`)
   - Singleton pattern for managing ad networks
   - Firebase Remote Config integration
   - Dynamic initialization and switching

2. **UniversalBannerAd** (`src/components/UniversalBannerAd.tsx`)
   - React component for banner ads
   - Automatically selects AdMob or Unity based on current network

3. **useUniversalRewardedAd** (`src/hooks/useUniversalRewardedAd.ts`)
   - React hook for rewarded ads
   - Handles both AdMob and Unity Ads APIs
   - Unified callback interface

4. **Admin Control** (`src/app/detail/adminAdControl.tsx`)
   - Development interface for testing
   - Network switching controls
   - Configuration display

## Setup Instructions

### 1. Install Dependencies

```bash
npm install react-native-unity-ads-moon @react-native-firebase/remote-config
```

### 2. Unity Dashboard Configuration

1. Create a Unity Ads account at https://dashboard.unity3d.com/
2. Create a new project or use existing
3. Get your Game IDs:
   - iOS Game ID (e.g., "4374881")
   - Android Game ID (e.g., "4374880")
4. Create ad placements:
   - Rewarded Video: "Doggostep_iOS_Rewarded", "Doggostep_Android_Rewarded"
   - Banner: "Doggostep_iOS_Banner", "Doggostep_Android_Banner"
   - Interstitial: "Doggostep_iOS_Interstitial", "Doggostep_Android_Interstitial"

### 3. Firebase Remote Config Setup

1. Go to Firebase Console → Remote Config
2. Add these parameters:

```json
{
  "ad_network": "admob",
  "unity_game_id_ios": "4374881",
  "unity_game_id_android": "4374880", 
  "unity_test_mode": "false"
}
```

### 4. Update App Configuration

The integration automatically updates:
- `app.json` - Unity Ads configuration
- `src/config.ts` - Firebase config fallbacks
- Existing components - Use new universal ad components

### 5. iOS Native Setup (Required for Production)

For React Native CLI projects, add to `ios/Podfile`:

```ruby
pod 'UnityAds', '~> 4.0'
```

Run:
```bash
cd ios && pod install
```

### 6. Android Native Setup (Required for Production)

For React Native CLI projects, add to `android/app/build.gradle`:

```gradle
dependencies {
    implementation 'com.unity3d.ads:unity-ads:4.+'
}
```

## Usage

### Basic Integration

The integration is automatic once initialized. Existing reward ads will now use the selected network:

```tsx
// Existing code works unchanged
import { useUniversalRewardedAd } from '../hooks/useUniversalRewardedAd'

const { isLoaded, showAd, currentNetwork } = useUniversalRewardedAd({
  onEarnedReward: (reward) => {
    console.log(`Earned ${reward.amount} from ${currentNetwork}`)
  }
})
```

### Admin Controls

In development mode, access admin controls via:
Settings → "広告ネットワーク管理 (DEV)"

### Switching Networks

#### Via Remote Config (Recommended for Production)
1. Update Firebase Remote Config parameter `ad_network` to "admob" or "unity"
2. App will switch network on next restart or manual refresh

#### Programmatically
```tsx
const manager = AdNetworkManager.getInstance()
await manager.switchNetwork('unity') // or 'admob'
```

## Testing

### Development Mode
- Unity Ads uses test Game IDs (4374881, 4374880)
- AdMob uses TestIds
- All test ads available

### Production Testing
1. Set `unity_test_mode` to "true" in Remote Config
2. Use real Game IDs but test placements
3. Gradually switch traffic percentage

## Configuration

### Ad Unit IDs

**AdMob (Existing)**
- iOS Banner: `ca-app-pub-3277177834083128/1598695079`
- iOS Rewarded: `ca-app-pub-3277177834083128/7970314699`
- Android Banner: `ca-app-pub-3277177834083128/6341969456`
- Android Rewarded: `ca-app-pub-3277177834083128/6552872384`

**Unity Ads (New)**
- iOS Rewarded: `Doggostep_iOS_Rewarded`
- Android Rewarded: `Doggostep_Android_Rewarded`
- iOS Banner: `Doggostep_iOS_Banner` (limited support)
- Android Banner: `Doggostep_Android_Banner` (limited support)

### Firebase Remote Config Parameters

| Parameter | Default | Description |
|-----------|---------|-------------|
| `ad_network` | "admob" | Current ad network ("admob" or "unity") |
| `unity_game_id_ios` | "4374881" | Unity Game ID for iOS |
| `unity_game_id_android` | "4374880" | Unity Game ID for Android |
| `unity_test_mode` | "true" | Enable Unity test ads |

## Migration Guide

### Existing Code Compatibility

The integration preserves existing AdMob functionality:

- ✅ `RewardModal` component updated to use `UniversalBannerAd`
- ✅ `reward.tsx` updated to use `useUniversalRewardedAd` hook
- ✅ All existing reward logic preserved
- ✅ Firebase point logging unchanged

### Breaking Changes

None. All existing functionality is preserved.

### Recommended Updates

1. **Replace old AdMob components** with universal components:
   ```tsx
   // Old
   import { BannerAd } from 'react-native-google-mobile-ads'
   
   // New
   import UniversalBannerAd from '../components/UniversalBannerAd'
   ```

2. **Use universal hooks** for new features:
   ```tsx
   // Instead of direct AdMob APIs
   import { useUniversalRewardedAd } from '../hooks/useUniversalRewardedAd'
   ```

## Troubleshooting

### Common Issues

1. **"TurboModuleRegistry.getEnforcing(...): 'RNGoogleMobileAdsModule' could not be found"**
   - Fixed by dynamic imports in the integration
   - Graceful fallback to Unity Ads if AdMob unavailable

2. **Unity Ads not loading**
   - Check Game IDs in Unity Dashboard
   - Verify placement IDs match configuration
   - Check test mode settings

3. **Remote Config not updating**
   - Check cache expiration (12 hours in production)
   - Force refresh with `manager.refreshRemoteConfig()`

### Debug Information

Enable logging by checking console output:
- "AdNetworkManager initialized with {network} network"
- "Rewarded ad earned: {amount} {type} from {network}"
- Network switching events

### Admin Interface

Access debug information via the admin interface:
- Current network status
- Remote config values
- Manual network switching
- Test ad functionality

## Production Checklist

- [ ] Unity Dashboard configured with real Game IDs
- [ ] Firebase Remote Config parameters set
- [ ] Test both networks thoroughly
- [ ] Update placement IDs for production
- [ ] Set `unity_test_mode` to "false"
- [ ] Monitor ad performance and revenue
- [ ] Implement A/B testing strategy

## Performance Considerations

- Remote Config cached for 12 hours in production
- Ad networks initialized only when needed
- Graceful fallbacks prevent app crashes
- Error handling for network failures

## Analytics Integration

Both networks report through existing Firebase Analytics:
- Reward events logged to Firestore
- Ad network info included in logs
- Performance metrics available in admin interface

## Support

For Unity Ads specific issues:
- Unity Ads Documentation: https://docs.unity.com/ads/
- Unity Dashboard: https://dashboard.unity3d.com/

For Firebase Remote Config:
- Firebase Documentation: https://firebase.google.com/docs/remote-config

For implementation questions:
- Check the admin interface for real-time status
- Review console logs for detailed error information
