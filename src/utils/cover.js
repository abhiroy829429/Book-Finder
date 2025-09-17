export const coverUrl = (coverId, size = 'M') =>
  coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`
    : `https://placehold.co/200x300?text=No+Cover`

