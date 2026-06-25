```markdown
# iSmartFolio-Make-your-own-Protfolio

## Overview
iSmartFolio is a portfolio creation tool that allows users to fill up their data and receive a beautiful portfolio that they can share for job purposes or other opportunities. It is designed for developers, students, and anyone looking to create a personal portfolio.

## Features
- Personal link generation
- Authentication
- Authorization

## Tech Stack
### ResumeShow
- JavaScript
- React
- Redux
- Vite
- Tailwind CSS
- Flowbite React

### Client
- JavaScript
- React
- Vite
- Tailwind CSS
- Axios

### Server
- JavaScript
- Express
- MongoDB / Mongoose
- JWT for authentication

## Installation
To install the project, clone the repository and install the dependencies for each package:

1. Clone the repository:
   ```bash
   git clone https://github.com/Smruti-Ranjan-Sahoo-Tech/iSmartFolio-Make-your-own-Protfolio.git
   cd iSmartFolio-Make-your-own-Protfolio
   ```

2. Install dependencies for the server:
   ```bash
   cd server
   npm install
   ```

3. Install dependencies for the client:
   ```bash
   cd client
   npm install
   ```

4. Install dependencies for the ResumeShow:
   ```bash
   cd ResumeShow
   npm install
   ```

## Usage
To run the application, start the server and the client:

1. Start the server:
   ```bash
   cd server
   npm run dev
   ```

2. Start the client:
   ```bash
   cd client
   npm run dev
   ```

3. Start the ResumeShow:
   ```bash
   cd ResumeShow
   npm run dev
   ```

## Architecture
The project is structured into three main directories: `ResumeShow`, `client`, and `server`. 

- **ResumeShow**: This directory contains the frontend application that handles the user interface for creating and displaying portfolios. It interacts with the Redux store for state management and makes API calls to the server.

- **Client**: This directory serves as the main entry point for the application, managing routes and components that users interact with. It communicates with the server to authenticate users and fetch data.

- **Server**: This directory contains the backend application built with Express. It handles API requests, manages user authentication, and interacts with the MongoDB database to store and retrieve user data.

The `client` and `ResumeShow` directories communicate with the `server` to perform actions such as user authentication and data retrieval.

## Contributing
Contributions are welcome! Please feel free to submit a pull request or open an issue to discuss improvements or bugs.

## License
This project is licensed under the MIT License.
```