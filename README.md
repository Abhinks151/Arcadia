# Arcadia

Arcadia is a real-time multiplayer Tic-Tac-Toe game built as a hands-on project to understand WebSockets and real-time communication.

## Project Journey

The project started as a simple Tic-Tac-Toe game built with HTML and JavaScript. Rather than planning the final application from the beginning, I developed it iteratively, improving and extending it with each iteration.

It evolved from a basic local game to include a Minimax algorithm for playing against an AI, and eventually became a multiplayer game using WebSockets. This process gave me the opportunity to revisit earlier implementations, improve existing code, and understand how new features affect the overall application.

## Architecture and Code Organization

As the project evolved, I modularized both the frontend and backend, separating responsibilities into focused modules. This helped keep game logic, real-time communication, and application-level concerns organized and easier to maintain.

## What I Learned

Through this project, I gained practical experience with:

- Establishing real-time communication using WebSockets and Socket.IO.
- Managing multiple game sessions using rooms.
- Handling game state and coordinating actions between connected players.
- Understanding how real-time features influence application design.

The project was primarily implemented independently, with the final frontend refactoring being the exception.

## Future Improvements

There are still areas I would like to explore, including reconnection handling, heartbeat monitoring, and edge cases involving players disconnecting or leaving an active game.

## Tech Stack

- **Frontend:** React, TypeScript, Zustand
- **Backend:** Node.js, TypeScript, Socket.IO
