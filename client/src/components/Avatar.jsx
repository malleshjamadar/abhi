export const Avatar = ({ src, alt, size = "md" }) => {
  const sizes = {
    sm: "h-9 w-9",
    md: "h-11 w-11",
    lg: "h-14 w-14"
  };

  return <img src={src} alt={alt} className={`${sizes[size]} rounded-full object-cover`} />;
};
