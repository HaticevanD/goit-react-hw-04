import css from "./ErrorMessage.module.css";

function ErrorMessage() {
  return (
    <div className={css.errorContainer}>
      <p className={css.errorTitle}>Something went wrong</p>
      <p className={css.errorMessage}>{message}</p>
      <p className={css.errorSuggestion}>
        Please try again later or check your search term.
      </p>
    </div>
  );
}
export default ErrorMessage;
