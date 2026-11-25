import { Clock, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import "./HeroSectionContactUs.css";

const STORAGE_KEY = "matrix_contact_page_rotation_index";

const consultationContacts = [
  {
    id: "cs-1",
    name: "Ms. Eka",
    phone: "0877 8399 9349",
    whatsapp: "6287783999349",
  },
  {
    id: "cs-2",
    name: "Ms. Dita",
    phone: "0858 1727 9118",
    whatsapp: "6285817279118",
  },
  {
    id: "cs-3",
    name: "Ms. Linda",
    phone: "0857 4728 1466",
    whatsapp: "6285747281466",
  },
  {
    id: "cs-4",
    name: "Ms. Syifa",
    phone: "0813 1971 916",
    whatsapp: "628131971916",
  },
];

const getWhatsAppLink = (contact) => {
  const message = `Halo ${contact.name}, saya tertarik dengan program Matrix Tutoring. Saya melihatnya di website https://apps.bimbelmatrix.com/

Saya ingin berkonsultasi terkait program belajar untuk:

Kelas :
Mapel :
Kurikulum :
Wilayah : `;

  return `https://api.whatsapp.com/send?phone=${contact.whatsapp}&text=${encodeURIComponent(message)}`;
};

const rotateContacts = (contacts, index) => {
  if (index === 0) return [...contacts];

  return [...contacts.slice(-index), ...contacts.slice(0, -index)];
};

const HeroSectionContactUs = () => {
  const [contacts, setContacts] = useState(consultationContacts);

  const hasInitialized = useRef(false);

  useEffect(() => {
    // Mencegah rotasi dua kali akibat React StrictMode.
    if (hasInitialized.current) return;

    hasInitialized.current = true;

    const totalContacts = consultationContacts.length;

    let currentIndex = 0;

    try {
      const savedIndex = localStorage.getItem(STORAGE_KEY);

      if (savedIndex !== null) {
        const parsedIndex = Number(savedIndex);

        if (
          Number.isInteger(parsedIndex) &&
          parsedIndex >= 0 &&
          parsedIndex < totalContacts
        ) {
          currentIndex = parsedIndex;
        }
      }

      const nextIndex = (currentIndex + 1) % totalContacts;

      localStorage.setItem(STORAGE_KEY, nextIndex.toString());
    } catch {
      // Gunakan urutan default jika localStorage tidak tersedia.
    }

    setContacts(rotateContacts(consultationContacts, currentIndex));
  }, []);

  return (
    <div className="hero-section-contactus">
      <div className="container">
        {/* JUDUL UTAMA */}
        <h1 className="hero-title-contact-us">Hubungi Kami</h1>

        {/* BREADCRUMB */}
        <p className="hero-subtitle-contact-us">
          Home / <span className="hero-subtitle-highlight">Contact Us</span>
        </p>

        {/* INFORMATION CARDS */}
        <div className="info-cards-container">
          {/* CUSTOMER SERVICE */}
          <div className="contact-card">
            <div className="card-header">
              <Phone size={28} />
              <h3>Customer Service</h3>
            </div>

            <ul className="contact-list">
              {contacts.map((contact) => (
                <li key={contact.id}>
                  <span className="contact-name">{contact.name}:</span>

                  <a
                    href={getWhatsAppLink(contact)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                    aria-label={`Hubungi ${contact.name} melalui WhatsApp`}>
                    {contact.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* WAKTU KUNJUNG */}
          <div className="contact-card">
            <div className="card-header">
              <Clock size={28} />
              <h3>Waktu Kunjung</h3>
            </div>

            <ul className="contact-list">
              <li>Senin s.d Jumat: 10.00 – 16.00 WIB</li>
              <li>Sabtu: 10.00 – 12.00 WIB</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSectionContactUs;
