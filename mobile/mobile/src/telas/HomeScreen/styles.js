import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginBottom: 40,
    paddingHorizontal: 20,
  },

  buttonArea: {
    width: "100%",
    gap: 15,
  },

  buttonPrimary: {
    backgroundColor: "#4A90E2",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonTextPrimary: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  buttonSecondary: {
    borderColor: "#4A90E2",
    borderWidth: 2,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonTextSecondary: {
    color: "#4A90E2",
    fontSize: 16,
    fontWeight: "bold",
  },
});
