# TaskManager Mobile Application

TaskManagerApp is a productivity tool designed to help users manage their tasks efficiently. It allows users to create, update, delete, and track tasks through a mobile application, with data stored and managed on a server.

## Welcome to Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Purpose

The TaskManager mobile application is designed to help users manage their tasks efficiently. It allows users to create, update, delete, and view tasks on the go. The app is built using React Native and Expo, providing a smooth and user-friendly experience.

## Architecture

TaskManagerApp consists of two main components:

1. **Mobile Application**: Built with React Native and Expo, the mobile app handles the user interface and interactions.
2. **Server**: Built with Node.js and Express, the server handles API requests, authentication, and data management.

The mobile application communicates with the server via RESTful APIs. The server acts as an intermediary for all data operations and interacts with the MySQL database.

## Features

- User authentication (sign up, login, logout)
- Task management (create, read, update, delete tasks)
- Persistent storage of user settings
- Accessibility options (e.g., adjustable font sizes)
- Responsive and modern user interface

## Technologies Used

- **React Native**: For building the mobile application.
- **Expo**: For development and building the React Native application.
- **Node.js**: For the backend server.
- **Express**: For building the REST API.
- **MySQL**: For the database.
- **Axios**: For making HTTP requests from the mobile app.
- **AsyncStorage**: For local storage in the mobile app.
- **Date-fns**: For date manipulation.
- **React Navigation**: For navigation in the mobile app.
- **Context API**: For managing global state, such as accessibility settings.

## Dependencies

### Mobile Application

- React Native
- Expo

### Server

- Node.js
- Express
- MySQL

## Get started

1. Clone the repository: `git clone https://github.com/sagurav/TaskManagerApp.git`

1. Install dependencies
   cd /TaskManagerApp/
   npm install

1. Verify API base usrl
   In utils/api.js change API_BASE_URL = 'Your-System-IP'

1. Start the app
   npx expo start

   In the output, you'll find options to open the app in a
   development build
   Android emulator
   iOS simulator
   Expo Go, a limited sandbox for trying out app development with Expo
   You can start developing by editing the files inside the TaskManagerApp directory. This project uses file-based routing.

## Contributing

To contribute to the development of this application, follow these steps:

1. Fork the repository.
2. Create a new branch for your feature or bug fix:
   git checkout -b feature/your-feature
3. Make your changes.
   Commit your changes with a meaningful commit message:
   git commit -m "Add new feature or fix bug"
4. Push to the branch:
   git push origin feature/your-feature
5. Open a Pull Request on GitHub.

## Reporting Issues

If you encounter any issues, please open an issue in the GitHub repository.

## License

This project is licensed under the MIT License. See the LICENSE file for more information.

This `README.md` file now includes all the necessary sections and provides a comprehensive overview of the mobile application, its features, how to contribute, dependencies and installation instructions, application architecture, how to report issues, and licensing information for learning more about the technologies used. Adjust the URLs and paths according to your actual project structure and repository.
