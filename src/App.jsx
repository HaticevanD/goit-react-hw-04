import { useState } from "react";
import axios from "axios";
import "./App.css";
import SearchBar from "./components/SearchBar/SearchBar";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import Loader from "./components/Loader/Loader";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn";
import toast from "react-hot-toast";
import ImageModal from "./components/ImageModal/ImageModal";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedImage, setSelectedImage] = useState(null);
  const [noResults, setNoResults] = useState(false);

  const fetchImages = async (query, pageNum) => {
    setLoading(true);
    setNoResults(false); // reset

    try {
      const response = await axios.get(
        "https://api.unsplash.com/search/photos",
        {
          params: {
            query: query,
            page: pageNum,
            per_page: 12,
          },
          headers: {
            Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_ACCESS_KEY}`,
          },
        },
      );

      const newResults = response.data.results || [];

      setImages((prev) =>
        pageNum === 1 ? newResults : [...prev, ...newResults],
      );

      const totalPages = response.data.total_pages || 1;
      setHasMore(pageNum < totalPages && newResults.length > 0);

      // ← EKLE: boş sonuç kontrolü
      if (pageNum === 1 && newResults.length === 0) {
        setNoResults(true);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setError(
        "Failed to load images. Please check your API key or internet connection.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    if (!query.trim()) {
      toast.error("Please enter a query!");
      return;
    }

    setSearchQuery(query);
    setPage(1);
    setHasMore(false);
    setLoading(true);
    setError(null);
    setImages([]);

    await fetchImages(query, 1);
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    setLoading(true);
    fetchImages(searchQuery, nextPage);
  };

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  return (
    <div className="appContainer">
      <SearchBar onSubmit={handleSearch} />

      <main className="main">
        {loading && images.length === 0 && <Loader />}

        {error && <ErrorMessage message={error} />}

        {noResults && !loading && !error && (
          <div className="noResultsMessage">
            <p>No images found for "{searchQuery}"</p>
            <p>Try different keywords or check your spelling.</p>
          </div>
        )}

        {!error && (
          <ImageGallery images={images} onImageClick={handleImageClick} />
        )}

        {images.length > 0 && !error && (
          <div className="loadMoreSection">
            {loading && <Loader />}

            {hasMore && !loading && (
              <LoadMoreBtn onClick={handleLoadMore} disabled={loading} />
            )}
          </div>
        )}
      </main>
      <ImageModal
        isOpen={!!selectedImage}
        onRequestClose={() => setSelectedImage(null)}
        image={selectedImage}
      />
    </div>
  );
}

export default App;
