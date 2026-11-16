import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./NavDescktop.css";

const subMenuAnimate = {
  enter: {
    opacity: 1,
    y: 0,
    display: "block",
    transition: {
      duration: 0.24,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: 6,
    transition: {
      duration: 0.16,
      ease: "easeOut",
    },
    transitionEnd: {
      display: "none",
    },
  },
};

export default function NavDescktop({ menu }) {
  const [isHover, setIsHover] = useState(false);
  const location = useLocation();

  const hasSubMenu = Array.isArray(menu?.subMenu) && menu.subMenu.length > 0;

  const isActive =
    Boolean(menu.link && menu.link !== "#") && location.pathname === menu.link;

  const cols =
    menu.gridCols === 3
      ? "submenu-grid--3"
      : menu.gridCols === 2
        ? "submenu-grid--2"
        : "submenu-grid--1";

  const toggleMenu = (event) => {
    if (hasSubMenu && (!menu.link || menu.link === "#")) {
      event.preventDefault();
      setIsHover((current) => !current);
    }
  };

  return (
    <motion.li
      className="menu-item"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      onFocus={() => setIsHover(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsHover(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setIsHover(false);
          event.currentTarget.querySelector(".menu-link")?.focus();
        }
      }}>
      <Link
        to={menu.link || "#"}
        onClick={toggleMenu}
        aria-expanded={hasSubMenu ? isHover : undefined}
        className={`menu-link ${isActive ? "active" : ""}`}>
        <span>{menu.name}</span>

        {hasSubMenu && (
          <ChevronDown
            size={15}
            strokeWidth={2.2}
            aria-hidden="true"
            className={`chevron-icon ${isHover ? "rotate-180" : ""}`}
          />
        )}
      </Link>

      {hasSubMenu && (
        <motion.div
          className="sub-menu"
          initial="exit"
          animate={isHover ? "enter" : "exit"}
          variants={subMenuAnimate}
          style={{
            pointerEvents: isHover ? "auto" : "none",
          }}>
          <div className={`submenu-grid ${cols}`}>
            {menu.subMenu.map((submenu, i) => {
              const Icon = submenu.icon;
              const heading = menu.subMenuHeading?.[i];

              return (
                <div className="menu-box" key={`${submenu.name}-${i}`}>
                  {menu.gridCols > 1 && heading && (
                    <p className="menu-heading">{heading}</p>
                  )}

                  <Link
                    to={submenu.link}
                    className="menu-content"
                    onClick={() => setIsHover(false)}>
                    <div className="icon-box-descktop">
                      {Icon && <Icon size={20} strokeWidth={1.8} />}
                    </div>

                    <div className="submenu-text">
                      <div className="submenu-name">{submenu.name}</div>

                      {submenu.desc && (
                        <p className="submenu-desc">{submenu.desc}</p>
                      )}
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </motion.li>
  );
}
