import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from "react-native"
import { COLORS, FONTS } from "../constants/theme"

const CustomButton = ({
  text,
  onPress,
  type = "primary",
  disabled = false,
  loading = false,
  width = "100%",
  height = 56,
  ...props
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        styles[`container_${type}`],
        { width, height },
        disabled && styles.container_disabled,
        props.style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color={type === "primary" ? COLORS.white : COLORS.primary} />
      ) : (
        <Text style={[styles.text, styles[`text_${type}`], props.textStyle]}>{text}</Text>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  container_primary: {
    backgroundColor: COLORS.primary,
  },
  container_secondary: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  container_tertiary: {
    backgroundColor: "transparent",
  },
  container_disabled: {
    backgroundColor: COLORS.gray30,
    borderColor: COLORS.gray30,
  },
  text: {
    ...FONTS.h3,
  },
  text_primary: {
    color: COLORS.white,
  },
  text_secondary: {
    color: COLORS.primary,
  },
  text_tertiary: {
    color: COLORS.primary,
  },
})

export default CustomButton
