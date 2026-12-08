import { useEffect, useId, useRef, useState } from "react";
import { FiX, FiZoomIn } from "react-icons/fi";
import { A11y, Scrollbar } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/scrollbar";

import background from "../../assets/bg-gallery.jpg";
import "./GaleriKegiatanBelajar.css";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

import "./GaleriKegiatanBelajar.css";

const dummyData = [
  {
    id: 1,
    title: "Gallery",
    images: [
      {
        id: 1,
        src: "/images/gallery-belajar/kak-siti-dengan-arjuna.webp",
        caption: "Kak Siti dengan Siswa Arjuna",
        tag: "Mengaji",
      },
      {
        id: 2,
        src: "/images/gallery-belajar/kak-rofiah-dengan-siswa.webp",
        caption: "Kak Rofiah dengan Siswa Kayyisa",
        tag: "Bahasa Inggris",
      },
      {
        id: 3,
        src: "/images/gallery-belajar/kak-qosiratun-dengan-siswa-gibran.webp",
        caption: "Kak Qosiratun dengan siswa Gibran",
        tag: "Matematika",
      },
      {
        id: 4,
        src: "/images/gallery-belajar/kak-nurshabah-dengan-siswa-firdausi.webp",
        caption: "Kak Nurshabah dengan siswa Firdausi",
        tag: "Online",
      },
    ],
  },
  {
    id: 2,
    title: "Gallery",
    images: [
      {
        id: 1,
        src: "/images/gallery-belajar/kak-nofiasih-dengan-siswa-rania.webp",
        caption: "Kak Nofiasih dengan siswa Rania",
        tag: "Mengaji",
      },
      {
        id: 2,
        src: "/images/gallery-belajar/kak-restu-dengan-siswa-raidewa.webp",
        caption: "Kak Restu dengan siswa Raidewa",
        tag: "Bahasa",
      },
      {
        id: 3,
        src: "/images/gallery-belajar/kak-elly-dengan-siswa-aby.webp",
        caption: "Kak Elly dengan siswa Aby",
        tag: "Calistung",
      },
      {
        id: 4,
        src: "/images/gallery-belajar/kak-siti-dengan-siswa-abdillah.webp",
        caption: "Kak Siti dengan siswa Abdillah",
        tag: "Calistung",
      },
    ],
  },
  {
    id: 3,
    title: "Gallery",
    images: [
      {
        id: 1,
        src: "/images/gallery-belajar/kak-laela-dengan-siswa-rasen.webp",
        caption: "Kak Laela dengan Siswa Rasen",
        tag: "Calistung",
      },
      {
        id: 2,
        src: "/images/gallery-belajar/kak-baiquni-dengan-siswa-christian-richardo.webp",
        caption: "Kak Baiquni dengan siswa Christian Richardo",
        tag: "Bahasa Inggris",
      },
      {
        id: 3,
        src: "/images/gallery-belajar/kak-melinda-dengan-siswa-josephine.webp",
        caption: "Kak Melindah dengan Siswa Josephine",
        tag: "SMA",
      },
      {
        id: 4,
        src: "/images/gallery-belajar/kak-agustina-dengan-siswa-zahwa.webp",
        caption: "Kak Agustina dengan Siswa Zahwa",
        tag: "SMP",
      },
    ],
  },
  {
    id: 4,
    title: "Gallery",
    images: [
      {
        id: 1,
        src: "/images/gallery-belajar/kak-yola-dengan-siswa-abif.webp",
        caption: "Kak Yola dengan Siswa Abif",
        tag: "SD",
      },
      {
        id: 2,
        src: "/images/gallery-belajar/kak-prafita-dengan-siswa-kimora.webp",
        caption: "Kak Prafita dengan Siswa Kimora",
        tag: "SD",
      },
      {
        id: 3,
        src: "/images/gallery-belajar/kak-yusuf-dengan-siswa-kicky.webp",
        caption: "Kak Yusuf dengan Siswa Kicky",
        tag: "SD",
      },
      {
        id: 4,
        src: "/images/gallery-belajar/kak-baiquni-dengan-siswa-nabil.webp",
        caption: "Kak Baiquni dengan Siswa Nabil",
        tag: "SD",
      },
    ],
  },
  {
    id: 5,
    title: "Gallery",
    images: [
      {
        id: 1,
        src: "/images/gallery-belajar/kak-wyda-dengan-siswa-mandala.webp",
        caption: "Kak Wyda dengan Siswa Mandala",
        tag: "SMP",
      },
      {
        id: 2,
        src: "/images/gallery-belajar/kak-putri-dengan-siswa-ignasia.webp",
        caption: "Kak Putri dengan Siswa Ignasia",
        tag: "SMP",
      },
      {
        id: 3,
        src: "/images/gallery-belajar/kak-malihah-dengan-siswa-daevin.webp",
        caption: "Kak Malihah dengan Siswa Daevin",
        tag: "SMP",
      },
      {
        id: 4,
        src: "/images/gallery-belajar/kak-dilviva-dengan-siswa-nabila.webp",
        caption: "Kak Dilviva dengan Siswa Nabila",
        tag: "SMA",
      },
    ],
  },
  {
    id: 6,
    title: "Gallery",
    images: [
      {
        id: 1,
        src: "/images/gallery-belajar/kak-kurniawan-dengan-siswa-bryan.webp",
        caption: "Kak Kurniawan dengan Siswa Bryan",
        tag: "SMA",
      },
      {
        id: 2,
        src: "/images/gallery-belajar/kak-annahal-dengan-siswa-zahra.webp",
        caption: "Kak Annahal dengan Siswa Zahra",
        tag: "SMA",
      },
      {
        id: 3,
        src: "/images/gallery-belajar/kak-andri-dengan-siswa-faqih.webp",
        caption: "Kak Andri dengan Siswa Faqih",
        tag: "Kedinasan",
      },
      {
        id: 4,
        src: "/images/gallery-belajar/kak-fenny-dengan-siswa-zia.webp",
        caption: "Kak Fenny dengan Siswa Zia",
        tag: "Komputer",
      },
    ],
  },
];

const GaleriKegiatanBelajar = ({ location }) => {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const dialogId = useId();

  const pointerRef = useRef({
    x: 0,
    y: 0,
    moved: false,
  });

  const [selectedImage, setSelectedImage] = useState(null);

  const isModalOpen = selectedImage !== null;

  /* =======================================================
     DYNAMIC IMAGE ALT TEXT
  ======================================================= */

  const getImageAlt = (image) => {
    return `${image.caption} - Matrix Tutoring ${
      location?.trim() ? `di ${location.trim()}` : "di Indonesia"
    }`;
  };

  /* =======================================================
     GALLERY LIGHTBOX HANDLER
  ======================================================= */

  const openGallery = (image, trigger) => {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    triggerRef.current = trigger;

    setSelectedImage(image);

    dialog.showModal();
  };

  const closeGallery = () => {
    dialogRef.current?.close();
  };

  const handleDialogClose = () => {
    setSelectedImage(null);

    triggerRef.current?.focus({
      preventScroll: true,
    });
  };

  /* =======================================================
     BACKGROUND SCROLL LOCK
  ======================================================= */

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen]);

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <>
      <section className="container-all galeri-kegiatan-section">
        <div className="galeri-container">
          {/* =============================================
              SECTION HEADER
          ============================================== */}

          <h2 className="main-title-galeri-belajar">Galeri Kegiatan Belajar</h2>

          {/* =============================================
              GALLERY SWIPER
          ============================================== */}

          <Swiper
            modules={[Scrollbar, A11y]}
            spaceBetween={30}
            slidesPerView={1}
            centeredSlides={false}
            loop={dummyData.length > 3}
            autoHeight={false}
            watchOverflow={true}
            preventClicks={true}
            preventClicksPropagation={true}
            grabCursor={true}
            scrollbar={{
              draggable: true,
              hide: false,
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 12,
              },
              768: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="galeri-kegiatan-swiper">
            {dummyData.map((card) => (
              <SwiperSlide key={card.id} className="galeri-kegiatan-slide">
                {/* =======================================
                    LIQUID GLASS GALLERY CARD
                ======================================== */}

                <div
                  className="galeri-card"
                  style={{
                    backgroundImage: `url(${background})`,
                  }}>
                  {/* GLASS OVERLAY */}

                  <div className="galeri-glass-overlay" aria-hidden="true" />

                  {/* SHOOTING STAR */}

                  <img
                    src="/images/shooting-star.webp"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="star-icon"
                  />

                  {/* GALLERY TITLE */}

                  <div className="card-title-container">
                    <h3 className="card-title-galeri-kegiatan">{card.title}</h3>
                  </div>

                  {/* =====================================
                      GALLERY IMAGE GRID 2 X 2
                  ====================================== */}

                  <div className="card-grid">
                    {card.images.map((image) => (
                      <div key={image.id} className="image-item">
                        {/* ===============================
                            INDIVIDUAL CLICKABLE IMAGE
                        ================================ */}

                        <button
                          type="button"
                          className="image-box"
                          aria-label={`Perbesar foto ${image.caption}`}
                          aria-haspopup="dialog"
                          aria-controls={dialogId}
                          onPointerDown={(event) => {
                            pointerRef.current = {
                              x: event.clientX,
                              y: event.clientY,
                              moved: false,
                            };
                          }}
                          onPointerMove={(event) => {
                            const distance = Math.hypot(
                              event.clientX - pointerRef.current.x,
                              event.clientY - pointerRef.current.y,
                            );

                            if (distance > 8) {
                              pointerRef.current.moved = true;
                            }
                          }}
                          onPointerCancel={() => {
                            pointerRef.current.moved = true;
                          }}
                          onClick={(event) => {
                            if (event.defaultPrevented) return;

                            // Mencegah popup terbuka saat swipe.
                            if (
                              event.detail !== 0 &&
                              pointerRef.current.moved
                            ) {
                              return;
                            }

                            openGallery(image, event.currentTarget);
                          }}>
                          {/* GALLERY IMAGE */}

                          <img
                            src={image.src}
                            alt={getImageAlt(image)}
                            className="image-galeri-kegiatan"
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                          />

                          {/* IMAGE OVERLAY */}

                          <span
                            className="galeri-image-overlay"
                            aria-hidden="true"
                          />

                          {/* SUBJECT TAG */}

                          {image.tag && (
                            <span className="image-tag">{image.tag}</span>
                          )}

                          {/* ZOOM INDICATOR */}

                          <span
                            className="galeri-image-zoom"
                            aria-hidden="true">
                            <FiZoomIn />
                          </span>
                        </button>

                        {/* IMAGE CAPTION */}

                        <p className="image-caption-galeri-kegiatan">
                          {image.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* =============================================
              GALLERY INSTRUCTION
          ============================================== */}

          {dummyData.length > 0 && (
            <div className="galeri-kegiatan-instruction">
              <FiZoomIn aria-hidden="true" />

              <span>Klik gambar untuk memperbesar</span>
            </div>
          )}
        </div>
      </section>

      {/* ===================================================
          GALLERY LIQUID GLASS LIGHTBOX
      ==================================================== */}

      <dialog
        ref={dialogRef}
        id={dialogId}
        className="galeri-kegiatan-dialog"
        aria-label={
          selectedImage
            ? `Foto kegiatan belajar ${selectedImage.caption}`
            : "Galeri Kegiatan Belajar Matrix Tutoring"
        }
        onClose={handleDialogClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeGallery();
          }
        }}>
        <div className="galeri-kegiatan-dialog-content">
          {/* ===============================================
              POPUP HEADER
          ================================================ */}

          <div className="galeri-kegiatan-dialog-header">
            <div className="galeri-kegiatan-dialog-title">
              <h3>Galeri Kegiatan Belajar</h3>

              <p>Matrix Tutoring</p>

              {selectedImage?.tag && (
                <span className="galeri-kegiatan-dialog-tag">
                  {selectedImage.tag}
                </span>
              )}
            </div>

            {/* CLOSE BUTTON */}

            <button
              type="button"
              className="galeri-kegiatan-dialog-close"
              aria-label="Tutup foto kegiatan belajar"
              onClick={closeGallery}>
              <FiX aria-hidden="true" />
            </button>
          </div>

          {/* ===============================================
              FULL SIZE GALLERY IMAGE
          ================================================ */}

          {selectedImage && (
            <>
              <div className="galeri-kegiatan-dialog-image-wrapper">
                <img
                  src={selectedImage.src}
                  alt={getImageAlt(selectedImage)}
                  className="galeri-kegiatan-dialog-image"
                  loading="eager"
                  decoding="async"
                />
              </div>

              {/* IMAGE CAPTION */}

              <div className="galeri-kegiatan-dialog-caption">
                <p>{selectedImage.caption}</p>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
};

export default GaleriKegiatanBelajar;
