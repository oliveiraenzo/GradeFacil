import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#555",
    marginTop: 10,
  },

  input: {
    backgroundColor: "#F2F4F7",
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    marginTop: 6,
  },

  saveButton: {
    backgroundColor: "#4A8EF0",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 30,
  },

  saveText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },

  deleteButton: {
    backgroundColor: "#FF4E4E",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 15,
  },

  deleteText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
});
