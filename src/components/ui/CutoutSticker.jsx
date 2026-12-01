import { motion } from 'framer-motion';

export default function CutoutSticker({
  src,
  alt,
  className = '',
  floatOffset = 6,
  tilt = 1.2,
}) {
  return (
    <motion.img
      src={src}
      alt={alt}
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{
        opacity: 1,
        y: [0, -floatOffset, 0],
        scale: 1,
      }}
      transition={{
        opacity: { duration: 0.35, ease: 'easeOut' },
        scale: { duration: 0.35, ease: 'easeOut' },
        y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
      }}
      whileHover={{ scale: 1.03, rotate: tilt, y: -4 }}
      className={`bg-transparent border-0 shadow-none object-contain select-none ${className}`}
      style={{
        filter: 'drop-shadow(0 14px 26px rgba(0, 0, 0, 0.38))',
      }}
    />
  );
}
