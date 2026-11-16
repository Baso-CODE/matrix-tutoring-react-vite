import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Menus } from "../../utils";
import NavDescktop from "../NavDescktop/NavDescktop";
import NavMobile from "../NavMobile/NavMobile";
import "./Nav.css";

// Simpan di luar komponen agar tidak dibuat ulang setiap render.
const CS_LIST = [
  { name: "Ms. Dita", phone: "6285817279118" },
  { name: "Ms. Eka", phone: "6287783999349" },
  { name: "Ms. Linda", phone: "6285747281466" },
  { name: "Ms. Syifa", phone: "628131971916" },
];

export default function Nav() {
  const navRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentCsIndex, setCurrentCsIndex] = useState(0);

  // Mempertahankan rotasi CS yang sudah ada.
  useEffect(() => {
    try {
      const saved = localStorage.getItem("matrix_cs_rotation_index");
      const parsed = saved === null ? -1 : Number.parseInt(saved, 10);
      const next = Number.isFinite(parsed) ? (parsed + 1) % CS_LIST.length : 0;

      setCurrentCsIndex(next);
      localStorage.setItem("matrix_cs_rotation_index", String(next));
    } catch {
      setCurrentCsIndex(0);
    }
  }, []);

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const element = navRef.current;
    if (!element) return;

    const updateHeight = () => {
      document.documentElement.style.setProperty(
        "--navbar-height",
        `${element.offsetHeight}px`,
      );
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const handleConsultationClick = () => {
    const active = CS_LIST[currentCsIndex];
    const message = `Halo ${active.name} https://apps.bimbelmatrix.com/, saya ingin tanya program belajar untuk\n\nKelas : \nMapel : \nKurikulum : \nWilayah : `;
    const url = `https://api.whatsapp.com/send?phone=${active.phone}&text=${encodeURIComponent(message)}`;
    const next = (currentCsIndex + 1) % CS_LIST.length;

    try {
      localStorage.setItem("matrix_cs_rotation_index", String(next));
    } catch {
      // Navigasi WhatsApp tetap berjalan jika penyimpanan browser dibatasi.
    }
    setCurrentCsIndex(next);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Desktop & mobile header tetap ada di atas. */}
      <nav aria-label="Navigasi atas Matrix Tutoring">
        <div
          ref={navRef}
          className={`header-container ${isScrolled ? "scrolled" : ""}`}>
          <div className="nav-container">
            <div className="logo-container">
              <Link to="/" aria-label="Kembali ke beranda Matrix Tutoring">
                <img
                  loading="eager"
                  src="/images/logo-matrix-tutoring-putih.png"
                  alt="Matrix Tutoring"
                  className="logo-nav"
                />
              </Link>
            </div>

            <ul className="desktop-menu">
              {Menus.map((menu) => (
                <NavDescktop menu={menu} key={menu.name} />
              ))}
            </ul>

            <div className="auth-menu">
              <button
                type="button"
                onClick={handleConsultationClick}
                className="button-no_icon">
                Konsultasi
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Diletakkan di luar header yang punya backdrop-filter / stacking context. */}
      <NavMobile Menus={Menus} />
    </>
  );
}
