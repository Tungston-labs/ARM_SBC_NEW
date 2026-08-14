export const formatApiError = (error, fallback = "Something went wrong.") => {
  if (!error) return fallback;
  if (typeof error === "string") {
    if (error.includes("<!DOCTYPE html") || error.includes("<html")) {
      return "Server error. Please check the backend console for the traceback.";
    }
    return error;
  }

  if (Array.isArray(error)) {
    return error.join(" ");
  }

  if (typeof error === "object") {
    if (error.detail) return formatApiError(error.detail, fallback);
    if (error.error) return formatApiError(error.error, fallback);
    if (error.message) return formatApiError(error.message, fallback);
    if (error.non_field_errors) return formatApiError(error.non_field_errors, fallback);

    return Object.entries(error)
      .map(([field, messages]) => {
        const label = field.replaceAll("_", " ");
        return `${label}: ${formatApiError(messages, fallback)}`;
      })
      .join(" ");
  }

  return fallback;
};
