# CareBridge — Frontend

CareBridge is a healthcare management and doctor appointment frontend. Patients can discover doctors, manage appointments, and keep their care journey organized in one place.

## Preview

![CareBridge homepage preview](./screenshots/carebridge-home.png)

## 📸 Project UI Screenshots

### 1. Sign Up Page

![CareBridge Sign Up](./signup.png.jpeg)

### 2. Sign In Page

![CareBridge Sign In](./signin.png.jpeg)

### 3. Contact Us Page

![CareBridge Contact Us](./contact.png)

## Features

- Responsive CareBridge homepage and navigation
- Patient registration and login
- Doctor directory and appointment booking
- Doctor application flow
- Patient profile, appointments, and notifications
- Admin dashboard for managing doctors, users, appointments, and applications

## Tech stack

- React 18 (Create React App)
- React Router
- Redux Toolkit
- Axios

## Run locally

From this `client` directory:

```bash
npm install
```

Copy `.env.example` to `.env`, then configure the values:

| Variable | Purpose |
| --- | --- |
| `REACT_APP_SERVER_DOMAIN` | Backend API base URL, for example `http://localhost:5000/api` |
| `REACT_APP_CLOUDINARY_BASE_URL` | Cloudinary image-upload endpoint |
| `REACT_APP_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `REACT_APP_CLOUDINARY_PRESET` | Cloudinary upload preset |

Start the development server:

```bash
npm start
```

The frontend opens at `http://localhost:3000`. Authentication, doctor data, and appointment features require the backend API to be running at the configured URL. Image uploads also require valid Cloudinary settings.

## Available scripts

```bash
npm start
npm test -- --watchAll=false
npm run build
```
