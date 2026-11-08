import { useEffect, useState } from 'react';
import { placeholderFor } from '../../utils/images';

/** <img> that swaps to a local placeholder if the remote image fails, so nothing ever looks broken. */
export default function SmartImage({ src, alt, category, className = '', ...rest }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  return (
    <img
      src={failed || !src ? placeholderFor(category, alt) : src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
