# 🔥 Firebase Remote Config Ad Network Switching Guide

## **Overview**
This guide shows you how to dynamically switch between AdMob and Unity Ads using Firebase Remote Config **without rebuilding** your app.

---

## **🚀 Quick Test Steps**

### **1. Firebase Console Setup**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your `doggostep` project
3. Navigate to **Remote Config** in the left sidebar
4. Create the following parameters:

#### **Required Parameters:**
```json
{
  "ad_network": {
    "defaultValue": "admob",
    "description": "Active ad network (admob or unity)"
  },
  "unity_game_id_ios": {
    "defaultValue": "5911879",
    "description": "Unity Game ID for iOS"
  },
  "unity_game_id_android": {
    "defaultValue": "5911878", 
    "description": "Unity Game ID for Android"
  },
  "unity_test_mode": {
    "defaultValue": "true",
    "description": "Enable Unity test mode"
  },
  "ad_network_fallback_enabled": {
    "defaultValue": "true",
    "description": "Enable fallback to secondary network"
  }
}
```

### **2. Test Switching in Your App**

#### **Option A: Using Admin Control Screen**
```bash
# In your running app, navigate to:
/detail/adminAdControl

# Then:
1. Tap "Refresh Remote Config" button
2. Check current network status
3. Switch between networks using the UI
```

#### **Option B: Manual Testing**
```bash
# In your app, navigate to:
/detail/adTestDemo

# Check the current network display and test ads
```

---

## **🧪 Step-by-Step Testing Process**

### **Test 1: Switch from AdMob to Unity**
1. **Set in Firebase Console:**
   ```json
   {
     "ad_network": "unity"
   }
   ```
2. **Publish changes** in Firebase Console
3. **In your app** (`/detail/adminAdControl`):
   - Tap "Refresh Remote Config"
   - Verify network switches to "UNITY"
   - Test banner/rewarded ads

### **Test 2: Switch from Unity to AdMob** 
1. **Set in Firebase Console:**
   ```json
   {
     "ad_network": "admob"
   }
   ```
2. **Publish changes** in Firebase Console  
3. **In your app**:
   - Tap "Refresh Remote Config"
   - Verify network switches to "ADMOB"
   - Test banner/rewarded ads

### **Test 3: Auto-refresh on App Launch**
1. **Set network in Firebase Console**
2. **Force close** your app completely
3. **Reopen app** - should load with new network
4. **Navigate to test screen** to verify

---

## **📱 How to Test This Now**

### **Method 1: Build Development Client (Recommended)**
```bash
cd "/Users/rahul/Downloads/40$ UNITY/DoggoStep"

# Build iOS development client
npx expo run:ios

# OR build Android development client  
npx expo run:android
```

### **Method 2: EAS Development Build**
```bash
# Install EAS CLI
npm install -g eas-cli
eas login

# Build development client
eas build --profile development --platform ios
eas build --profile development --platform android

# Then run
npx expo start --dev-client
```

### **Method 3: Expo Go (Limited Testing)**
```bash
# Start development server
npx expo start

# In Expo Go app:
# - Navigate to /detail/adminAdControl
# - Test UI switching (won't show real ads)
# - Check console logs for remote config updates
```

---

## **🔧 Code Implementation Details**

### **AdNetworkManager Integration**
Your app already has the complete implementation:

```typescript
// Automatic remote config loading on init
await this.initializeRemoteConfig()

// Manual refresh method
await manager.refreshRemoteConfig()

// Network switching
await manager.switchNetwork('unity') // or 'admob'
```

### **Current Remote Config Parameters**
```typescript
const defaults = {
  ad_network: 'admob',
  unity_game_id_ios: '5911879',
  unity_game_id_android: '5911878', 
  unity_test_mode: 'true',
  ad_network_fallback_enabled: 'true'
}
```

### **Test Screens Available**
- **`/detail/adminAdControl`** - Network switching controls
- **`/detail/adTestDemo`** - Comprehensive ad testing
- **`/(tabs)/reward`** - Production reward screen

---

## **🎯 Expected Results**

### **When you change `ad_network` in Firebase:**

#### **From Firebase Console → App**
1. **Change** `ad_network` parameter in Firebase
2. **Publish** the change
3. **In app**: Tap "Refresh Remote Config"
4. **Result**: Network switches immediately
5. **Ads**: New network's ads load on next ad request

#### **Visual Confirmation**
- **Banner ads**: Network name changes in test screens
- **Rewarded ads**: Button text updates with network name
- **Console logs**: Show network switching messages
- **Analytics**: Track network usage

---

## **🚨 Troubleshooting**

### **Remote Config Not Working?**
```bash
# Check these in your app console:
1. "Remote config loaded. Selected network: [network]"
2. "Switched to [network] ad network"  
3. No Firebase connection errors
```

### **Ads Not Switching?**
```bash
# Verify:
1. Firebase config file is in project root
2. Running in native build (not Expo Go)
3. Network parameter is exact: "admob" or "unity"
4. Published changes in Firebase Console
```

### **Still Not Working?**
```bash
# Debug steps:
1. Check Firebase Console for typos
2. Verify internet connection
3. Check console for error messages
4. Try force-closing and reopening app
```

---

## **📊 Production Considerations**

### **A/B Testing Setup**
```json
{
  "ad_network": {
    "conditions": [
      {
        "name": "iOS Users",
        "expression": "device.os == 'ios'",
        "value": "admob"
      },
      {
        "name": "Android Users", 
        "expression": "device.os == 'android'",
        "value": "unity"
      }
    ],
    "defaultValue": "admob"
  }
}
```

### **Gradual Rollout**
```json
{
  "ad_network": {
    "conditions": [
      {
        "name": "10% Unity Test",
        "expression": "percent <= 10", 
        "value": "unity"
      }
    ],
    "defaultValue": "admob"
  }
}
```

---

## **✅ Quick Start Checklist**

- [ ] Firebase project configured with Remote Config
- [ ] Parameters created in Firebase Console
- [ ] Development build created (`npx expo run:ios/android`)
- [ ] App launched and initialized
- [ ] Navigated to `/detail/adminAdControl`
- [ ] Tested "Refresh Remote Config" button
- [ ] Changed `ad_network` in Firebase Console
- [ ] Published changes in Firebase
- [ ] Refreshed config in app
- [ ] Verified network switching
- [ ] Tested ads with new network

**Your Firebase Remote Config ad network switching is ready! 🎉**

Change the `ad_network` parameter in Firebase Console and watch your app switch networks in real-time.
