# Note Taking Web App

A simple web application built with Node.js and Express for creating, reading, updating, and deleting notes. The application uses the file system to store notes as individual `.txt` files.

## Features

-   **Create Notes**: Add new notes with a title and content.
-   **View All Notes**: See a list of all created notes on the homepage.
-   **Read Notes**: Click on a note to view its full content.
-   **Edit Notes**: Change the title and/or the content of an existing note.
-   **Delete Notes**: Remove notes permanently.

## Technologies Used

-   **Backend**: Node.js, Express.js
-   **Templating Engine**: EJS (Embedded JavaScript)
-   **Styling**: Tailwind CSS (via CDN)

## Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/) installed on your machine.

### Setup and Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/owaesomar/NOTEAPP.git
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd NOTEAPP
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Create a `files` directory** in the root of the project. This is where your notes will be stored.
    ```bash
    mkdir files
    ```

5.  **Run the application:**
    ```bash
    node index.js
    ```
    The application will be running at `http://localhost:3000`.

## API Endpoints

The application uses the following routes:

-   `GET /`: Displays the homepage with a list of all notes.
-   `POST /create`: Handles the creation of a new note.
-   `GET /file/:filename`: Displays the content of a specific note.
-   `GET /edit/:filename`: Shows the page for editing a note.
-   `POST /editPost`: Handles updates to a note's title or content.
-   `GET /delete/:filename`: Deletes a specific note.
