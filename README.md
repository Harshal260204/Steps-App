# Steps Tracker App

A fully functional Steps Tracker Android app built with MERN stack (MongoDB, Express.js, React, Node.js) for backend and React Native for frontend.

## Features

- Accurate step tracking using device's motion sensors
- Modern UI/UX with smooth animations and transitions
- Old Money color scheme (muted greens, soft beige, cream, gold accents)
- Custom walk reminder notifications
- Steps history screen showing daily, weekly, and monthly stats
- Progress bar that visually fills as the daily steps goal is reached
- Fully free to create and use with no paid APIs or subscriptions
- Real-time data synchronization between frontend and backend

## Tech Stack

### Backend
- Node.js (Latest LTS version)
- Express.js (Latest version)
- MongoDB with Mongoose (Latest version)
- dotenv for environment variables
- ES6+ JavaScript with async/await

### Frontend
- React Native (Latest version)
- React (Latest version with hooks and context API)
- react-native-sensors for step tracking
- react-native-push-notification for local notifications
- react-native-reanimated for animations (v3 with Worklets)
- react-native-svg-charts for statistics visualization
- @react-native-async-storage/async-storage for local data persistence

## Prerequisites

Before you begin, ensure you have the following installed:

1. Node.js (v18 or higher) - https://nodejs.org/
2. MongoDB (v5.0 or higher) - https://www.mongodb.com/try/download/community
3. React Native development environment - https://reactnative.dev/docs/environment-setup
4. Android Studio (for Android development) - https://developer.android.com/studio
5. Physical Android device or Android Emulator (recommended for sensor testing)

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your MongoDB connection string:
   ```env
   MONGODB_URI=mongodb://localhost:27017/steps-tracker
   PORT=5000
   NODE_ENV=development
   ```

5. Start MongoDB service (if using local MongoDB):
   ```bash
   # On Windows
   net start MongoDB
   
   # On macOS/Linux
   sudo systemctl start mongod
   ```

6. Start the backend server:
   ```bash
   npm run dev
   ```

   The server should now be running on http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update the API service URL in `frontend/src/services/ApiService.js` if your backend is not running on localhost:5000:
   ```javascript
   const API_BASE_URL = 'http://localhost:5000/api'; // Change this if needed
   ```

4. Start the React Native development server:
   ```bash
   npx react-native start
   ```

5. In a new terminal, run the app on Android:
   ```bash
   npx react-native run-android
   ```

   This will:
   - Build the app
   - Install it on your connected device or emulator
   - Start the app

## Using the App on Your Phone

### Option 1: Using Android Emulator (Recommended for testing)

1. Install Android Studio
2. Create a virtual device with API level 21 or higher
3. Start the emulator
4. Follow the frontend setup instructions above

### Option 2: Using Physical Android Device

1. Enable Developer Options on your Android device:
   - Go to Settings > About Phone
   - Tap "Build Number" 7 times
   - Go back to Settings > Developer Options
   - Enable "USB Debugging"

2. Connect your device to your computer via USB

3. Verify device connection:
   ```bash
   adb devices
   ```

4. Follow the frontend setup instructions above

### Option 3: Building APK for Installation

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

## Project Structure

### Backend
```
backend/
├── models/          # Mongoose models (User, Step)
├── routes/          # API routes (userRoutes, stepsRoutes)
├── .env             # Environment variables
├── .env.example     # Example environment variables
├── server.js        # Entry point with Express app
└── package.json     # Dependencies
```

### Frontend
```
frontend/
├── src/
│   ├── components/  # Reusable components (StepProgressBar, StepCounter)
│   ├── screens/     # Screen components (Home, History, Settings)
│   ├── services/    # Service modules (NotificationService, ApiService)
│   ├── context/     # React Context for global state management
│   └── styles/      # Style definitions (colors)
├── App.js           # Main app component with navigation
├── index.js         # Entry point
├── app.json         # App configuration
└── package.json     # Dependencies
```

## Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/steps-tracker
PORT=5000
NODE_ENV=development
```

## Dependencies

### Backend
- express: Web framework (Latest)
- mongoose: MongoDB object modeling (Latest)
- cors: Cross-origin resource sharing
- dotenv: Environment variable loader
- helmet: Security headers
- express-rate-limit: Rate limiting

### Frontend
- react: UI library (Latest with hooks and context API)
- react-native: Mobile app framework (Latest)
- react-native-sensors: Device sensor access
- react-native-push-notification: Local notifications
- react-native-reanimated: Animations (v3 with Worklets)
- react-native-svg: SVG support
- react-native-svg-charts: Charting library
- react-native-background-timer: Background timer for consistent updates
- @react-native-async-storage/async-storage: Local data persistence

## Architecture

### Backend Architecture
The backend follows a modern RESTful API architecture with the following components:

1. **Models**: Define the data structure for Users and Steps using Mongoose schemas
2. **Routes**: Handle API endpoints for user management and step tracking with async/await
3. **Middleware**: Security (helmet) and rate limiting
4. **ES6+ Features**: Arrow functions, async/await, destructuring, spread operator

### Frontend Architecture
The frontend follows a modern component-based architecture with the following structure:

1. **Screens**: Main view components (Home, History, Settings) using React hooks
2. **Components**: Reusable UI components with animations (StepProgressBar, StepCounter)
3. **Services**: Business logic modules (NotificationService, ApiService)
4. **Context**: Global state management with React Context API
5. **Styles**: Color definitions and themes
6. **React Features**: Hooks (useState, useEffect, useContext), Context API, Custom Hooks

## Features Implementation

### Step Tracking
The app uses the device's accelerometer sensor to detect steps. The algorithm works by monitoring changes in acceleration magnitude and counting significant changes as steps.

Real-time data flow:
1. Sensor data → Accelerometer subscription
2. Accelerometer data → Step detection algorithm
3. Step count → State update via Context API
4. State update → UI refresh
5. Step data → Backend API call for persistence via ApiService

### Notifications
Local notifications are scheduled based on user preferences. Users can set a time window for notifications and receive hourly reminders to take a walk.

Real-time notification flow:
1. User settings → Notification preferences via Context API
2. Preferences → Notification scheduling via NotificationService
3. Scheduler → Local notification trigger
4. Notification → User device

### Data Visualization
The history screen displays step data using charts and graphs:
- Line chart for weekly step trends
- Bar chart for daily step counts
- Progress circle for goal completion

Real-time data visualization:
1. Backend API → Step data retrieval via ApiService
2. Step data → Chart component props
3. Chart component → SVG rendering
4. SVG → User interface

### Animations
The app uses react-native-reanimated for smooth animations:
- Progress bar filling animation
- Chart transitions
- Screen transitions

Real-time animation flow:
- State change → Animated value update
- Animated value → UI property interpolation
- Interpolated value → Native thread animation
- Animation → Smooth UI transition

### Real-time Data Sync

The app syncs data in real-time between the frontend and backend:

1. **Step Tracking**: As steps are detected by the sensor, they are immediately sent to the backend
2. **Data Persistence**: All step data is stored in MongoDB for historical tracking
3. **UI Updates**: The UI updates in real-time as new data is received
4. **Offline Support**: Data is cached locally and synced when connectivity is restored

Real-time sync flow:
```
Sensor Data → Step Detection → Context State Update → API Service → Database Storage → UI Update
```

The app uses a combination of:
- React Context API for global state management
- AsyncStorage for local data persistence
- ApiService for backend communication
- useEffect hooks for automatic syncing

## Testing

### Backend Testing
The backend can be tested using tools like Postman or curl:

1. Start the server:
   ```bash
   npm run dev
   ```

2. Test the API endpoints:
   ```bash
   # Get all users
   curl http://localhost:5000/api/users

   # Create a new user
   curl -X POST http://localhost:5000/api/users \
   -H "Content-Type: application/json" \
   -d '{"name":"John Doe","email":"john@example.com","dailyGoal":10000}'

   # Add steps for a user
   curl -X POST http://localhost:5000/api/steps \
   -H "Content-Type: application/json" \
   -d '{"userId":"USER_ID_HERE","steps":1500,"date":"2023-05-15T10:00:00Z"}'
   ```

### Frontend Testing
The frontend can be tested by running the app on an emulator or physical device:

1. Start the React Native development server:
   ```bash
   npx react-native start
   ```

2. Run the app on Android:
   ```bash
   npx react-native run-android
   ```

3. Interact with the app:
   - Home Screen: View current step count and progress
   - History Screen: View step history and statistics
   - Settings Screen: Configure daily goals and notifications

## Deployment

### Backend Deployment
The backend can be deployed to any Node.js hosting service like Heroku, AWS, or DigitalOcean.

1. Update the MongoDB connection string in `.env` to point to your production database
2. Set environment variables on your hosting platform
3. Deploy the application

### Frontend Deployment
The frontend can be built and deployed as an Android APK:

1. Generate a signed APK:
   ```bash
   npx react-native build-android --mode=release
   ```

2. Upload the APK to the Google Play Store or distribute it directly

## Troubleshooting

### Common Issues

1. **Metro Bundler not starting**:
   - Clear cache: `npx react-native start --reset-cache`
   - Restart terminal and try again

2. **App not installing on device**:
   - Check USB debugging is enabled
   - Check device is properly connected with `adb devices`
   - Try `adb reverse tcp:8081 tcp:8081`

3. **Backend connection issues**:
   - Verify MongoDB is running
   - Check `.env` configuration
   - Verify backend server is running on port 5000
   - Check that the API service URL in `ApiService.js` matches your backend URL

4. **Sensor data not working**:
   - Ensure app has sensor permissions
   - Test on physical device (emulators have limited sensor support)
   - Check device has accelerometer sensor

### Debugging Tips

1. **Backend Logs**: Check terminal where `npm run dev` is running for error messages
2. **Frontend Logs**: Check terminal where `npx react-native start` is running for error messages
3. **Device Logs**: Use `adb logcat` to view device logs
4. **Network Requests**: Use React Native Debugger to inspect network requests

## Contributing

1. Fork the repository
2. Create a new branch for your feature
3. Make your changes
4. Commit your changes
5. Push to the branch
6. Create a new Pull Request

## License

This project is open source and available under the MIT License.

## Support

For support, please open an issue on the GitHub repository or contact the maintainers.