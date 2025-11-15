** Each teammate will have to set up docker before adding codes to the repository **

## These are quick steps to install docker to your computer and clone the repo

# Install docker to your mack or desktop using the link below:

https://www.docker.com/products/docker-desktop

# Next, Open terminal

1. Check docker version

    - `docker --version`
        - Docker version 28.4.0, build d8eb465
    - `docker compose version`
        - Docker Compose version v2.39.4-desktop.1

2. clone repo (or pull origin main) and start docker containers

    - `git clone https://github.com/VELIFZ/elre.git` then `cd elre`
    - if repo already cloned before, do `git pull origin main`

    - To start the docker containers, `docker compose up --build`
        - This will take some time, but after it finishes building, you should see the QR code you can scan with your phone and open it in the Expo Go app

    - To stop the docker containers, `docker compose down -v`
        - This will remove all the containers, images, and volumes stored

3. Make edits on a new branch of dev branch (with the docker environment running)
    - `git checkout dev`
    - `git checkout -b feature-branch-name`
        - Edit "feature-branch-name" with name of branch
        - Now your VScode should be on the "feature-branch-name" branch
    - Then make any edits you like and `git add .` and `git commit -m "description"`
        - Changes should be live if the docker containers are running
    
4. When you want to push to github, make sure other parts of code are up to date:
    - `git checkout dev`
        - go to the dev branch
    - `git pull origin dev`
        - update the dev branch
    - `git checkout feature-branch-name`
        - go back to the "feature-branch-name" branch
    - `git merge dev`
        - merge the updated dev to the "feature-branch-name" branch
        - If there are conflicts with the edits you've made, terminal should prompt you to check the conflicts and ask you to `git add <file>` and `git commit -m "description"`
    - `git push origin feature-branch-name`
    - Then click the PR link in the terminal to create the PR on GitHub (include description of changes)
    - Have someone check the changes and merge the branch to the dev branch
    - Github should then say it is safe to delete the feature branch, delete the feature branch

 BackendAPI and ios emulator: http://localhost:5500/v1

 Since we are using android emulator, the api was changed to:http://10.0.2.2:5500/v1

## Update your .env file with the correct backend api. See .env.example for help.

# Jenny: Mac commands to run app on android emulator
1. Pull latest code
2. Ensure Android studio and SDK is downloaded
    - Android SDK Platform
    - Android SDK Build-Tools
    - Android SDK Platform-Tools (adb)
3. Open AVD Manager in Android Studio, create a virtual device, and run it
4. Check for these packages (if not found, install them):
    - `node -v`
    - `npm -v`
    - `expo --version`
    - `java -version`
    - `adb devices`
5. run `docker compose up --build -d`
    - `-d` runs docker in the background so you can use the same terminal to run the next steps or you can open a new terminal
6. Change to app directory: `cd elre/Frontend/expo-app`
7. Run `npm install` locally
8. Run `npx expo prebuild` (if not done previously)
9. Run `npm run setup:android` (runs the Frontend/expo-app/setup.sh script which is specific for macs but may work on Windows WSL or Git Bash)
10. Run `npm run android`
    - Should redirect you to the emulator and open the app

For ios emulator on mac:
1. Download XCode and agree to terms. In "Settings" -> "Components" -> "Platform Support" -> Download iOS.
2. Open Simulator or `open -a Simulator`
3. There may not be a screen that pops up. Go to the menu bar at the top, File -> Open Simulator -> choose one to start up the simulator
4. Make sure docker is started. Make sure Frontend and Backend is running. 
5. Go to this app directory: `cd elre/Frontend/expo-app`
6. Run `npm install` locally
7. Run `npx expo prebuild` (if not done previously)
8. Run `npm run ios`
