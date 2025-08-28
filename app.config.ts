import { ConfigContext, ExpoConfig } from 'expo/config'

export default ({ config }: ConfigContext): ExpoConfig => {
  const isProduction = process.env.NODE_ENV === 'production'
  
  return {
    ...config,
    name: 'DoggoStep',
    slug: 'DoggoStep',
    scheme: 'doggo-step',
    version: '1.1.6',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'light',
    newArchEnabled: true,
    splash: {
      image: './assets/splash.png',
      resizeMode: 'cover',
      backgroundColor: '#ffffff'
    },
    plugins: [
      'expo-router',
      [
        'react-native-google-mobile-ads',
        {
          userTrackingUsageDescription: 'このアプリでは広告表示のためにトラッキングを利用します。',
          ios_app_id: 'ca-app-pub-3277177834083128~7533867861',
          android_app_id: 'ca-app-pub-3277177834083128~6781051212',
          delay_app_measurement_init: true,
          delay_request_attribution: true
        }
      ],
      'expo-tracking-transparency',
      [
        'expo-build-properties',
        {
          ios: {
            pods: [
              'GoogleMobileAdsMediationUnity'
            ]
          },
          android: {
            minSdkVersion: 21,
            compileSdkVersion: 34,
            targetSdkVersion: 34
          }
        }
      ],
      [
        '@react-native-firebase/app',
        {
          ios: {
            googleServicesFile: './GoogleService-Info.plist'
          },
          android: {
            googleServicesFile: './google-services.json'
          }
        }
      ]
    ],
    ios: {
      supportsTablet: false,
      bundleIdentifier: 'com.smartsiteworks.doggostep',
      buildNumber: isProduction ? '28' : '27',
      infoPlist: {
        NSPhotoLibraryUsageDescription: 'このアプリでは、プロフィール画像のアップロードのために写真ライブラリへのアクセスが必要です。',
        NSUserTrackingUsageDescription: 'このアプリでは、広告のパーソナライズのためにトラッキングの許可を求めます。',
        ITSAppUsesNonExemptEncryption: false,
        SKAdNetworkItems: [
          {
            SKAdNetworkIdentifier: 'su67r6k2v3.skadnetwork' // Unity Ads
          },
          {
            SKAdNetworkIdentifier: 'cstr6suwn9.skadnetwork' // Google AdMob
          }
        ]
      },
      googleServicesFile: './GoogleService-Info.plist'
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/icon_adaptive_foreground.png',
        backgroundImage: './assets/icon_adaptive_background.png'
      },
      package: 'com.smartsiteworks.doggostep',
      versionCode: isProduction ? 3 : 2,
      permissions: [
        'ACCESS_FINE_LOCATION',
        'ACCESS_COARSE_LOCATION',
        'INTERNET',
        'ACCESS_NETWORK_STATE'
      ],
      edgeToEdgeEnabled: true,
      googleServicesFile: './google-services.json'
    },
    web: {
      favicon: './assets/favicon.png'
    },
    extra: {
      router: {},
      eas: {
        projectId: 'fed5d65a-6a8e-4c15-9187-aea9843253a0'
      },
      // Firebase configuration
      EXPO_PUBLIC_FB_API_KEY: 'AIzaSyDNlRVKfLUKIaf10imKOc9nr274FjRMs78',
      EXPO_PUBLIC_FB_AUTH_DOMAIN: 'doggostep.firebaseapp.com',
      EXPO_PUBLIC_FB_PROJECT_ID: 'doggostep',
      EXPO_PUBLIC_FB_STORAGE_BUCKET: 'doggostep.firebasestorage.app',
      EXPO_PUBLIC_FB_MESSAGING_SENDER_ID: '647167921031',
      EXPO_PUBLIC_FB_APP_ID: '1:647167921031:web:c3aa5ef4773724feb3e122',
      
      // Unity Ads configuration
      unity_game_id_ios: isProduction ? '5911879' : '5911879',
      unity_game_id_android: isProduction ? '5911878' : '5911878',
      unity_test_mode: isProduction ? 'false' : 'true',
      
      // Unity Ads Placement IDs
      unity_rewarded_placement_ios: 'Rewarded_iOS',
      unity_rewarded_placement_android: 'Rewarded_Android',
      unity_banner_placement_ios: 'Banner_iOS',
      unity_banner_placement_android: 'Banner_Android',
      
      // Ad network configuration
      ad_network: 'admob', // Default to AdMob
      ad_network_fallback_enabled: 'true',
      ad_load_timeout_seconds: '30'
    }
    // owner: 'hiroshi-smartsiteworks' // Removed - will use current logged in user
  }
}
