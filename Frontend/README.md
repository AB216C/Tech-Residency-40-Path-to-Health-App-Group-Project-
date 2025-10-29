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

2. clone repo (or pull origin main) and set up docker 

    - `git clone https://github.com/VELIFZ/elre.git` then `cd elre`
    - if repo already cloned before, do `git pull origin main`

    - To start the docker containers, `docker compose up --build`
        - This will take some time, but after it finishes building, you should see the QR code you can scan with your phone and open it in the Expo Go app or go to [http://localhost:19000](http://localhost:19000) to view the app on laptop browser

    - To stop the docker containers, `docker compose down -v`
        - This will remove all the containers, images, and volumes stored

3. Make edits on a new branch (with the docker environment running)
    - `git checkout -b feature-branch-name`
        - Edit "feature-branch-name" with name of branch
        - Now your VScode should be on the "feature-branch-name" branch
    - Then make any edits you like and `git add .` and `git commit -m "description"`
        - Changes should be live if the docker containers are running
    
4. When you want to push to github, make sure other parts of code are up to date:
    - `git checkout main`
        - go to the main branch
    - `git pull origin main`
        - update the main branch
    - `git checkout feature-branch-name`
        - go back to the "feature-branch-name" branch
    - `git merge main`
        - merge the updated main to the "feature-branch-name" branch
        - If there are conflicts with the edits you've made, terminal should prompt you to check the conflicts and ask you to `git add <file>` and `git commit -m "description"`
    - `git push origin feature-branch-name`
    - Then click the PR link in the terminal to create the PR on GitHub (include description of changes)
    - Have someone check the changes and merge the branch to the main branch
    - Github should then say it is safe to delete the feature branch, delete the feature branch


 BackendAPI:http://localhost:5500/v1/healthz

 To finalize CREATING BACKEND AND FRONT END CONNECTION, THE FOLLOWING STEPS WERE FOLLOWED:

Find your local IP address

# Run this in your terminal:

ifconfig | grep inet

# IN THE TERMINAL WE GET THIS ID:

192.168.1.100

# CHANGED THE BACKEND API:

FROM: http://localhost:5500/v1/healthz  
TO: 'http://192.168.1.100:5500/v1/healthz'
