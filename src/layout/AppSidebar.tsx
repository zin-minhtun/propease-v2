"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";
import { UserCircleIcon } from "../icons/index";

type NavItem = {
  name: string;
  iconKey?: string;
  icon?: React.ReactNode;
  path: string;
};

const navItems: NavItem[] = [
  {
    iconKey: "dashboard",
    name: "Dashboard",
    path: "/",
  },
  {
    iconKey: "properties",
    name: "Properties",
    path: "/properties",
  },
  {
    iconKey: "applications",
    name: "Applications",
    path: "/applications",
  },
  {
    iconKey: "leases",
    name: "Leases",
    path: "/leases",
  },
  {
    icon: <UserCircleIcon />,
    name: "Profile",
    path: "/profile",
  },
];

const AppSidebar: React.FC = () => {
  const router = useRouter();
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const pathname = usePathname();
  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      router.push("/signin");
      router.refresh();
    }
  }

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 pl-5 pr-0 left-0 bg-[#1D3742] text-[#F8F7EE] h-screen transition-all duration-300 ease-in-out z-50 border-r border-[#F8F7EE] 
        ${
          isExpanded || isMobileOpen
            ? "w-[290px]"
            : isHovered
            ? "w-[290px]"
            : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`py-8 flex  ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link href="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <Image
                src="/images/logo/logo-light.png"
                alt="Logo"
                width={170}
                height={40}
              />
            </>
          ) : null}
        </Link>
      </div>
      <div className="flex flex-col h-full overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <ul className="flex flex-col gap-4">
            {navItems.map((nav) => (
              <li key={nav.name}>
                <Link
                  href={nav.path}
                  className={`menu-item group ${isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"}`}
                >
                  <span className={isActive(nav.path) ? "menu-item-icon-active" : "menu-item-icon-inactive"}>
                    {nav.iconKey ? (
                      <Image
                        src={`/icons/sidebar/navigation/${nav.iconKey}-${isActive(nav.path) ? "active" : "inactive"}.svg`}
                        alt={nav.name}
                        width={20}
                        height={20}
                      />
                    ) : (
                      nav.icon
                    )}
                  </span>
                  {(isExpanded || isHovered || isMobileOpen) && (
                    <span className="menu-item-text">{nav.name}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto pb-6">
          <button
            type="button"
            onClick={handleLogout}
            className="menu-item menu-item-inactive w-full group"
          >
            <span className="menu-item-icon-inactive">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 3H18C19.1046 3 20 3.89543 20 5V19C20 20.1046 19.1046 21 18 21H15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 17L15 12L10 7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 12H4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            {(isExpanded || isHovered || isMobileOpen) && (
              <span className="menu-item-text">Logout</span>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default AppSidebar;
