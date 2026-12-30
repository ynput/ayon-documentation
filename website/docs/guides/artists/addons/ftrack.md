---
title: "Working with ftrack"
sidebar_label: "ftrack"
description: "How to use ftrack with AYON as an artist: log in from the AYON tray, launch applications from ftrack, change the user, find your API key, and fix login, browser and empty action menu problems."
icon: ftrack
help_article: 6899451
---

# Working with ftrack

## How to use ftrack in AYON

### Login to ftrack in AYON launcher

1. Launch AYON and go to tray AYON icon.
2. *ftrack login* window pop up on start or press **login** in **ftrack menu** to pop up *ftrack login* window

   | ftrack menu | Login window | Web browser |
   | --- | --- | --- |
   | ![The ftrack menu in the tray with Credentials](assets/ftrack/tray-menu.webp) | ![The ftrack login window with the ftrack login button](assets/ftrack/login-window.webp) | ![The ftrack sign-in page in the web browser](assets/ftrack/browser-sign-in.webp) |
   | Choose **Credentials**. | Press the `ftrack login` button. | The web browser opens and asks to sign in to ftrack if needed. |


3. Message is shown

![ftrack-login-3](assets/ftrack/ftrack-01.webp)

4. Close message and you're ready to use actions - continue with Application launch

### Launch applications via ftrack

> ftrack addon allows launching apps from ftrack directly.

1. Make sure AYON is running and you passed Login to ftrack guide
2. Open Web browser and go to your studio ftrack web page *(e.g.* [*https://mystudio.ftrackapp.com/*](https://mystudio.ftrackapp.com/)*)*
3. Locate the task to run the application on.
4. Display actions for the task

   ![ftrack-login-3](assets/ftrack/ftrack-02.webp)
5. Select application you want to launch

   - application versions may be grouped to one action. In that case, press the action to reveal versions to choose from *(like Maya in the picture)*, only applications permitted on the particular project will appear.

     ![ftrack-login-3](assets/ftrack/ftrack-03.webp)
6. Start working ;)

### Change ftrack user

1. Log out the previous user from ftrack Web app *(skip if new is already logged)*

   ![ftrack-login-3](assets/ftrack/ftrack-04.webp)
2. Log out the previous user from ftrack module in AYON tray

![ftrack-login-3](assets/ftrack/ftrack-05.webp)

![ftrack-login-3](assets/ftrack/ftrack-06.webp)

3. Follow Login to ftrack guide

### Where to find Third-Party ftrack API keys

- Your ftrack API key can be found in ftrack. In the upper right corner of ftrack click on the avatar, choose System settings.
- You shouldn't need to use your personal ftrack API key if previous steps went through correctly

  ![ftrack-api](assets/ftrack/ftrack-07.webp)
- Scroll down in left panel and select `API keys`. Then pick `Create` button.

  ![ftrack-api](assets/ftrack/ftrack-08.webp)
- New window will pop up. Choose the `API role` and press `Save`

  ![ftrack-api](assets/ftrack/ftrack-09.webp)
- Then your new API will be created.

  ![ftrack-api](assets/ftrack/ftrack-10.webp)
- Copy them and put it into the ftrack login window.

  ![ftrack-api](assets/ftrack/ftrack-11.webp)

## Troubleshooting

### ftrack login window didn't pop up and ftrack menu is not in tray

**1. possibility - AYON didn't load properly**

- try to restart AYON

**2. possibility - ftrack is not set in AYON**

- inform your administrator or supervisor

### Web browser did not open

**1. possibility - button was not pressed**

- Try to press again the `ftrack` button in *ftrack login* window

**2. possibility - ftrack URL is not set correctly**

- Check **ftrack URL** value in *ftrack login* window
- Inform your administrator if URL is incorrect and launch AYON again when administrator fix it

**3. possibility - ftrack Web app can't be reached the way AYON use it**

- Enter your **Username** and ftrack API key in *ftrack login* window and press **Login** button

  ![ftrack-api](assets/ftrack/ftrack-12.webp)

### ftrack action menu is empty

**1. possibility - AYON is not running**

- launch AYON and check if it is running in systray

**2. possibility - You didn't go through Login to ftrack guide**

- please go through Login to ftrack guide

**3. possibility - User logged to ftrack Web is not the same as user logged to ftrack module in tray**

- Follow Change user guide

**4. possibility - Project doesn't have applications set correctly**

- ask your Project Manager to check if he set applications for the project

## Learn more

- [ftrack addon](../../../addons/ftrack/index.md): what the addon adds and how it is set up.
