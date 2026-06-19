import { appTheme } from "../../theme/theme";
export const LoginStyles = {
  pageContainer: {
    minHeight: "100vh",
    backgroundColor: appTheme.token.backgroundColor,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },

  loginCard: {
    width: "375px",
    backgroundColor: "#FFFFFF",
    borderRadius: "4px",
    padding: "32px",
    boxShadow: "0px 2px 12px rgba(0,0,0,0.08)",
  },

  heading: {
    fontSize: "24px",
    fontWeight: 700,
    color: "#000000DE",
    marginBottom: "40px",
  },

  textField: {
    marginBottom: "20px",
    height: "46px",
    borderRadius: "2px",
    fontSize: "14px",
    color: "#111827",
  },

  rememberSection: {
    marginBottom: "24px",
  },

  checkboxLabel: {
    "& .MuiTypography-root": {
      fontSize: "14px",
      color: "#111827",
    },

    margin: 0,
  },

  virtualKeypad: {
    fontSize: "13px",
    color: "#9CA3AF",
    cursor: "pointer",
  },

  generatePassword: {
    display: "inline-block",
    marginBottom: "20px",
    fontSize: "14px",
    color: appTheme.token.primaryColor,
    cursor: "pointer",
  },

  termsText: {
    fontSize: "12px",
    color: "#9CA3AF",
    lineHeight: "18px",
  },
  linkText:{
    textDecoration:"none",
    fontSize: "12px",
  },
  bottomSection: {
    display: "flex",
    gap: "10px",
    marginTop: "40px",
    paddingTop: "20px",
    borderTop: `1px solid ${appTheme.token.borderColor}`,
  },

  easyLoginBtn: {
    flex: 1,
    height: "48px",
    textTransform: "none",
    borderColor: appTheme.token.borderColor,
    color: "#9CA3AF",
    fontSize: "14px",
    width:"100%"
  },

  nextBtn: {
    width: "95px",
    height: "48px",
    textTransform: "none",
    backgroundColor: appTheme.token.borderColor,

    "&.Mui-disabled": {
      backgroundColor: appTheme.token.borderColor,
      color: "#9CA3AF",
    },
  },
  loginBox:{
    position: "relative", 
    flex:1 
  },
  optionsBox:{
    position: "relative",
    width: "250px",
    padding: "0px",
  },
  optionsCard:{
    maxHeight: "200px", 
    overflow: "auto",
    position: "absolute",
    top: "100%",
    left: "0px",
    backgroundColor: "#FFFFFF",
    border: "1px solid #CCCCCC",
    borderRadius: "8px",
    zIndex: 100,
    marginTop: "8px",
  },
  optionsText:{
    padding:"12px",
    cursor: "pointer",
    fontSize:"14px",
    fontWeight:400,
    color:"#111827"
  }

};