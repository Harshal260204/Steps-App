# Steps Tracker App Setup Guide

This guide provides detailed instructions for setting up and using the Steps Tracker app on your Android phone.

## Prerequisites

Before you begin, ensure you have the following:

1. A computer with Node.js (v18 or higher) installed
2. MongoDB installed on your computer
3. Android Studio installed on your computer
4. An Android phone with USB debugging enabled OR an Android emulator
5. A USB cable to connect your phone to your computer

## Step-by-Step Setup Instructions

### 1. Backend Setup

#### 1.1. Start MongoDB
First, ensure MongoDB is running on your computer:

**Windows:**
```cmd
net start MongoDB
```

**macOS/Linux:**
```bash
sudo systemctl start mongod
```

#### 1.2. Configure Backend Environment
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file:
   ```bash
   cp .env.example .env
   ```

4. Open the `.env` file and verify the MongoDB URI:
   ```
   MONGODB_URI=mongodb://localhost:27017/steps-tracker
   PORT=5000
   NODE_ENV=development
   ```

#### 1.3. Start Backend Server
```bash
npm run dev
```

The backend server should now be running on http://localhost:5000

### 2. Frontend Setup

#### 2.1. Install Frontend Dependencies
1. Open a new terminal window
2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

3. Install frontend dependencies:
   ```bash
   npm install
   ```

#### 2.2. Configure API Service (if needed)
If your backend is not running on `http://localhost:5000`, update the API service URL:

1. Open `frontend/src/services/ApiService.js`
2. Modify the `API_BASE_URL` constant:
   ```javascript
   const API_BASE_URL = 'http://YOUR_COMPUTER_IP:5000/api';
   ```

#### 2.3. Start React Native Development Server
```bash
npx react-native start
```

### 3. Running the App on Your Phone

#### Option A: Using Physical Android Device

##### 3.1. Enable Developer Options on Your Phone
1. Go to Settings > About Phone
2. Tap "Build Number" 7 times
3. Go back to Settings > Developer Options
4. Enable "USB Debugging"

##### 3.2. Connect Your Phone
1. Connect your phone to your computer via USB
2. On your phone, allow USB debugging when prompted

##### 3.3. Verify Connection
In a terminal, check if your device is connected:
```bash
adb devices
```

You should see your device listed.

##### 3.4. Run the App
```bash
npx react-native run-android
```

This will:
- Build the app
- Install it on your phone
- Start the app

#### Option B: Using Android Emulator

##### 3.1. Start Android Emulator
1. Open Android Studio
2. Go to Device Manager
3. Start an Android Virtual Device (API level 21 or higher)

##### 3.2. Run the App
```bash
npx react-native run-android
```

## Using the App

### 1. Initial Setup
When you first open the app, you'll be prompted to create a profile:

1. Enter your name
2. Enter your email
3. Tap "Create Profile"

This information is stored both locally and on the backend.

### 2. Step Tracking
The app automatically tracks your steps using your phone's accelerometer:

1. The step counter will increment as you walk
2. Data is automatically synced with the backend
3. Steps are reset each day at midnight

### 3. Viewing History
To view your step history:

1. Tap "View History" on the home screen
2. See your daily, weekly, and monthly step statistics
3. View charts showing your progress

### 4. Configuring Settings
To configure your settings:

1. Tap "Settings" on the home screen
2. Adjust your daily step goal
3. Enable/disable notifications
4. Set notification time window
5. Tap "Save Settings" to apply changes

## Real-time Data Sync

The app syncs data in real-time between your phone and the backend:

1. **Step Tracking**: As you walk, steps are immediately sent to the backend
2. **Data Persistence**: All data is stored in MongoDB
3. **Offline Support**: If offline, data is cached locally and synced when connectivity is restored
4. **UI Updates**: The interface updates in real-time as new data arrives

## Troubleshooting Common Issues

### Issue: App Not Installing on Device
**Solution:**
1. Ensure USB debugging is enabled
2. Check device connection with `adb devices`
3. Try `adb reverse tcp:8081 tcp:8081`

### Issue: Backend Connection Failed
**Solution:**
1. Verify MongoDB is running
2. Check `.env` configuration
3. Ensure backend server is running on port 5000
4. Verify API service URL in `ApiService.js`

### Issue: Sensor Data Not Working
**Solution:**
1. Test on physical device (emulators have limited sensor support)
2. Ensure app has sensor permissions
3. Check that your device has an accelerometer

### Issue: Notifications Not Working
**Solution:**
1. Ensure notifications are enabled in app settings
2. Check notification time window settings
3. Verify phone notification settings for the app

## Building APK for Distribution

To create an APK file for distribution:

1. Generate a signed APK:
   ```bash
   cd frontend
   npx react-native build-android --mode=release
   ```

2. The APK will be located at:
   ```
   android/app/build/outputs/apk/release/app-release.apk
   ```

3. Transfer the APK to your device and install it

## Monitoring Data Sync

To monitor real-time data sync:

1. Open the React Native Debugger (if installed)
2. View network requests to see data being sent to the backend
3. Check MongoDB to see data being stored
4. View logs in the terminal where the backend is running

## Data Privacy and Security

The app ensures your data privacy:

1. All data is stored locally on your computer
2. No data is sent to external servers
3. User authentication is handled securely
4. Data transmission between app and backend is secure

## Support

For support with setup or usage:

1. Check the console logs for error messages
2. Verify all prerequisites are installed
3. Ensure all services are running (MongoDB, backend server)
4. Contact support through GitHub issues if problems persist