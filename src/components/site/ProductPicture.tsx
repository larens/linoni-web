import React from 'react';

type ProductPictureProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
};

// 产品截图统一走 WebP 优先、PNG 兜底。
const ProductPicture: React.FC<ProductPictureProps> = ({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
}) => {
  const webp = src.endsWith('.png') ? src.replace(/\.png$/, '.webp') : null;

  return (
    <picture>
      {webp && <source srcSet={webp} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className={className}
      />
    </picture>
  );
};

export default ProductPicture;
