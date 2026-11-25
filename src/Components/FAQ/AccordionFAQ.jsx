import { useEffect, useRef, useState } from "react";
import { faqDummy } from "../../helper/DummyData/faqDummy";
import "./AccordionFAQ.css";

const Accordion = ({ id, title, content, isOpen, onClick }) => {
  const contentRef = useRef(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    const element = contentRef.current;

    if (!element || !isOpen) return;

    const updateHeight = () => {
      setContentHeight(element.scrollHeight);
    };

    updateHeight();

    window.addEventListener("resize", updateHeight);

    return () => {
      window.removeEventListener("resize", updateHeight);
    };
  }, [isOpen, content]);

  return (
    <div className="accordion-container-faq">
      <button
        id={`faq-button-${id}`}
        type="button"
        className={`accordion-button-faq ${isOpen ? "rotate" : ""}`}
        onClick={onClick}
        aria-expanded={isOpen}
        aria-controls={`faq-content-${id}`}>
        <span>{title}</span>

        <svg
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      <div
        id={`faq-content-${id}`}
        ref={contentRef}
        className="accordion-content"
        role="region"
        aria-labelledby={`faq-button-${id}`}
        aria-hidden={!isOpen}
        style={{
          maxHeight: isOpen ? `${contentHeight}px` : "0px",
        }}>
        <div className="accordion-content-inner">{content}</div>
      </div>
    </div>
  );
};

const AccordionFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(
    faqDummy.length > 0 ? 0 : null,
  );

  const handleAccordionClick = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="main-container-faq">
      <div className="main-wrapper-faq">
        <div className="accordion-title-faq">Frequently Asked Question</div>

        <div className="accordion-wrapper-faq">
          {faqDummy.length > 0 ? (
            faqDummy.map((item, index) => (
              <Accordion
                key={item.id}
                id={item.id}
                title={item.pertanyaan}
                content={item.jawaban}
                isOpen={index === activeIndex}
                onClick={() => handleAccordionClick(index)}
              />
            ))
          ) : (
            <p className="text-center text-gray-600">
              Tidak ada FAQ yang tersedia saat ini.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccordionFAQ;
