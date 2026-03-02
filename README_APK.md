# How to Generate the APK

You can generate the `.apk` file directly by following these steps.

## Prerequisites
1.  **Node.js** installed (https://nodejs.org/)
2.  **Android Studio** installed (https://developer.android.com/studio)

## Steps to Build the APK

1.  **Open Terminal/Command Prompt**
    - Navigate to the project folder.
    - Run the following commands:

    ```bash
    npm install
    npm run build
    npx cap add android
    npx cap open android
    ```

2.  **Build in Android Studio**
    - The last command (`npx cap open android`) will open **Android Studio**.
    - Wait for Gradle to sync (this might take a few minutes).
    - Go to **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
    - Once finished, a notification will appear. Click **locate** to find your `.apk` file.

## Troubleshooting
- If you see errors about `JAVA_HOME`, make sure you have Java installed and the environment variable set.
- If `npx cap add android` fails, ensure you have the Android SDK installed via Android Studio.
