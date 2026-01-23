import css from "./ImageCard.module.css";

function ImageCard({ image, onClick }) {
  if (!image?.urls?.small?.trim()) {
    return null;
  }

  return (
    <div className={css.imageCard} onClick={() => onClick(image)}>
      <img
        className={css.image}
        src={image.urls.small}
        alt={image.alt_description || image.description || "Image"}
        loading="lazy"
      />
    </div>
  );
}

export default ImageCard;
