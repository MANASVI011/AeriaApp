import { View, TextInput, Text, StyleSheet } from "react-native"
import { COLORS, FONTS } from "../constants/theme"

const CustomInput = ({
  value,
  setValue,
  placeholder,
  secureTextEntry = false,
  label,
  error,
  keyboardType = "default",
  ...props
}) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[styles.inputContainer, error && styles.inputError]}>
        <TextInput
          value={value}
          onChangeText={setValue}
          placeholder={placeholder}
          style={styles.input}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          placeholderTextColor={COLORS.gray40}
          {...props}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginVertical: 8,
  },
  label: {
    ...FONTS.h4,
    color: COLORS.white, // Changed to white for better visibility on dark background
    marginBottom: 8,
  },
  inputContainer: {
    width: "100%",
    height: 56,
    borderWidth: 1,
    borderColor: COLORS.gray50,
    borderRadius: 15,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)", // Semi-transparent background
  },
  inputError: {
    borderColor: COLORS.error,
  },
  input: {
    flex: 1,
    height: "100%",
    ...FONTS.body3,
    color: COLORS.white, // Changed to white for better visibility
  },
  errorText: {
    color: COLORS.error,
    ...FONTS.body5,
    marginTop: 4,
  },
})

export default CustomInput
