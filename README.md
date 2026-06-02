# Product Manager

A simple product manager app with a Django REST API backend and a React/Vite frontend.

## Features

- Add products
- Edit products inside each product card
- Delete products
- Inline success and validation messages

## Project Structure

```text
app/                  Django backend
frontend/reactfront/  React frontend
```

## Backend Setup

```bash
cd app
python -m venv env
env\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The backend runs at:

```text
http://127.0.0.1:8000
```

## Frontend Setup

Open a second terminal:

```bash
cd frontend/reactfront
npm install
npm run dev
```

The frontend runs at the Vite URL shown in the terminal, usually:

```text
http://localhost:5173
```

The Vite proxy sends `/product/` requests to the Django backend.
