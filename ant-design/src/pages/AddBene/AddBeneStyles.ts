import { appTheme } from "../../theme/theme"

export const AddBeneStyles ={
    mainContainer: {
        background: appTheme.token.backgroundColor,
        padding: "32px",
        height:"100vh"
    },
    paperContainer: {
        border: `1px solid ${appTheme.token.borderColor}`,
        borderRadius: "12px",
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
        width:"744px",
        height:"354px"
    },
    contentContainer:{
        padding:"64px 0px",
        borderBottom:`1px solid ${appTheme.token.borderColor}`
    },
    title:{
        fontSize:"24px",
        fontStyle:"bold",
        fontWeight:700,
        color:"#000000DE",
        margin:"0px"
    },
    text:{
        fontSize:"16px",
        fontWeight:500,
        color:"#00000099",
        margin:"0px"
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
        padding:"16px 24px"
    }
}