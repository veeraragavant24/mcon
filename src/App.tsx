
import { useEffect, useState } from "react";
import { Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { college } from "@/lib/content";

import Contact from "./pages/Contact";
import Gallery from "./pages/gallery";
import Header from "./components/Header";
import FloatingActions from "./components/FloatingActions";
import Home from "./pages/home";
import About from "./pages/About";
import Courses from "./pages/Academics";
import Departments from "./pages/Department";

import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import Management from "./pages/management";
import Principal from "./pages/Principal";
import AdmissionPopup from "./components/AdmissionPopup";
import AdminLogin from "./pages/AdminLogin";
import AdminNewsEvents from "./pages/AdminNewsEvents";
import Facilities from "./pages/Facilities";
import Alumni from "./pages/Alumni";

export type Page =
  | "home"
  | "about"
  | "courses"
  | "departments"
  | "gallery"
  | "contact"
  | "management"
  | "principal"
  | "faculty"
  | "facilities"
  | "alumni";

// Validate public page paths
const getPageFromPath = (): Page => {
  const path = window.location.pathname.slice(1);

  const validPages: Page[] = [
    "home",
    "about",
    "courses",
    "departments",
    "gallery",
    "contact",
    "management",
    "principal",
    "faculty",
    "facilities",
    "alumni",
  ];

  return validPages.includes(path as Page)
    ? (path as Page)
    : "home";
};

// Links shown in the top contact bar
const contactActions = [
  {
    label: "Call",
    href: college.phoneHref,
    icon: <Phone strokeWidth={1.8} />,
  },
  {
    label: "Email",
    href: college.emailHref,
    icon: <Mail strokeWidth={1.8} />,
  },
  {
    label: "Location",
    href: "https://www.google.com/maps/search/?api=1&query=Madha+College+of+Nursing+Kundrathur+Chennai",
    icon: <MapPin strokeWidth={1.8} />,
    external: true,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/results?search_query=madha+college+of+nursing",
    icon: <Youtube strokeWidth={1.8} />,
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/explore/search/keyword/?q=madha%20college%20of%20nursing",
    icon: <Instagram strokeWidth={1.8} />,
    external: true,
  },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>(
    getPageFromPath
  );

const [admissionOpen, setAdmissionOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState(
    window.location.pathname
  );

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(
    !!sessionStorage.getItem("mcon_admin_token")
  );

  // Handle browser back and forward
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;

      setCurrentPath(path);

      if (!path.startsWith("/admin")) {
        setCurrentPage(getPageFromPath());
      }
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Navigate to public pages
  const navigate = (page: Page) => {
    setCurrentPage(page);

    const newPath = page === "home" ? "/" : `/${page}`;

    window.history.pushState({}, "", newPath);
    setCurrentPath(newPath);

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
    return <AdminLogin onLogin={handleAdminLogin} />;
  }

  // ADMIN DASHBOARD
  if (currentPath === "/admin/dashboard") {
    if (!isAdminLoggedIn) {
      window.history.replaceState({}, "", "/admin");
      return <AdminLogin onLogin={handleAdminLogin} />;
    }

    return <AdminNewsEvents onLogout={handleAdminLogout} />;
  }

  // PUBLIC WEBSITE
  return (
    <>
      <FloatingActions actions={contactActions} />

      <Header
  currentPage={currentPage}
  navigate={navigate}
  onApplyNow={() => navigate("contact")}
/>

      {/* PUBLIC PAGES */}
      {currentPage === "home" && <Home navigate={navigate} />}

      {currentPage === "about" && <About navigate={navigate} />}

      {currentPage === "courses" && <Courses navigate={navigate} />}

      {currentPage === "departments" && (
        <Departments navigate={navigate} />
      )}

      {currentPage === "facilities" && <Facilities />}

      {currentPage === "alumni" && <Alumni />}

      {currentPage === "management" && <Management />}

      {currentPage === "principal" && (
        <Principal navigate={navigate} />
      )}

      {currentPage === "gallery" && (
        <Gallery navigate={navigate} />
      )}

      {currentPage === "contact" && (
        <Contact navigate={navigate} />
      )}

      {/* ADMISSION POPUP */}
      <AdmissionPopup
        isOpen={admissionOpen}
        onClose={() => setAdmissionOpen(false)}
      />

      {/* FOOTER */}
      <Footer navigate={navigate} />

      <BackToTop />
    </>
  );
}
