export interface ThemeColors {
  primary: string;
  secondary: string;
  textPrimary: string;
  textSecondary: string;
  textPlaceholder: string;
  itemBackgroundColor: string;
  textInputBackgroundColor: string;
  serverListItemBackgroundColor: string;
}

export const darkThemeColors: ThemeColors = {
  primary: "#897AF1",
  secondary: "#1A1A1E",
  textPrimary: "#FAFAFA",
  textSecondary: "#FFFFFF40",
  textPlaceholder: "#909090",
  itemBackgroundColor: "#222227",
  textInputBackgroundColor: "#16161A",
  serverListItemBackgroundColor: "#303038",
};

export const lightThemeColors: ThemeColors = {
  primary: "#897AF1",
  secondary: "#FFFFFF",
  textPrimary: "#1A1A1E",
  textSecondary: "#1A1A1E80",
  textPlaceholder: "#6D7071",
  itemBackgroundColor: "#F3F6FC",
  textInputBackgroundColor: "#F3F6FC",
  serverListItemBackgroundColor: "#E9ECF2",
};

export const legacyLightColors: ThemeColors = {
  primary: "#1761A3",
  secondary: "#F0F0F0",
  textPrimary: "#181B20",
  textSecondary: "#414A56",
  textPlaceholder: "#586372",
  itemBackgroundColor: "#E5E8ED",
  textInputBackgroundColor: "#FFFFFF",
  serverListItemBackgroundColor: "#EFEFEF",
};

export const legacyDarkColors: ThemeColors = {
  primary: "#245B9A",
  secondary: "#252A31",
  textPrimary: "#F0F3F7",
  textSecondary: "#BFCADA",
  textPlaceholder: "#AAB5C4",
  itemBackgroundColor: "#333C48",
  textInputBackgroundColor: "#191E24",
  serverListItemBackgroundColor: "#282F37",
};
