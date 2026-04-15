
"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  const handleNavClick = (event, href) => {
    if (!href?.startsWith("#")) return;
    event.preventDefault();

    const id = href.slice(1);
    const element = document.getElementById(id);

    if (element) {
      const headerOffsetPx = 80;
      const y = element.getBoundingClientRect().top + window.scrollY - headerOffsetPx;
      window.scrollTo({ top: y, behavior: "smooth" });
    }

    setIsMenuOpen(false);
  };

  const navItems = [
    { label: "Overview", href: "#overview" },
    { label: "Highlights", href: "#highlights" },
    { label: "COE", href: "#coe" },
    { label: "Clubs", href: "#clubs" },
    { label: "Faculty", href: "#faculty" },
    { label: "Publications & Research", href: "#publications" },
    { label: "Program Details", href: "#details" },
    { label: "Placement", href: "#placement" },
    { label: "Testimonials", href: "#testimonials" },
  ];

  return (
    <header className="sticky-top w-100 bg-white border-bottom shadow-sm">
      <div className="container">
        <div className="d-flex align-items-center justify-content-between py-3">
          
          {/* Desktop Navigation */}
          <nav className="d-none d-md-flex align-items-center gap-1 mx-auto">
            {navItems.map((item) => {
              const isHovered = hoveredItem === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`text-decoration-none px-3 py-2 rounded fw-medium ${
                    isHovered ? "kiet-text-secondary bg-light" : "text-secondary"
                  }`}
                  style={{
                    borderBottom: isHovered ? "2px solid #f15b20" : "2px solid transparent",
                    transition: "all 0.3s ease",
                  }}
                  onClick={(e) => handleNavClick(e, item.href)}
                  onMouseEnter={() => setHoveredItem(item.label)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <div className="d-md-none">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="btn btn-light kiet-text-tertiary border-0"
              aria-label="Toggle navigation"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="d-md-none pb-4">
            <div className="d-flex flex-column gap-2">
              {navItems.map((item) => {
                const isHovered = hoveredItem === item.label;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`text-decoration-none d-block px-3 py-2 rounded fw-medium ${
                      isHovered ? "kiet-text-secondary" : "text-secondary bg-light"
                    }`}
                    style={{
                      backgroundColor: isHovered ? "#FFF3E0" : "#f8f9fa",
                      transition: "all 0.3s ease",
                    }}
                    onClick={(e) => handleNavClick(e, item.href)}
                    onMouseEnter={() => setHoveredItem(item.label)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}