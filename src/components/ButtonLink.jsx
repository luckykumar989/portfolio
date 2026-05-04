function ButtonLink({ href, children, variant = "primary" }) {
  const baseClassName =
    "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-medium transition-colors duration-200";
  const variantClassName =
    variant === "secondary"
      ? "border border-stone-300 bg-white text-stone-900 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
      : "bg-stone-900 text-white hover:bg-stone-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-300";

  return (
    <a
      href={href}
      className={`${baseClassName} ${variantClassName}`}
      target={href.startsWith("#") ? "_self" : "_blank"}
      rel="noreferrer"
    >
      {children}
    </a>
  );
}

export default ButtonLink;
