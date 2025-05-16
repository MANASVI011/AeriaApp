export const COLORS = {
  primary: "#6C63FF",
  secondary: "#FF6584",
  tertiary: "#38CFBD",

  white: "#FFFFFF",
  black: "#000000",

  gray10: "#F5F5F5",
  gray20: "#E0E0E0",
  gray30: "#BDBDBD",
  gray40: "#9E9E9E",
  gray50: "#757575",
  gray60: "#616161",
  gray70: "#424242",
  gray80: "#212121",

  success: "#4CAF50",
  error: "#F44336",
  warning: "#FFC107",
  info: "#2196F3",
}

export const SIZES = {
  // Global sizes
  base: 8,
  font: 14,
  radius: 12,
  padding: 24,
  margin: 20,

  // Font sizes
  largeTitle: 40,
  h1: 30,
  h2: 22,
  h3: 18,
  h4: 16,
  h5: 14,
  body1: 30,
  body2: 22,
  body3: 16,
  body4: 14,
  body5: 12,
}

export const FONTS = {
  largeTitle: { fontSize: SIZES.largeTitle, fontWeight: "bold" },
  h1: { fontSize: SIZES.h1, fontWeight: "bold" },
  h2: { fontSize: SIZES.h2, fontWeight: "bold" },
  h3: { fontSize: SIZES.h3, fontWeight: "bold" },
  h4: { fontSize: SIZES.h4, fontWeight: "bold" },
  h5: { fontSize: SIZES.h5, fontWeight: "bold" },
  body1: { fontSize: SIZES.body1 },
  body2: { fontSize: SIZES.body2 },
  body3: { fontSize: SIZES.body3 },
  body4: { fontSize: SIZES.body4 },
  body5: { fontSize: SIZES.body5 },
}

const appTheme = { COLORS, SIZES, FONTS }

export default appTheme
