import { View, Image, Text, StyleSheet } from "react-native"
import { COLORS, FONTS } from "../constants/theme"

const UserAvatar = ({
  imageUrl,
  name,
  size = 50,
  showName = false,
  namePosition = "bottom",
  selected = false,
  ...props
}) => {
  const getInitials = (name) => {
    if (!name) return ""
    const names = name.split(" ")
    if (names.length === 1) return names[0].charAt(0)
    return names[0].charAt(0) + names[names.length - 1].charAt(0)
  }

  return (
    <View style={[styles.container, namePosition === "right" && styles.containerRow, props.style]}>
      <View
        style={[
          styles.avatarContainer,
          { width: size, height: size, borderRadius: size / 2 },
          selected && styles.selectedAvatar,
        ]}
      >
        {imageUrl ? (
          <Image
            source={{ uri: imageUrl }}
            style={{ width: size - 4, height: size - 4, borderRadius: (size - 4) / 2 }}
          />
        ) : (
          <Text style={[styles.initials, { fontSize: size / 3 }]}>{getInitials(name)}</Text>
        )}
      </View>

      {showName && (
        <Text
          style={[
            styles.name,
            namePosition === "right" && styles.nameRight,
            namePosition === "bottom" && styles.nameBottom,
          ]}
        >
          {name}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  containerRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarContainer: {
    backgroundColor: COLORS.gray20,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "transparent",
  },
  selectedAvatar: {
    borderColor: COLORS.primary,
  },
  initials: {
    color: COLORS.gray60,
    fontWeight: "bold",
  },
  name: {
    ...FONTS.body4,
    color: COLORS.gray70,
  },
  nameRight: {
    marginLeft: 10,
  },
  nameBottom: {
    marginTop: 5,
  },
})

export default UserAvatar
