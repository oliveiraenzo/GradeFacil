import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 40,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 6,
    color: "#333",
  },

  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
    color: "#555",
  },

  input: {
    backgroundColor: "#f1f1f1",
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 14,
  },

  textarea: {
    height: 100,
    textAlignVertical: "top",
  },

  preview: {
    width: "100%",
    height: 180,
    marginBottom: 14,
    borderRadius: 10,
  },

  photoButton: {
    backgroundColor: "#4A8EF0",
    padding: 14,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: "center",
  },

  photoButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  saveButton: {
    backgroundColor: "#222",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  saveButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
});
