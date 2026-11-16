import {
  BookOpen,
  ChevronRight,
  Compass,
  Home,
  Info,
  Layers,
  MessageCircle,
  Phone,
  Tag,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./NavMobile.css";

const PRIORITY = ["home", "program", "testimoni", "artikel"];
const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

function getIcon(name = "") {
  const s = name.toLowerCase();
  if (s.includes("home") || s.includes("beranda")) return Home;
  if (s.includes("program")) return Layers;
  if (s.includes("testimoni")) return MessageCircle;
  if (s.includes("artikel") || s.includes("blog")) return BookOpen;
  if (s.includes("about") || s.includes("tentang")) return Info;
  if (s.includes("promo")) return Tag;
  if (s.includes("contact") || s.includes("kontak")) return Phone;
  return Compass;
}

function routeIsActive(link, pathname) {
  if (!link || !link.startsWith("/")) return false;
  const clean = link.split("?")[0].split("#")[0];
  return clean === "/"
    ? pathname === "/"
    : pathname === clean || pathname.startsWith(`${clean}/`);
}

export default function NavMobile({ Menus = [] }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const dockRef = useRef(null);
  const indicatorRef = useRef(null);
  const pointerRef = useRef(null);
  const preventClickRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const dockItems = useMemo(() => {
    const selected = [];
    for (const keyword of PRIORITY) {
      const item = Menus.find((m) => m.name?.toLowerCase().includes(keyword));
      if (item && !selected.includes(item)) selected.push(item);
    }
    for (const item of Menus) {
      if (selected.length === 4) break;
      if (!selected.includes(item)) selected.push(item);
    }
    return selected.slice(0, 4);
  }, [Menus]);

  const programMenu = useMemo(
    () => Menus.find((item) => item.name?.toLowerCase().includes("program")),
    [Menus],
  );

  // Halaman lain tetap bisa diakses tanpa menduplikasi isi bottom dock.
  const otherMenus = useMemo(
    () =>
      Menus.filter((item) => !dockItems.includes(item) && item !== programMenu),
    [Menus, dockItems, programMenu],
  );

  const programIndex = dockItems.findIndex((m) => m === programMenu);

  const updateIndicator = (index, withTransition = true) => {
    const dock = dockRef.current;
    const indicator = indicatorRef.current;
    if (!dock || !indicator || dockItems.length === 0) return;

    const slot = dock.clientWidth / dockItems.length;
    indicator.style.width = `${Math.max(0, slot - 8)}px`;
    indicator.style.transition = withTransition
      ? "transform 330ms cubic-bezier(.19,1.18,.31,1)"
      : "none";
    indicator.style.transform = `translate3d(${index * slot}px, 0, 0)`;
  };

  useEffect(() => {
    const match = dockItems.findIndex(
      (item) =>
        routeIsActive(item.link, pathname) ||
        item.subMenu?.some((sub) => routeIsActive(sub.link, pathname)),
    );
    const next = match < 0 ? 0 : match;
    setActiveIndex(next);
    setIsOpen(false);
    updateIndicator(next, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, dockItems]);

  useEffect(() => {
    const resize = () => updateIndicator(activeIndex, false);
    resize();
    window.addEventListener("resize", resize, { passive: true });
    return () => window.removeEventListener("resize", resize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, dockItems.length]);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onEscape);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onEscape);
    };
  }, [isOpen]);

  const openRoute = (link) => {
    if (!link || link === "#") return;
    setIsOpen(false);

    if (/^(https?:\/\/|mailto:|tel:)/i.test(link)) {
      window.location.assign(link);
    } else if (link.startsWith("#")) {
      document.getElementById(link.slice(1))?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      navigate(link);
    }
  };

  const selectTab = (index) => {
    const item = dockItems[index];
    if (!item) return;

    setActiveIndex(index);
    updateIndicator(index);

    if (item === programMenu || item.subMenu?.length) {
      setIsOpen((current) => !current);
    } else if (item.link && item.link !== "#") {
      openRoute(item.link);
    } else {
      // Link belum disiapkan; tetap sediakan akses halaman lain.
      setIsOpen(true);
    }
  };

  // Pointer events: hanya bubble yang bergerak, tanpa React re-render per frame.
  const onPointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const dock = dockRef.current;
    if (!dock) return;

    pointerRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      slot: dock.clientWidth / dockItems.length,
      startIndex: activeIndex,
      dragging: false,
      vertical: false,
    };
  };

  const onPointerMove = (event) => {
    const p = pointerRef.current;
    if (!p || event.pointerId !== p.id || !indicatorRef.current) return;
    const dx = event.clientX - p.startX;
    const dy = event.clientY - p.startY;

    if (!p.dragging && !p.vertical && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      if (Math.abs(dy) > Math.abs(dx)) {
        p.vertical = true; // Jangan mengganggu scroll halaman.
        return;
      }
      p.dragging = true;
      event.currentTarget.setPointerCapture?.(event.pointerId);
    }
    if (!p.dragging || p.vertical) return;

    const x = clamp(
      p.startIndex * p.slot + dx,
      0,
      (dockItems.length - 1) * p.slot,
    );
    indicatorRef.current.style.transition = "none";
    indicatorRef.current.style.transform = `translate3d(${x}px,0,0)`;
  };

  const onPointerUp = (event) => {
    const p = pointerRef.current;
    if (!p || event.pointerId !== p.id) return;

    if (p.dragging) {
      const dx = event.clientX - p.startX;
      const next = clamp(
        Math.round(p.startIndex + dx / p.slot),
        0,
        dockItems.length - 1,
      );
      preventClickRef.current = true;
      selectTab(next);
      window.setTimeout(() => {
        preventClickRef.current = false;
      }, 0);
    }
    pointerRef.current = null;
  };

  const onPointerCancel = () => {
    pointerRef.current = null;
    updateIndicator(activeIndex);
  };

  if (dockItems.length === 0) return null;

  return (
    <>
      {/* Floating bottom dock. Selalu terlihat, tanpa blur iOS yang berat. */}
      <nav className="mx-mobile-dock" aria-label="Navigasi utama mobile">
        <div
          ref={dockRef}
          className="mx-mobile-dock__track"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          onClickCapture={(event) => {
            if (preventClickRef.current) {
              event.preventDefault();
              event.stopPropagation();
              preventClickRef.current = false;
            }
          }}
          style={{
            gridTemplateColumns: `repeat(${dockItems.length}, minmax(0,1fr))`,
          }}>
          <div
            ref={indicatorRef}
            aria-hidden="true"
            className="mx-mobile-dock__bubble"
          />
          {dockItems.map((item, index) => {
            const Icon = getIcon(item.name);
            const selected = activeIndex === index;
            const current =
              routeIsActive(item.link, pathname) ||
              item.subMenu?.some((sub) => routeIsActive(sub.link, pathname));
            return (
              <button
                key={item.name}
                type="button"
                className={`mx-mobile-dock__tab ${selected ? "is-active" : ""}`}
                onClick={() => selectTab(index)}
                aria-label={item.name}
                aria-current={current ? "page" : undefined}
                aria-expanded={index === programIndex ? isOpen : undefined}>
                <Icon
                  size={22}
                  strokeWidth={selected ? 2 : 1.8}
                  aria-hidden="true"
                />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modal hanya untuk Program dan halaman yang belum ada di dock. */}
      <div
        className={`mx-mobile-layer ${isOpen ? "is-open" : ""}`}
        aria-hidden={!isOpen}>
        <button
          type="button"
          tabIndex={isOpen ? 0 : -1}
          aria-label="Tutup daftar program"
          className="mx-mobile-layer__backdrop"
          onClick={() => setIsOpen(false)}
        />

        <section
          role="dialog"
          aria-modal={isOpen ? "true" : undefined}
          aria-label="Program dan informasi Matrix Tutoring"
          className="mx-mobile-sheet"
          inert={!isOpen ? "" : undefined}>
          <div className="mx-mobile-sheet__header">
            <span className="mx-mobile-sheet__handle" aria-hidden="true" />
            <div className="mx-mobile-sheet__heading">
              <div>
                <h2>Program Belajar</h2>
                <p>Pilih program sesuai kebutuhan belajarmu</p>
              </div>
              <button
                type="button"
                className="mx-mobile-sheet__close"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup menu Program">
                <X size={19} />
              </button>
            </div>
          </div>

          <div className="mx-mobile-sheet__body">
            {programMenu?.link && programMenu.link !== "#" && (
              <Link
                className="mx-mobile-sheet__item mx-mobile-sheet__item--main"
                to={programMenu.link}
                onClick={() => setIsOpen(false)}>
                <Layers size={18} />
                <span>Lihat Semua Program</span>
                <ChevronRight size={17} />
              </Link>
            )}

            {programMenu?.subMenu?.map((sub) => {
              const Icon = sub.icon ?? BookOpen;
              return (
                <Link
                  key={sub.name}
                  className="mx-mobile-sheet__item"
                  to={sub.link}
                  onClick={() => setIsOpen(false)}>
                  <Icon size={18} />
                  <span>{sub.name}</span>
                  <ChevronRight size={16} />
                </Link>
              );
            })}

            {otherMenus.length > 0 && (
              <>
                <h3 className="mx-mobile-sheet__label">Informasi Lainnya</h3>
                {otherMenus.map((item) => {
                  const Icon = getIcon(item.name);
                  return (
                    <div key={item.name}>
                      {item.link && item.link !== "#" ? (
                        <Link
                          className="mx-mobile-sheet__item"
                          to={item.link}
                          onClick={() => setIsOpen(false)}>
                          <Icon size={18} />
                          <span>{item.name}</span>
                          <ChevronRight size={16} />
                        </Link>
                      ) : (
                        <div className="mx-mobile-sheet__item mx-mobile-sheet__item--heading">
                          <Icon size={18} />
                          <span>{item.name}</span>
                        </div>
                      )}
                      {item.subMenu?.map((sub) => (
                        <Link
                          key={sub.name}
                          className="mx-mobile-sheet__item mx-mobile-sheet__item--sub"
                          to={sub.link}
                          onClick={() => setIsOpen(false)}>
                          <BookOpen size={17} />
                          <span>{sub.name}</span>
                          <ChevronRight size={15} />
                        </Link>
                      ))}
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
