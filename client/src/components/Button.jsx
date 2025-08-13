export default function Button({ children, variant = "solid", ...props }) {
  const base = "px-4 py-2 rounded-lg font-medium transition";
  const styles = {
    solid: "bg-teal text-white hover:opacity-90",
    outline: "border border-teal text-teal hover:bg-teal/10",
  };
  return (
    <button className={`${base} ${styles[variant]}`} {...props}>
      {children}
    </button>
  );
}
