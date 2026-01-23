import css from "./ImageGallery.module.css";
import ImageCard from "../ImageCard/ImageCard";
function ImageGallery({ images, onImageClick }) {
  if (!images || images.length === 0) {
    return null;
  }

  return (
    <ul className={css.imageList}>
      {images.map((image) => (
        <li key={image.id} className={css.imageItem}>
          <ImageCard image={image} onClick={onImageClick} />
        </li>
      ))}
    </ul>
  );
}
export default ImageGallery;
