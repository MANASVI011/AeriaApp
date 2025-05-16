import { Text, StyleSheet, TouchableOpacity } from "react-native"
import { COLORS, FONTS } from "../constants/theme"
import UserAvatar from "./UserAvatar"

const NearbyUserItem = ({ user, selected, onSelect }) => {
  return (
    <TouchableOpacity style={[styles.container, selected && styles.selectedContainer]} onPress={() => onSelect(user)}>
      <UserAvatar imageUrl={user.profilePic} name={user.name} size={60} selected={selected} />
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.distance}>{user.distance}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    padding: 12,
    borderRadius: 16,
    marginHorizontal: 8,
    width: 100,
  },
  selectedContainer: {
    backgroundColor: COLORS.gray10,
  },
  name: {
    ...FONTS.body4,
    color: COLORS.gray80,
    marginTop: 8,
    textAlign: "center",
  },
  distance: {
    ...FONTS.body5,
    color: COLORS.gray50,
    marginTop: 4,
  },
})

export default NearbyUserItem
