# Superwall Setup Guide

## ✅ Installation Complete!

Your Expo-Superwall integration is now fully configured and ready to use!

## 📦 What Was Installed

- **expo-superwall** (v0.6.3) - The main Superwall SDK
- **expo-build-properties** (v1.0.9) - For native build configuration
- **react-native-dotenv** (v3.4.11) - For environment variable management

## ⚙️ Configuration

### 1. Build Properties (`app.json`)
```json
{
  "plugins": [
    [
      "expo-build-properties",
      {
        "android": {
          "minSdkVersion": 26
        },
        "ios": {
          "deploymentTarget": "15.1"
        }
      }
    ]
  ]
}
```

### 2. Babel Configuration (`babel.config.js`)
Configured to use `react-native-dotenv` for accessing environment variables from `.env` file.

### 3. Environment Variables (`.env`)
Your Superwall API keys are stored in the `.env` file:
- `SUPERWALL_IOS_API_KEY`
- `SUPERWALL_ANDROID_API_KEY`

## 🎯 Implementation

### App.js Structure
The app is now wrapped with `SuperwallProvider` and includes:

1. **SuperwallProvider** - Initializes Superwall with your API keys
2. **MainScreen** - Contains the "Go Premium" button
3. **Placement Trigger** - Button triggers the `PremiumButtonPressed` placement

### Button Functionality
When the "Go Premium" button is pressed:
- It calls `registerPlacement` with `placement: 'PremiumButtonPressed'`
- If the user is already subscribed, the `feature()` callback is executed
- If not subscribed, the paywall is shown
- After successful purchase, the `feature()` callback is executed

## 🚀 Running the App

### iOS
```bash
yarn ios
# or
npm run ios
```

### Android
```bash
yarn android
# or
npm run android
```

### Development Mode
```bash
yarn start
# or
npm start
```

## 🔧 Important Notes

1. **Prebuild**: The project has been prebuilt with the native dependencies. If you add new native modules, run:
   ```bash
   echo "Y" | npx expo prebuild --clean
   ```

2. **Environment Variables**: Make sure your `.env` file contains valid Superwall API keys

3. **Placement Name**: The placement name `PremiumButtonPressed` must exist in your Superwall dashboard

## 📱 Testing Your Paywall

1. Make sure you've created the `PremiumButtonPressed` placement in your Superwall dashboard
2. Configure the paywall design and pricing in the dashboard
3. Run the app on a device or simulator
4. Tap the "Go Premium" button
5. The paywall should appear with your configured design

## 🎨 Customization

You can customize the button appearance in `App.js` by modifying the styles:

```javascript
const styles = StyleSheet.create({
  premiumButton: {
    backgroundColor: '#007AFF',  // Change color here
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 12,
    // ... more styles
  },
  // ... other styles
});
```

## 📚 Additional Resources

- [Superwall Dashboard](https://superwall.com/dashboard)
- [Full Documentation](./Superwall-readme.md)
- [Official Superwall Docs](https://superwall.com/docs/expo)

## 🐛 Troubleshooting

### Paywall Not Showing?
1. Verify API keys are correct in `.env`
2. Check that the placement name matches your dashboard
3. Ensure you've created a campaign for the placement
4. Check console logs for any errors

### Build Errors?
1. Clean and rebuild:
   ```bash
   echo "Y" | npx expo prebuild --clean
   ```
2. Clear cache:
   ```bash
   yarn start --clear
   ```

## ✨ Next Steps

1. Test the paywall on both iOS and Android
2. Configure your in-app products in App Store Connect / Google Play Console
3. Set up your RevenueCat or native purchase handling
4. Customize the paywall design in Superwall dashboard
5. Add more placements for different features

---

**Need Help?** Check the [Superwall Discord](https://discord.gg/superwall) or [documentation](https://superwall.com/docs)

