import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  // لیست آیتم‌های ناوبری
  const navItems = [
    { id: "home", label: "خانه", path: "/" },
    { id: "nezam", label: "پروژه‌های نظام مهندسی", path: "/nezam" },
    // می‌تونیم هر لینک دیگه‌ای هم اضافه کنیم
  ];

  return (
    <nav style={{ padding: "10px", background: "#333", color: "#fff", textAlign: "center" }}>
      {/* استفاده از لیست آیتم‌ها برای ساخت نوار */}
      {navItems.map(item => (
        <NavLink
          key={item.id}
          to={item.path}
          style={{ margin: "0 10px", color: "#fff", textDecoration: "none" }}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
};

export default Navbar;