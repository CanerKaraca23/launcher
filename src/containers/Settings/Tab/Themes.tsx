import { Image, ScrollView, StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../../states/theme";
import { webStyle } from "../../Legacy/styles";
import "./themes.css";

const layouts = [
  { id: "default", label: "theme_default" },
  { id: "samp-legacy", label: "theme_samp_legacy" },
] as const;
const modes = ["light", "dark"] as const;

export default function Themes() {
  const { t } = useTranslation();
  const { layout, setLayout, themeType, setTheme, theme, isLegacy } =
    useTheme();
  const radioStyle = {
    accentColor: theme.primary,
    color: theme.textPrimary,
    margin: "0 5px 0 0",
    verticalAlign: "middle",
  };
  return (
    <ScrollView
      style={styles.picker}
      contentContainerStyle={[styles.content, isLegacy && styles.legacyContent]}
    >
      <View
        style={styles.layouts}
        role="radiogroup"
        accessibilityLabel={t("theme_layout")}
      >
        {layouts.map(({ id, label }) => (
          <label
            key={id}
            className="theme-choice"
            style={{
              ...choiceStyle,
              borderRadius: isLegacy ? 3 : 6,
              color: theme.textPrimary,
              borderColor:
                layout === id ? theme.primary : theme.itemBackgroundColor,
              backgroundColor: theme.itemBackgroundColor,
            }}
          >
            <Image
              source={{ uri: `themes/${id}-${themeType}.webp` }}
              style={styles.preview}
              resizeMode="cover"
            />
            <span>
              <input
                type="radio"
                name="launcher-layout"
                value={id}
                checked={layout === id}
                style={radioStyle}
                data-initial-focus={layout === id ? "" : undefined}
                onChange={() => {
                  setLayout(id);
                  requestAnimationFrame(() =>
                    document
                      .querySelector<HTMLInputElement>(
                        'input[name="launcher-layout"]:checked'
                      )
                      ?.focus()
                  );
                }}
              />
              {t(label)}
            </span>
          </label>
        ))}
      </View>
      <View
        style={styles.modes}
        role="radiogroup"
        accessibilityLabel={t("theme_color_mode")}
      >
        {modes.map((mode) => (
          <label key={mode} style={{ ...pickerText, color: theme.textPrimary }}>
            <input
              type="radio"
              name="launcher-color-mode"
              value={mode}
              checked={themeType === mode}
              style={radioStyle}
              onChange={() => setTheme(mode)}
            />
            {t(mode === "light" ? "theme_light" : "theme_dark")}
          </label>
        ))}
      </View>
    </ScrollView>
  );
}

const pickerText = {
  font: '600 13px "Segoe UI", sans-serif',
};

const choiceStyle = {
  ...pickerText,
  display: "grid",
  alignContent: "start",
  gap: 5,
  padding: 5,
  border: "2px solid",
  cursor: "pointer",
};

const styles = StyleSheet.create({
  picker: { flex: 1, minHeight: 0 },
  content: { paddingTop: 16, paddingBottom: 8, paddingHorizontal: 14 },
  legacyContent: { paddingTop: 8, paddingHorizontal: 0, paddingBottom: 0 },
  layouts: webStyle({
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 10,
  }),
  preview: {
    width: "100%",
    aspectRatio: 10 / 7,
    backgroundColor: "#81729135",
    borderRadius: 3,
  },
  modes: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    marginTop: 6,
  },
});
