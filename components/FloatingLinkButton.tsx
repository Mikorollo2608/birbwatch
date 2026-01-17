import { HrefObject, Link } from "expo-router"
import { TouchableOpacity, Text, StyleSheet } from "react-native"

interface FloatingLinkButtonProps {
  to: string | HrefObject
}

export const FloatingLinkButton = ({
  to
}: FloatingLinkButtonProps) => {
  return <Link href={to} asChild>
    <TouchableOpacity style={styles.button}>
      <Text style={styles.text}>+</Text>
    </TouchableOpacity>
  </Link>
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#2e7d32',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  text: {
    color: 'white',
    fontSize: 32,
    fontWeight: '300',
    marginTop: -4,
  },
});