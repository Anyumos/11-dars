# Todo List App

A modern todo list application with user registration and full CRUD operations.

## Features

- **User Registration**: Register with name, email, and password
- **Todo Management**: Full CRUD operations
  - **GET**: View all todos
  - **POST**: Add new todos
  - **UPDATE**: Edit todos and toggle completion status
  - **DELETE**: Remove todos
- **User Integration**: Registered user's name appears in each todo item
- **Persistent Storage**: Data saved in browser localStorage

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Usage

1. Register a new account with your name, email, and password
2. Once registered, you'll see the todo list interface
3. Add new todos using the input field
4. Click the checkbox to mark todos as complete
5. Click "Edit" to modify a todo
6. Click "Delete" to remove a todo
7. Your name will appear on each todo item you create

## Technologies

- React 18
- Vite
- CSS3

