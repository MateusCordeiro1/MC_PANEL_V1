# Minecraft Server Control Panel - Blueprint

## 1. Overview

This project is a web-based control panel for creating, managing, and interacting with Minecraft servers. It provides a user-friendly interface to control the server lifecycle (start, stop, restart), create new servers of different types (Paper, Purpur, Fabric, etc.), and manage server files directly through a built-in file manager.

## 2. Core Features

- **Multi-Server Management**: The panel supports creating and managing multiple, isolated server instances.
- **Server Creation Wizard**: An intuitive form to create new servers, allowing users to choose the server type (e.g., Paper, Purpur, Fabric), version, and allocate RAM.
- **Lifecycle Control**: Easy-to-use buttons to start, stop, and restart the selected server.
- **Live Console**: A real-time terminal view of the server console, allowing users to monitor output and send commands.
- **File Manager**: A complete file explorer and editor integrated into the panel. Users can browse, edit, rename, and delete server files.
- **Reliable Version Fetching**: The panel uses official APIs to fetch server versions and employs a robust, static list for Spigot to ensure reliability.
- **Intelligent JDK Management**: Automatically selects and uses the correct Java Development Kit (JDK 8, 17, or 21) based on the requirements of the chosen Minecraft version.

## 3. Design and UI/UX

- **Modern Aesthetic**: The UI is built with a clean, dark-themed design that is both professional and easy on the eyes.
- **Responsive Layout**: The interface is designed to be responsive and functional on various screen sizes.
- **Intuitive Navigation**: A clear sidebar allows users to switch between the main sections: Servers, Create Server, Console, and File Manager.
- **Status Indicators**: Visual cues, such as status dots and disabled buttons, provide immediate feedback on the server's state.
- **Interactive Components**: The panel uses modern web components, including dropdowns, buttons, and a dynamic file browser, to create a rich user experience.

## 4. Technical Stack

- **Backend**: Node.js with Express.js for the web server and Socket.IO for real-time, bidirectional communication.
- **Frontend**: Lightweight and fast HTML5, CSS3, and modern JavaScript (ES6+).
- **Server Provisioning**: Automates server setup, including downloading JARs, running installers (Forge, Fabric), and generating necessary files (`eula.txt`, startup scripts).
- **Process Management**: Uses Node.js `child_process` to manage Minecraft server processes and PM2 for service persistence.
- **Environment**: Leverages `nix-shell` within the Firebase Studio environment to provide the correct Java versions on demand.

## 5. Current Task: Improve Spigot JAR Detection

- **Objective**: Fix the recurring `BuildTools did not create the Spigot JAR` error during server creation.
- **Problem**: The script was looking for a JAR file with an exact, hardcoded name (e.g., `spigot-1.21.jar`). However, `BuildTools` often generates a JAR with a more complex name that includes build or revision numbers (e.g., `spigot-1.21-R0.1-SNAPSHOT.jar`), causing the file lookup to fail.
- **Solution**:
    1.  **Implement Dynamic JAR Discovery**: The `installSpigot` function in `server.js` was completely refactored.
    2.  Instead of checking for a fixed filename, the new logic **always** scans the server directory after `BuildTools` completes.
    3.  It uses a pattern (`startsWith('spigot-')`, `endsWith('.jar')`) to find the server JAR, regardless of the full version string.
- **Outcome**: This makes the Spigot installation process significantly more robust and reliable. It can now correctly handle any JAR filename produced by `BuildTools` for any selected Minecraft version, including `latest`. The error should now be resolved for all Spigot builds.
