export default function Notice({ children, variant = "success" }) {
  if (!children) return null;
  return <p className={`notice ${variant}`} role={variant === "error" ? "alert" : "status"}>{children}</p>;
}
