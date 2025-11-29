import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

const Navlink = ({ href, text, _toggleSidebar }) => {
  const router = useRouter();
  const currentPathname = router.pathname;
  const isActive = currentPathname === href;

  const handleClick = (e) => {
    // Close mobile menu if it's open
    if (_toggleSidebar) {
      _toggleSidebar();
    }

    // If it's a section link (starts with #), handle smooth scroll
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }
  };

  return (
    <li
      className={`${isActive ? "nav-list-active" : "nav-list"} `}
      onClick={handleClick}
    >
      <Link href={href}>{text}</Link>
    </li>
  );
};

export default Navlink;
