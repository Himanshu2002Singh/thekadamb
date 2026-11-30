/** Joins the truthy class names: cx("btn", active && "active"). */
export const cx = (...names: Array<string | false | null | undefined>) => names.filter(Boolean).join(" ");
