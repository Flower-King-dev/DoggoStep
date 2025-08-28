#!/bin/bash

echo "🧪 Unity Ads Integration - Automated Testing Script"
echo "=================================================="
echo ""

# Set project directory
PROJECT_DIR="/Users/rahul/Desktop/40$ UNITY/DoggoStep"
cd "$PROJECT_DIR"

echo "📁 Testing from: $PROJECT_DIR"
echo ""

# Test 1: File Existence
echo "📋 TEST 1: Core Files Existence"
echo "--------------------------------"
files=(
    "src/services/AdNetworkManager.ts"
    "src/services/AdAnalytics.ts" 
    "src/components/UniversalBannerAd.tsx"
    "src/hooks/useUniversalRewardedAd.ts"
    "src/app/detail/adminAdControl.tsx"
    "src/app/detail/adTestDemo.tsx"
    "src/app/detail/networkSelectionTest.tsx"
)

all_files_exist=true
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file"
    else
        echo "❌ Missing: $file"
        all_files_exist=false
    fi
done

if [ "$all_files_exist" = true ]; then
    echo "🎉 All core files present!"
else
    echo "⚠️  Some files are missing"
fi
echo ""

# Test 2: Dependencies
echo "📦 TEST 2: Dependencies Check"
echo "------------------------------"
deps=(
    "react-native-unity-ads"
    "react-native-google-mobile-ads"
    "@react-native-firebase/remote-config"
    "@react-native-firebase/app"
)

all_deps_ok=true
for dep in "${deps[@]}"; do
    if npm list "$dep" > /dev/null 2>&1; then
        version=$(npm list "$dep" --depth=0 2>/dev/null | grep "$dep" | sed 's/.*@//' | sed 's/ .*//')
        echo "✅ $dep@$version"
    else
        echo "❌ Missing: $dep"
        all_deps_ok=false
    fi
done

if [ "$all_deps_ok" = true ]; then
    echo "🎉 All dependencies installed!"
else
    echo "⚠️  Some dependencies are missing"
fi
echo ""

# Test 3: TypeScript Compilation
echo "🔧 TEST 3: TypeScript Compilation"
echo "-----------------------------------"
if npx tsc --noEmit --skipLibCheck > /tmp/ts_check.log 2>&1; then
    echo "✅ TypeScript compilation successful"
    ts_ok=true
else
    echo "⚠️  TypeScript has warnings/errors:"
    # Show first few errors
    head -10 /tmp/ts_check.log | sed 's/^/   /'
    ts_ok=false
fi
echo ""

# Test 4: Key Configurations
echo "⚙️  TEST 4: Configuration Files"
echo "--------------------------------"
config_issues=0

# Check app.config.ts for Unity configuration
if grep -q "unity_game_id_ios" app.config.ts; then
    echo "✅ Unity Game ID (iOS) configured"
else
    echo "❌ Unity Game ID (iOS) not found in app.config.ts"
    ((config_issues++))
fi

if grep -q "unity_game_id_android" app.config.ts; then
    echo "✅ Unity Game ID (Android) configured"
else
    echo "❌ Unity Game ID (Android) not found in app.config.ts"
    ((config_issues++))
fi

if grep -q "ad_network" app.config.ts; then
    echo "✅ Ad network configuration found"
else
    echo "❌ Ad network configuration not found"
    ((config_issues++))
fi

# Check Firebase configuration
if [ -f "GoogleService-Info.plist" ]; then
    echo "✅ Firebase iOS config present"
else
    echo "❌ GoogleService-Info.plist missing"
    ((config_issues++))
fi

if [ -f "google-services.json" ]; then
    echo "✅ Firebase Android config present"
else
    echo "❌ google-services.json missing"
    ((config_issues++))
fi

if [ $config_issues -eq 0 ]; then
    echo "🎉 All configurations look good!"
else
    echo "⚠️  $config_issues configuration issues found"
fi
echo ""

# Test 5: EAS Build Configuration
echo "🏗️  TEST 5: EAS Build Setup"
echo "----------------------------"
if [ -f "eas.json" ]; then
    echo "✅ EAS configuration present"
    
    # Check for required profiles
    if grep -q '"production"' eas.json; then
        echo "✅ Production build profile configured"
    else
        echo "❌ Production build profile missing"
    fi
    
    if grep -q '"development"' eas.json; then
        echo "✅ Development build profile configured"
    else
        echo "❌ Development build profile missing"
    fi
else
    echo "❌ EAS configuration missing"
fi
echo ""

# Test 6: Code Quality Checks
echo "📝 TEST 6: Code Quality Checks"
echo "-------------------------------"

# Check for TODO/FIXME comments
todo_count=$(find src -name "*.ts" -o -name "*.tsx" | xargs grep -i "TODO\|FIXME" | wc -l)
if [ $todo_count -eq 0 ]; then
    echo "✅ No TODO/FIXME comments found"
else
    echo "⚠️  $todo_count TODO/FIXME comments found"
fi

# Check for console.log statements (excluding test files)
console_count=$(find src -name "*.ts" -o -name "*.tsx" | grep -v test | xargs grep "console\." | wc -l)
if [ $console_count -lt 20 ]; then
    echo "✅ Reasonable number of console statements ($console_count)"
else
    echo "⚠️  Many console statements found ($console_count) - consider cleanup for production"
fi

# Check for proper error handling patterns
error_handling=$(find src -name "*.ts" -o -name "*.tsx" | xargs grep -l "try.*catch" | wc -l)
if [ $error_handling -gt 5 ]; then
    echo "✅ Good error handling patterns found"
else
    echo "⚠️  Limited error handling detected"
fi
echo ""

# Test 7: Network Integration Checks
echo "🌐 TEST 7: Network Integration"
echo "-------------------------------"

# Check AdNetworkManager exports
if grep -q "export.*AdNetworkManager" src/services/AdNetworkManager.ts; then
    echo "✅ AdNetworkManager properly exported"
else
    echo "❌ AdNetworkManager export issue"
fi

# Check if AdNetworkManager has required methods
required_methods=("initialize" "getCurrentNetwork" "switchNetwork" "getAdUnitId")
missing_methods=0
for method in "${required_methods[@]}"; do
    if grep -q "$method" src/services/AdNetworkManager.ts; then
        echo "✅ Method '$method' found"
    else
        echo "❌ Method '$method' missing"
        ((missing_methods++))
    fi
done

if [ $missing_methods -eq 0 ]; then
    echo "🎉 All required methods present!"
else
    echo "⚠️  $missing_methods required methods missing"
fi
echo ""

# Summary
echo "📊 TEST SUMMARY"
echo "==============="
echo ""

# Count passed tests
passed_tests=0
total_tests=7

[ "$all_files_exist" = true ] && ((passed_tests++))
[ "$all_deps_ok" = true ] && ((passed_tests++))
[ "$ts_ok" = true ] && ((passed_tests++))
[ $config_issues -eq 0 ] && ((passed_tests++))
[ -f "eas.json" ] && ((passed_tests++))
[ $console_count -lt 20 ] && ((passed_tests++))
[ $missing_methods -eq 0 ] && ((passed_tests++))

echo "Tests Passed: $passed_tests/$total_tests"
echo ""

if [ $passed_tests -eq $total_tests ]; then
    echo "🎉 ALL TESTS PASSED! Your integration is ready!"
    echo ""
    echo "🚀 Next Steps:"
    echo "  1. Start the app: npx expo start"
    echo "  2. Test in simulator/device"
    echo "  3. Try the demo: /detail/adTestDemo"
    echo "  4. Configure Firebase Remote Config"
    echo "  5. Set up Unity Dashboard"
elif [ $passed_tests -gt $((total_tests * 3 / 4)) ]; then
    echo "✅ MOSTLY READY! Minor issues to address."
    echo ""
    echo "🔧 Recommended Actions:"
    echo "  1. Review failed tests above"
    echo "  2. Fix configuration issues"
    echo "  3. Test functionality manually"
else
    echo "⚠️  NEEDS ATTENTION! Several issues found."
    echo ""
    echo "🚨 Critical Actions:"
    echo "  1. Install missing dependencies"
    echo "  2. Fix configuration files"
    echo "  3. Resolve TypeScript errors"
    echo "  4. Re-run this test script"
fi

echo ""
echo "📚 Documentation:"
echo "  • Complete Testing Guide: COMPLETE_TESTING_GUIDE.md"
echo "  • Setup Instructions: UNITY_ADS_SETUP.md"
echo "  • Integration Summary: INTEGRATION_COMPLETE.md"
echo ""

echo "🧪 Manual Testing URLs (once app is running):"
echo "  • Admin Controls: /detail/adminAdControl"
echo "  • Test Demo: /detail/adTestDemo"
echo "  • Network Test: /detail/networkSelectionTest"
echo "  • Existing Rewards: /(tabs)/reward"
echo ""

echo "✅ Automated testing complete!"
echo ""
