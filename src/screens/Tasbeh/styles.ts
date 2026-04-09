import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020B22",
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "#020B22",
    padding: 20,
    paddingTop: 30,
  },

  scroll: {
    paddingBottom: 40,
  },

  label: {
    color: "#FFF",
    fontSize: 14,
    marginBottom: 8,
    marginTop: 16,
  },

  input: {
    backgroundColor: "#0B1C3C",
    borderRadius: 12,
    padding: 12,
    color: "#FFF",
  },

  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },

  subTitle: {
    color: "#aaa",
    marginTop: 20,
    fontSize: 12,
  },

  item: {
    backgroundColor: "#0B1C3C",
    padding: 12,
    borderRadius: 10,
    marginTop: 8,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },
  itemSelectBtn: {
    flex: 1,
    backgroundColor: "#0B1C3C",
    padding: 12,
    borderRadius: 10,
  },
  itemRemoveBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    alignItems: "center",
    justifyContent: "center",
  },

  itemText: {
    color: "#FFF",
  },

  button: {
    backgroundColor: "#00BFA6",
    marginTop: 20,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.45,
  },

  buttonText: {
    color: "#000",
    fontWeight: "700",
  },

  main: {
    flex: 1,
    alignItems: "center",
    // justifyContent: "center",

    paddingTop: 150,
  },

  title: {
    color: "#FFF",
    fontSize: 20,
    marginBottom: 20,
  },

  counter: {
    color: "#FFF",
    fontSize: 50,
    fontWeight: "700",
  },

  target: {
    color: "#aaa",
    fontSize: 12,
    marginTop: 10,
  },
  topBar: {
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 30,
    zIndex: 1000,
  },
  editBtn: {
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  clearBtn: {
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },

  clearText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "600",
  },
  vibrateBtn: {
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 8,
    borderRadius: 20,
    alignItems: "center",
  },
  closeBtn: {
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 8,
    borderRadius: 20,
    alignItems: "center",
    alignSelf: "flex-end",
  },
  hideOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#000",
    zIndex: 999,
  },
  centerModalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingHorizontal: 24,
    paddingTop: 72,
  },
  centerModalCard: {
    width: "100%",
    maxWidth: 360,
    borderRadius: 14,
    backgroundColor: "#0B1C3C",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    padding: 14,
  },
  centerModalTitle: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8,
  },
  signalCountInput: {
    backgroundColor: "#FFFFFF",
    color: "#000000",
    marginTop: 8,
  },
});
