import { useEffect, useState } from "react";
import LoginRegister from "./components/login_register_page/LoginRegister";
import StreamChatLanding from "./components/StreamChatLanding";
import { Route, Routes, Navigate } from "react-router-dom";
import auth from "./firebase/firebaseConfig";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./components/home_page/Home";
import ModernChatApp from "./components/ModernChatApp";
import { io } from "socket.io-client";
import { HelmetProvider, Helmet } from "react-helmet-async";
import "./components/landing/styles/index.css";

// import { useAuthSignOut } from "@react-query-firebase/auth";
import { useAuthUser } from "@react-query-firebase/auth";

export default function App(): JSX.Element {
  const { data: user, isLoading } = useAuthUser(["user"], auth!);
  const [socket, setSocket] = useState<any>(null);
-
  console.log('App rendered - isLoading:', isLoading, 'user:', user);

  useEffect(() => {
    console.log('User changed:', user);
    if (user) {
      // Initialize socket connection
      const socketInstance = io("http://localhost:3000", {
        auth: {
          email: user.email
        }
      });
      
      setSocket(socketInstance);
      console.log('Socket initialized');

      return () => {
        socketInstance.disconnect();
      };
    }
  }, [user]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="ml-4 text-gray-600">Loading StreamChat...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <HelmetProvider>
        <Helmet>
          <title>StreamChat - Connect & Communicate</title>
        </Helmet>
        <ToastContainer />
        <Routes>
          <Route path="/" element={<StreamChatLanding />} />
          <Route path="/login" element={<LoginRegister />} />
          <Route path="/register" element={<LoginRegister />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </HelmetProvider>
    );
  }

  return (
    <HelmetProvider>
      <Helmet>
        <title>StreamChat - Modern Chat & Calling</title>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css"
        />
      </Helmet>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chat" element={<ModernChatApp currentUserEmail={user.email!} socket={socket!} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </HelmetProvider>
  );
}
