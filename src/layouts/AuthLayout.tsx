import React from "react";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex flex-col">
      <Header />
      <main className="flex-grow flex items-center justify-center px-4 py-8">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default AuthLayout;
