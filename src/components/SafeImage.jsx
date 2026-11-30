// <img> that turns into a striped placeholder showing the file name if the image is missing
// (the same idea as the placeholders in js/main.js)
function SafeImage({ src, alt = '', className = '', onClick }) {
  const [broken, setBroken] = useState(!src);
  useEffect(() => { setBroken(!src); }, [src]);

  if (broken) {
    return (
      <div className={`ph ${className}`} role="img" aria-label={alt || 'Image not added yet'}>
        <span aria-hidden="true">📷</span>
        <code>{src || 'image not added yet'}</code>
      </div>
    );
  }
  return <img className={className} src={src} alt={alt} loading="lazy" onClick={onClick} onError={() => setBroken(true)} />;
}
