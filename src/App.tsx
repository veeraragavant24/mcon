
import { useEffect, useState } from "react";

import Contact from "./pages/Contact";
import Gallery from "./pages/gallery";
import Header from "./components/Header";
import Home from "./pages/home";
import About from "./pages/About";
import Courses from "./pages/Academics";
import Departments from "./pages/Department";
import Faculty from "./pages/Faculty";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import Management from "./pages/management";
import Principal from "./pages/Principal";
import AdmissionPopup from "./components/AdmissionPopup";
import AdminLogin from "./pages/AdminLogin";
import AdminNewsEvents from "./pages/AdminNewsEvents";
import Facilities from "./pages/Facilities";

export type Page =
  | "home"
  | "about"
  | "courses"
  | "departments"
  | "faculty"
  | "facilities"
  | "gallery"
  | "contact"
  | "management"
  | "principal";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [admissionOpen, setAdmissionOpen] = useState(true);

  const [currentPath, setCurrentPath] = useState(
    window.location.pathname
  );

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(
    !!sessionStorage.getItem("mcon_admin_token")
  );

  // Handle browser back and forward
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Navigate to public pages
  const navigate = (page: Page) => {
    setCurrentPage(page);

    window.history.pushState({}, "", page === "home" ? "/" : `/${page}`);

    setCurrentPath(page === "home" ? "/" : `/${page}`);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Admin login success
  const handleAdminLogin = () => {
    setIsAdminLoggedIn(true);

    window.history.pushState({}, "", "/admin/dashboard");
    setCurrentPath("/admin/dashboard");
  };

  // Admin logout
  const handleAdminLogout = () => {
    sessionStorage.removeItem("mcon_admin_token");
    setIsAdminLoggedIn(false);

    window.history.replaceState({}, "", "/admin");
    setCurrentPath("/admin");
  };

  // ADMIN LOGIN
  if (currentPath === "/admin") {
    return (
      <AdminLogin onLogin={handleAdminLogin} />
    );
  }

  // ADMIN DASHBOARD
  if (currentPath === "/admin/dashboard") {
    if (!isAdminLoggedIn) {
      window.history.replaceState({}, "", "/admin");
      return <AdminLogin onLogin={handleAdminLogin} />;
    }

    return (
      <AdminNewsEvents onLogout={handleAdminLogout} />
    );
  }

  // Public website
  return (
    <>
      <Header
        navigate={navigate}
        onApplyNow={() => setAdmissionOpen(true)}
      />
{currentPage === "home" && <Home navigate={navigate} />}
{currentPage === "about" && <About navigate={navigate} />}
{currentPage === "courses" && <Courses navigate={navigate} />}
{currentPage === "departments" && <Departments navigate={navigate} />}
{currentPage === "faculty" && <Faculty />}
{currentPage === "facilities" && <Facilities />}
{currentPage === "management" && <Management />}
{currentPage === "principal" && <Principal navigate={navigate} />}
{currentPage === "gallery" && <Gallery navigate={navigate} />}
{currentPage === "contact" && <Contact navigate={navigate} />}

      <AdmissionPopup
        isOpen={admissionOpen}
        onClose={() => setAdmissionOpen(false)}
      />

      <Footer navigate={navigate} />
      <BackToTop />
    </>
  );
}
