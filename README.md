# React + Vite


# Stay Dwell - Your Premier Hotel Booking Platform

Welcome to Stay Dwell, a modern and intuitive hotel booking website designed to make your travel planning effortless and enjoyable. Discover a wide selection of hotels, explore detailed information, and book your perfect stay with ease.

## ✨ Features

* **Extensive Hotel Listings:** Browse a diverse range of hotels with rich details, high-quality images, and available room types.
* **Intuitive Search & Filtering:** Easily find hotels by destination, dates, and apply filters for price, star rating, and amenities.
* **User-Friendly Interface:** A clean, responsive, and aesthetically pleasing design ensures a smooth booking experience across all devices.
* **Secure Authentication:** User registration and login powered by Firebase for secure and personalized access.
* **Seamless Booking Process:** Effortlessly select rooms, enter guest details, and confirm your reservations.
* **Interactive UI Components:** Enhanced user experience with interactive elements provided by DaisyUI.
* **Notifications & Alerts:** Real-time feedback and important messages using React Toastify and SweetAlert2.
* **Dynamic Image Carousels:** Smoothly showcase hotel and room photos with Slick Slider.
* **Easy Navigation:** Simple and efficient routing handled by React Router.
* **Robust Backend:** Secure and scalable data storage with MongoDB.
* **Stylish Design:** Beautifully crafted with Tailwind CSS for a modern and customizable look.
* **Clear Icons:** Enhanced visual communication with React Icons.

---

## 🚀 Technologies Used

* **Frontend:**
    * **React.js:** A JavaScript library for building user interfaces.
    * **Vite:** A fast build tool that provides a lightning-fast development experience.
    * **Tailwind CSS:** A utility-first CSS framework for rapidly building custom designs.
    * **DaisyUI:** A Tailwind CSS component library for ready-made, styled UI components.
    * **React Router:** Declarative routing for React.
    * **React Toastify:** Easy to use notification system.
    * **Slick Slider:** A responsive carousel/slider component.
    * **React Icons:** A collection of popular icon sets.
    * **SweetAlert2:** A beautiful, responsive, customizable, accessible (WAI-ARIA) replacement for JavaScript's popup boxes.
* **Backend & Database:**
    * **Express.js:** A fast, unopinionated, minimalist web framework for Node.js.
    * **Firebase:** For user authentication.
    * **MongoDB:** A NoSQL database for flexible and scalable data storage.
* **Deployment (Example - you can fill this in once deployed):**
    * Frontend: [Netlify/Vercel/Firebase Hosting]
    * Backend: [Vercel]

---

## 🛠️ Installation

To get a local copy up and running, follow these simple steps.

### Prerequisites

* Node.js (LTS version recommended)
* npm or yarn

### Frontend Setup

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/stay-dwell.git](https://github.com/your-username/stay-dwell.git)
    cd stay-dwell
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```
3.  **Create a `.env` file** in the `client` directory and add your Firebase configuration and any other necessary environment variables (e.g., API endpoint for your backend).
    ```env
    VITE_FIREBASE_API_KEY=your_api_key
    VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
    VITE_FIREBASE_PROJECT_ID=your_project_id
    VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
    VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
    VITE_FIREBASE_APP_ID=your_app_id
    VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
    VITE_BACKEND_API_URL=http://localhost:5000/api
    ```
4.  **Run the development server:**
    ```bash
    npm run dev
    # or
    yarn dev
    ```
    The application will be accessible at `http://localhost:5173` (or another port if 5173 is in use).

### Backend Setup (if applicable - assuming a separate backend project)

If you have a separate backend project (e.g., Node.js with Express and MongoDB), you'll need to set that up as well.

1.  **Navigate to your backend directory:**
    ```bash
    cd ../stay-dwell-backend # or whatever your backend folder is named
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```
3.  **Create a `.env` file** and add your MongoDB connection string, Firebase Admin SDK credentials (if used for server-side auth), and any other necessary environment variables.
    ```env
    MONGODB_URI=your_mongodb_connection_string
    PORT=5000
    # Add other backend specific environment variables like JWT_SECRET, etc.
    ```
4.  **Run the backend server:**
    ```bash
    npm start
    # or
    yarn start
    ```
    The backend API will be accessible at `http://localhost:3000` (or your configured port).

---

## 📄 Usage

Once the application is running, you can:

1.  **Explore Hotels:** Browse through the available hotel listings on the homepage.
2.  **Search:** Use the search bar to find hotels by city/destination.
3.  **Filter:** Refine your search results using various filters.
4.  **View Details:** Click on any hotel to see comprehensive information, including room types, amenities, and photos.
5.  **Register/Login:** Create an account or log in to proceed with bookings.
6.  **Book a Room:** Select your desired room type and dates, then follow the prompts to complete your booking.

---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. Don't forget to give the project a star!

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

## 📧 Contact

Your Name: [Mohammad Al Mahfuz]- [Your Email](mailto:almahfuz@gmail.com)
Project Link Client: [https://github.com/Programming-Hero-Web-Course4/b11a11-client-side-md-almahfuz]
Project Link Server: [https://github.com/Programming-Hero-Web-Course4/b11a11-server-side-md-almahfuz]



Programming-Hero Instructions for successful hosting

https://screeching-plough-4fd.notion.site/Deploy-Express-app-to-Vercel-9b0010ddb85548788a66201a7ba4a4c6?pvs=4
Programming-Hero Instructors

Follow mongodb section
https://screeching-plough-4fd.notion.site/Deploy-Express-app-to-Vercel-9b0010ddb85548788a66201a7ba4a4c6?pvs=4


Follow the video
https://drive.google.com/file/d/1uY9z5VubWreljdk7E9NIFfVW4njfOrej/view?usp=drivesdk


Follow the video or mongodb section for deploy issues
https://screeching-plough-4fd.notion.site/Deploy-Express-app-to-Vercel-9b0010ddb85548788a66201a7ba4a4c6?pvs=4

Dark and light theme
https://youtu.be/JvFlynJ6dpg?feature=shared