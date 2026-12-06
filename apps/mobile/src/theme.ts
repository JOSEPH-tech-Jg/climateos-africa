export const colors = {
  bg: "#0B0714",
  surface: "#171023",
  surfaceAlt: "#20162f",
  text: "#F7F4EE",
  muted: "#B7ADCB",
  accent: "#E9C46A",
  accentSoft: "rgba(233,196,106,0.16)",
  sky: "#7FD1C8",
  danger: "#FF7A6B",
  ok: "#7BD88F",
  border: "rgba(255,255,255,0.12)",
};

export const radius = { sm: 10, md: 16, lg: 24 };

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };

export const text = {
  title: { fontSize: 26, fontWeight: "800" as const, color: colors.text },
  h2: { fontSize: 18, fontWeight: "700" as const, color: colors.text },
  body: { fontSize: 14, color: colors.text },
  muted: { fontSize: 13, color: colors.muted },
  small: { fontSize: 11, color: colors.muted },
};
