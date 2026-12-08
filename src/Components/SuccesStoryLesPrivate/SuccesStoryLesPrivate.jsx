import { useEffect, useId, useRef, useState } from "react";
import { FiPause, FiPlay, FiX, FiZoomIn } from "react-icons/fi";

import { A11y, Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { successStoryDummy } from "../../helper/DummyData/successStory.data";

import "./SuccessStoryLesPrivate.css";

/* =========================================================
   SUCCESS STORY COMPONENT
========================================================= */

const SuccessStoryLesPrivate = ({ location }) => {
  const swiperRef = useRef(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  const dialogId = useId();

  const pointerRef = useRef({
    x: 0,
    y: 0,
    moved: false,
  });

  const [selectedStory, setSelectedStory] = useState(null);

  const [isPaused, setIsPaused] = useState(false);

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;

    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const isModalOpen = selectedStory !== null;

  const totalItems = successStoryDummy.length;

  /* =======================================================
     REDUCED MOTION
  ======================================================= */

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleChange = (event) => {
      setReducedMotion(event.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);

      return () => {
        mediaQuery.removeEventListener("change", handleChange);
      };
    }

    mediaQuery.addListener(handleChange);

    return () => {
      mediaQuery.removeListener(handleChange);
    };
  }, []);

  /* =======================================================
     LIGHTBOX HANDLER
  ======================================================= */

  const openStory = (story, trigger) => {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    triggerRef.current = trigger;

    swiperRef.current?.autoplay?.stop();

    setSelectedStory(story);

    dialog.showModal();
  };

  const closeStory = () => {
    dialogRef.current?.close();
  };

  const handleDialogClose = () => {
    setSelectedStory(null);

    triggerRef.current?.focus({
      preventScroll: true,
    });
  };

  /* =======================================================
     AUTOPLAY CONTROL
  ======================================================= */

  useEffect(() => {
    const swiper = swiperRef.current;

    if (!swiper || swiper.destroyed) return;

    if (isModalOpen || isPaused || reducedMotion || totalItems <= 1) {
      swiper.autoplay?.stop();
    } else if (!swiper.autoplay?.running) {
      swiper.autoplay?.start();
    }
  }, [isModalOpen, isPaused, reducedMotion, totalItems]);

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
     IMAGE ALT TEXT
  ======================================================= */

  const getImageAlt = (story) => {
    return `Success Story siswa ${
      story.name || "Matrix Tutoring"
    } - Matrix Tutoring ${
      location?.trim() ? `di ${location.trim()}` : "Indonesia"
    }`;
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <>
      <section className="container-all success-story-section">
        <div className="success-story-container">
          {/* =============================================
              SECTION HEADER
          ============================================== */}

          <h2>Success Story</h2>

          <p className="success-story-description">
            Tim kami telah membantu siswa diterima di berbagai universitas
            berikut:
          </p>

          {/* =============================================
              SUCCESS STORY SWIPER
          ============================================== */}

          {totalItems > 0 && (
            <div className="success-story-glass-wrapper">
              <Swiper
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;

                  if (
                    reducedMotion ||
                    isPaused ||
                    isModalOpen ||
                    totalItems <= 1
                  ) {
                    swiper.autoplay?.stop();
                  }
                }}
                modules={[Autoplay, Pagination, A11y]}
                slidesPerView={2}
                spaceBetween={10}
                speed={reducedMotion ? 0 : 550}
                rewind={totalItems > 1}
                watchOverflow={true}
                preventClicks={true}
                preventClicksPropagation={true}
                grabCursor={true}
                pagination={{
                  clickable: true,
                  dynamicBullets: true,
                  dynamicMainBullets: 3,
                }}
                autoplay={{
                  delay: 2800,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                breakpoints={{
                  0: {
                    slidesPerView: 2,
                    spaceBetween: 10,
                  },
                  480: {
                    slidesPerView: 2,
                    spaceBetween: 12,
                  },
                  768: {
                    slidesPerView: 2,
                    spaceBetween: 18,
                  },
                  1025: {
                    slidesPerView: 3,
                    spaceBetween: 22,
                  },
                }}
                className="success-story-swiper">
                {successStoryDummy.map((data, index) => (
                  <SwiperSlide
                    key={data.id ?? index}
                    className="success-story-slide">
                    {/* =====================================
                        CLICKABLE LIQUID GLASS CARD
                    ====================================== */}

                    <button
                      type="button"
                      className="success-story-item"
                      aria-label={`Perbesar Success Story ${
                        data.name || `siswa ${index + 1}`
                      }`}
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

                        // Mencegah popup terbuka ketika swipe.
                        if (event.detail !== 0 && pointerRef.current.moved) {
                          return;
                        }

                        openStory(data, event.currentTarget);
                      }}>
                      <div className="success-story-image-wrapper">
                        <img
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          src={data.link_image}
                          alt={getImageAlt(data)}
                        />
                      </div>

                      {/* ZOOM INDICATOR */}

                      <span className="success-story-zoom" aria-hidden="true">
                        <FiZoomIn />
                      </span>
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}

          {/* =============================================
              EMPTY STATE
          ============================================== */}

          {totalItems === 0 && (
            <p className="success-story-empty">
              Belum ada Success Story yang tersedia.
            </p>
          )}

          {/* =============================================
              CAROUSEL CONTROLS
          ============================================== */}

          {totalItems > 0 && (
            <div className="success-story-controls">
              <div className="success-story-instruction">
                <FiZoomIn aria-hidden="true" />

                <span>Klik gambar untuk memperbesar</span>
              </div>

              {totalItems > 1 && !reducedMotion && (
                <button
                  type="button"
                  className="success-story-autoplay-button"
                  aria-label={
                    isPaused
                      ? "Jalankan autoplay Success Story"
                      : "Jeda autoplay Success Story"
                  }
                  onClick={() => {
                    setIsPaused((previous) => !previous);
                  }}>
                  {isPaused ? (
                    <FiPlay aria-hidden="true" />
                  ) : (
                    <FiPause aria-hidden="true" />
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ===================================================
          SUCCESS STORY LIQUID GLASS LIGHTBOX
      ==================================================== */}

      <dialog
        ref={dialogRef}
        id={dialogId}
        className="success-story-dialog"
        aria-label={`Success Story ${selectedStory?.name || "Matrix Tutoring"}`}
        onClose={handleDialogClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeStory();
          }
        }}>
        <div className="success-story-dialog-content">
          {/* ===============================================
              POPUP HEADER
          ================================================ */}

          <div className="success-story-dialog-header">
            <div className="success-story-dialog-title">
              <h3>Success Story</h3>

              <p>{selectedStory?.name || "Matrix Tutoring"}</p>
            </div>

            <button
              type="button"
              className="success-story-dialog-close"
              onClick={closeStory}
              aria-label="Tutup Success Story">
              <FiX aria-hidden="true" />
            </button>
          </div>

          {/* ===============================================
              FULL SIZE IMAGE
          ================================================ */}

          {selectedStory && (
            <div className="success-story-dialog-image-wrapper">
              <img
                src={selectedStory.link_image}
                alt={getImageAlt(selectedStory)}
                loading="eager"
                decoding="async"
                className="success-story-dialog-image"
              />
            </div>
          )}
        </div>
      </dialog>
    </>
  );
};

export default SuccessStoryLesPrivate;
