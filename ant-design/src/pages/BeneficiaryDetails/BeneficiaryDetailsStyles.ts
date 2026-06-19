import { appTheme } from "../../theme/theme"

export const BeneficiaryDetailsSyles = {
    mainContainer:{
        background: appTheme.token.backgroundColor,
        padding: "24px",
    },
    headerBox:{
        marginBottom: '24px',
        alignItems: "center",
        gap:"16px"
    },
    title:{
        fontSize: "28px",
        fontWeight: 700,
        color: "#000000DE",
        margin:"0px"
    },
    boxContainer: {
        border: `1px solid ${appTheme.token.borderColor}`,
        borderRadius: "12px",
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
    },
    infoCard: {
        border: `1px solid ${appTheme.token.borderColor}`,
        borderRadius: "12px",
        backgroundColor: "#FFFFFF",
        padding: "24px",
        gap: "24px",
        marginBottom: "24px",
    },
    contactCard: {
       gap:"32px"
    },
    label: {
        fontSize: "12px",
        color: "#00000099",
        marginBottom: "6px",
        fontWeight: 400,
    },
    value: {
        fontSize: "14px",
        color: "#000000DE",
        fontWeight: 400,
    },
    firstContent:{
        paddingLeft:"24px"
    },
    contactTypography:{
    color:"#000000DE" ,
    fontWeight:500, 
    fontSize:"20px", 
    gap:"8px", 
    marginBottom:"20px"
  },
    accountTypography:{
    color:"#00000099",
    fontWeight:500, 
    fontSize:"14px", 
    marginBottom:"20px",
    gap:"8px"
  },
    contactLabel:{
        display: "block",
        marginBottom: "4px",
        fontSize: "12px",
        color: "#666",
    },
    inputWrapper: {
        position: "relative" as const,
        border: "1px solid #CCCCCC",
        borderRadius: "8px",
        padding: "12px 16px",
        maxHeight: "42px",
    },
    inputLabel: {
        position: "absolute" as const,
        top: "-8px",
        left: "12px",
        background: "#FFFFFF",
        fontSize: "12px",
        color: "#00000099",
    },
    contactInput: {
        padding: 0,
        fontSize: "14px",
        color: "#000000DE",
        fontWeight: 500,
        border:"none",
        width: "390px", 
        overflow: "hidden",
        whiteSpace: "nowrap",
        textOverflow: "ellipsis",
    },
    button:{
        padding:"14px 16px", 
        backgroundColor:appTheme.token.primaryColor, 
        gap:"6px", 
        color:"#FFFFFF",
        borderRadius:"8px", 
        fontSize:"14px",
        fontWeight:500, 
        height:"48px",
        border:"none"
    },
    buttonContainer:{
        paddingTop:"16px",
        borderTop:`1px solid ${appTheme.token.borderColor}`,
    },
    auditTable: {
        border: `1px solid ${appTheme.token.borderColor}`,
        borderRadius: "12px",
        marginBottom:"24px"
    },
    headText:{
        fontSize:"14px",
        fontWeight:500,
        color:"#000000DE"
    },
    status:{
        background: "#DEF7DF",
        border:"1px solid #CDEDCD",
        color: "#25A24C",
        borderRadius: "6px",
        padding: "2px 8px",
        fontWeight: 700,
        fontStyle:"bold",
        fontSize:"14px",
        width:"fit-content"
    },
    headerCell:{
        color:"#00000099",
        fontSize:"12px",
        fontWeight:500
    }
}