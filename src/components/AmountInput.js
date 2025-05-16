import { View, TextInput, Text, StyleSheet } from "react-native"
import { COLORS, FONTS } from "../constants/theme"

const AmountInput = ({ value, setValue, error }) => {
  return (
    <View style={styles.container}>
      <View style={[styles.inputContainer, error && styles.inputError]}>
        <Text style={styles.currencySymbol}>$</Text>
        <TextInput
          value={value}
          onChangeText={setValue}
          style={styles.input}
          keyboardType="numeric"
          placeholder="0.00"
          placeholderTextColor={COLORS.gray40}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    marginVertical: 16,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 2,
    borderBottomColor: COLORS.gray30,
    paddingBottom: 8,
    width: "80%",
  },
  inputError: {
    borderBottomColor: COLORS.error,
  },
  currencySymbol: {
    ...FONTS.h1,
    color: COLORS.gray70,
    marginRight: 4,
  },
  input: {
    ...FONTS.largeTitle,
    color: COLORS.gray80,
    textAlign: "center",
    minWidth: 150,
  },
  errorText: {
    color: COLORS.error,
    ...FONTS.body4,
    marginTop: 8,
  },
})

export default AmountInput
