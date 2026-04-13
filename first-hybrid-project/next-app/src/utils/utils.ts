export const toStringSafe = (value: unknown, fallback = ""): string =>
    typeof value === "string" ? value : fallback;