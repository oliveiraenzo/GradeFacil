import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
  },

  image: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    marginBottom: 20,
  },

  infoBox: {
    backgroundColor: "#F2F4F7",
    padding: 16,
    borderRadius: 12,
    marginBottom: 30,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#555",
    marginTop: 10,
  },

  value: {
    fontSize: 18,
    fontWeight: "500",
    color: "#222",
  },

  /* Seções (Provas / Conteúdos) */
  section: {
    marginBottom: 30,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#333",
    marginBottom: 16,
  },

  /* Cards de conteúdo e provas */
  card: {
    backgroundColor: "#F2F4F7",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#222",
    marginBottom: 4,
  },

  cardSubtitle: {
    fontSize: 15,
    color: "#555",
    marginTop: 2,
  },

  emptyText: {
    fontSize: 15,
    color: "#777",
    fontStyle: "italic",
    marginBottom: 12,
  },

  /* Botão de adicionar */
  addButton: {
    backgroundColor: "#4A8EF0",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  addText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  /* Botão de editar matéria */
  editButton: {
    backgroundColor: "#4A8EF0",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },

  editText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },

  deleteButton: {
    backgroundColor: "#FF5A5F",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  deleteText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
});
