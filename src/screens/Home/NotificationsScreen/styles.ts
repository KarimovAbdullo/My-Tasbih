import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020B22",
    padding: 16,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  input: {
    flex: 1,
    backgroundColor: "#0B1C3C",
    color: "#FFF",
    padding: 12,
    borderRadius: 10,
  },
  timeInput: {
    width: 90,
    backgroundColor: "#0B1C3C",
    color: "#FFF",
    padding: 12,
    borderRadius: 10,
    textAlign: "center",
  },

  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },

  label: {
    color: "#FFF",
  },

  intervalRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 10,
  },

  intervalBtn: {
    backgroundColor: "#0B1C3C",
    padding: 8,
    borderRadius: 8,
  },

  activeInterval: {
    backgroundColor: "#00BFA6",
  },

  intervalText: {
    color: "#FFF",
  },

  addBtn: {
    backgroundColor: "#00BFA6",
    padding: 14,
    borderRadius: 12,
    marginTop: 16,
    alignItems: "center",
  },

  addText: {
    fontWeight: "700",
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0B1C3C",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    gap: 10,
  },

  itemText: {
    color: "#FFF",
    fontWeight: "600",
  },

  itemSub: {
    color: "#aaa",
    fontSize: 12,
  },

  delete: {
    color: "red",
    fontSize: 18,
  },

  limitText: {
    color: "red",
    marginTop: 10,
  },
  backButton: {
    paddingTop: 10,
    marginTop: 10,
    paddingBottom: 30,
  },
});
