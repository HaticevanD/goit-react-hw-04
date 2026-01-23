// src/components/ImageModal/ImageModal.jsx

import { useEffect } from "react";
import Modal from "react-modal";
import css from "./ImageModal.module.css";
import { User, Heart, MapPin, Info, FileText } from "lucide-react";

function ImageModal({ isOpen, onRequestClose, image }) {
  if (!image) return null;

  const { urls, alt_description, description, user, likes } = image;

  // ESC tuşunu kendimiz yönetelim (pencere küçültmeyi engellemek için)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape" || event.key === "Esc") {
        event.preventDefault(); // tarayıcının varsayılan ESC davranışını engelle
        event.stopPropagation(); // olayın yayılmasını durdur
        onRequestClose(); // modalı kapat
      }
    };

    // capture phase'de dinle (öncelikli yakalama)
    document.addEventListener("keydown", handleKeyDown, true);

    // temizlik fonksiyonu
    return () => {
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [isOpen, onRequestClose]);

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      appElement={document.getElementById("root")}
      className={css.modalContent}
      overlayClassName={css.modalOverlay}
      closeTimeoutMS={200}
      // React Modal'un kendi ESC dinleyicisini kapatıyoruz
      shouldCloseOnEsc={false}
      shouldCloseOnOverlayClick={true}
    >
      <div className={css.inner}>
        <button
          className={css.closeBtn}
          onClick={onRequestClose}
          aria-label="Modal pencereyi kapat"
        >
          ×
        </button>

        <img
          src={urls?.regular || urls?.full || urls?.small || ""}
          alt={alt_description || description || "Büyük boy resim"}
          className={css.modalImage}
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/800x600?text=Resim+Yüklenemedi";
            e.target.alt = "Resim yüklenemedi";
          }}
        />

        <div className={css.info}>
          {user?.name && (
            <div className={css.infoItem} title="Photographer">
              <User size={18} className={css.infoIcon} />
              <span>{user.name}</span>
            </div>
          )}

          {likes !== undefined && (
            <div className={css.infoItem} title="Likes">
              <Heart size={18} className={css.infoIcon} />
              <span>{likes.toLocaleString()}</span>
            </div>
          )}

          {description && (
            <div className={css.infoItem} title="Description">
              <FileText size={18} className={css.infoIcon} />
              <div className={css.descriptionWrapper}>
                <p className={css.descriptionText}>{description}</p>
              </div>
            </div>
          )}

          {alt_description && description !== alt_description && (
            <div className={css.infoItem} title="Alt text">
              <Info size={18} className={css.infoIcon} />
              <span>{alt_description}</span>
            </div>
          )}

          {user?.location && user.location.trim() && (
            <div className={css.infoItem} title="Location">
              <MapPin size={18} className={css.infoIcon} />
              <span>{user.location}</span>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default ImageModal;
