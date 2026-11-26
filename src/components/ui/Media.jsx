import "../../styles/components/media.css";
import { useState } from "react";

export default function Media({ src, alt, className = "", children }) {
  const [failedSrc, setFailedSrc] = useState(null);
  return (
    <div className={`media ${className}`}>
      {src && failedSrc !== src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailedSrc(src)}
        />
      ) : (
        children
      )}
    </div>
  );
}
