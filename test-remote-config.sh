#!/bin/bash

# 🔥 Firebase Remote Config Test Script
# This script helps you verify that Firebase Remote Config is working

echo "🔥 Firebase Remote Config Ad Network Switching Test"
echo "=================================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo ""
echo -e "${BLUE}📋 Test Checklist:${NC}"
echo "1. Firebase project setup with Remote Config"
echo "2. Development build running on device/simulator"
echo "3. App connected to Firebase"
echo ""

# Check if Firebase config files exist
echo -e "${BLUE}🔍 Checking Firebase Configuration Files...${NC}"

if [ -f "./GoogleService-Info.plist" ]; then
    echo -e "${GREEN}✅ iOS Firebase config found: GoogleService-Info.plist${NC}"
else
    echo -e "${RED}❌ Missing: GoogleService-Info.plist${NC}"
fi

if [ -f "./google-services.json" ]; then
    echo -e "${GREEN}✅ Android Firebase config found: google-services.json${NC}"
else
    echo -e "${RED}❌ Missing: google-services.json${NC}"
fi

echo ""
echo -e "${BLUE}🚀 Manual Testing Steps:${NC}"
echo ""
echo -e "${YELLOW}Step 1: Set up Firebase Remote Config parameters${NC}"
echo "Go to: https://console.firebase.google.com/"
echo "Navigate to: Remote Config"
echo "Create parameter: ad_network"
echo "Set value to: admob"
echo "Publish changes"
echo ""

echo -e "${YELLOW}Step 2: Test in your app${NC}"
echo "Navigate to: /detail/adminAdControl"
echo "Tap: 'Refresh Remote Config' button"
echo "Verify: Current network shows 'ADMOB'"
echo ""

echo -e "${YELLOW}Step 3: Switch to Unity Ads${NC}"
echo "In Firebase Console:"
echo "Change ad_network parameter to: unity"
echo "Publish changes"
echo ""
echo "In your app:"
echo "Tap: 'Refresh Remote Config' button again"
echo "Verify: Current network switches to 'UNITY'"
echo ""

echo -e "${YELLOW}Step 4: Test ads${NC}"
echo "Navigate to: /detail/adTestDemo"
echo "Test banner and rewarded ads"
echo "Verify: Network name appears in ad components"
echo ""

echo -e "${BLUE}🔧 Development Build Commands:${NC}"
echo ""
echo "For iOS:"
echo "npx expo run:ios"
echo ""
echo "For Android:"
echo "npx expo run:android"
echo ""

echo -e "${BLUE}📱 Test Screens:${NC}"
echo "/detail/adminAdControl - Network switching controls"
echo "/detail/adTestDemo - Comprehensive ad testing"
echo "/(tabs)/reward - Production reward screen"
echo ""

echo -e "${GREEN}💡 Expected Results:${NC}"
echo "- Network switches without app rebuild"
echo "- Console logs show 'Switched to [network] ad network'"
echo "- Banner ads update with new network name"
echo "- Rewarded ads load from selected network"
echo ""

echo -e "${RED}⚠️  Important Notes:${NC}"
echo "- Remote Config only works in native builds (not Expo Go)"
echo "- Requires internet connection"
echo "- Changes may take a few seconds to propagate"
echo ""

echo "Happy testing! 🎉"
