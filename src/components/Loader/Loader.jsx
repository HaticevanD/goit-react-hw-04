import css from "./Loader.module.css";
import { ThreeDots } from "react-loader-spinner";

function Loader() {
  return (
    <div className={css.loaderContainer}>
      <ThreeDots
        visible={true}
        height="80"
        width="80"
        color="#4fa94d"
        radius="9"
        ariaLabel="three-dots-loading"
      />
      <p className={css.loaderText}>Loading images...</p>
    </div>
  );
}

export default Loader;
