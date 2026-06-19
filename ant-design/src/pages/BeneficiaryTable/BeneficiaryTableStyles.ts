import { appTheme } from './../../theme/theme';

export const BeneficiaryTableSyles = {
    mainContainer:{
        background: appTheme.token.backgroundColor,
        padding: "32px",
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
    tableContainer: {
        border: `1px solid ${appTheme.token.borderColor}`,
        borderRadius: "12px",
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
    },
    topTitles:{
        padding: "24px",
        borderBottom: `1px solid ${appTheme.token.borderColor}`,
        gap:"12px",
    },
    statText:{
        fontWeight: 500,
        fontSize: "16px",
        color: "#00000099",
    },
    statCount: {
        border: `1px solid ${appTheme.token.borderColor}`,
        padding: "2px 6px",
        borderRadius: "20px",
        fontWeight: 700,
        fontSize: "12px",
        color: "#000000DE",
        backgroundColor:"#A3A3A324"
    },
    activeStatBox: {
        position: "relative",
    },

    activeStatText: {
        color: appTheme.token.primaryColor,
        fontWeight: 600,
    },

    activeStatCount: {
        backgroundColor: appTheme.token.primaryColor,
        color: "#FFFFFF",
        border: "none",
        alignItems:"center"
    },
    searchSection:{
        justifyContent: "space-between",
        alignItems: "center",
        gap: "16px",
        padding: "16px 12px",
        borderBottom:`1px solid ${appTheme.token.borderColor}`,
    },
      pendingCount: {
        border: `1px solid ${appTheme.token.borderColor}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "20px",
        fontWeight: 700,
        fontSize: "12px",
        fontStyle:"bold",
        color: "#000000DE",
        backgroundColor:"#A3A3A324",
        padding:"2px 6px"
    },
    othersCount: {
        border: `1px solid ${appTheme.token.borderColor}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "20px",
        fontWeight: 700,
        fontSize: "12px",
        fontStyle:"bold",
        color: "#FFFFFF",
        backgroundColor:appTheme.token.primaryColor,
        padding:"2px 6px"
    },
    searchInput:{ 
        gap:"10px" ,
        width: "580px", 
        height:"48px",
        fontSize:"16px", 
        fontWeight:400, 
        color:"#00000066" 
    },
    pendingSection:{
        borderRadius:"8px", 
        border:`1px solid ${appTheme.token.borderColor}`, 
        height:"46px", 
    },
    pendingPart:{
        padding:"12px", 
        gap:"8px",
        display:"flex", 
        alignItems:"center"
    },
    pendingText:{
        fontSize:"16px", 
        fontWeight:500, 
        color:"#000000DE"
    },
    divider:{
        margin:"0px",
        padding:"0px",
        height:"46px",
        backgroundColor:appTheme.token.borderColor
    },
    pendingOthersPart:{
        padding:"12px", 
        gap:"8px", 
        display:"flex",
        alignItems:"center",
        backgroundColor:"#EAEEFF3D"
    },
    pendingOthersText:{
        fontSize:"16px", 
        fontWeight:500, 
        color:appTheme.token.primaryColor,
    },
    filterSection:{
        padding:"12px",
        justifyContent:"space-between",
        borderBottom:`1px solid ${appTheme.token.borderColor}`
    },
    selectSection:{
        gap:"12px",
        height:"24px"
    },
    downloadSection:{
        gap:"4px", 
        height:"32px",
        lignItems:"center"
    },
    downloadBox:{
        gap:"6px", 
        padding:"10px 16px", 
        alignItems:"center"
    },
    downloadText:{
        color:appTheme.token.primaryColor,
        fontWeight:500, 
        fontSize:"14px"
    },
    tableTextOne:{
        fontSize:"14px", 
        fontWeight:500, 
        color:"#000000DE"
    },
    tableTextTwo:{
        fontSize:"12px", 
        fontWeight:400, 
        color:"#00000099",
        maxWidth:"130px"
    },
    markerButton:{
        backgroundColor:"#F0F7FD", 
        border:"1px solid #D5E3F2", 
        padding:"4px 8px", 
        fontWeight:700, 
        fontStyle:"bold", 
        fontSize:"10px", 
        color:appTheme.token.primaryColor,
        borderRadius:"6px",
        height:"20px"
    },
    statusButton:{
        backgroundColor:"#FFF8E8", 
        border:"1px solid #FCE9BD", 
        padding:"4px 8px", 
        fontWeight:700, 
        fontStyle:"bold", 
        fontSize:"10px", 
        color:"#F47532",
        borderRadius:"6px",
        height:"20px"
    },
    starIcon:{
        color:appTheme.token.primaryColor, 
        height:"12.6px", 
        width:"13.3px"
    },
    actionButton:{
        backgroundColor:appTheme.token.primaryColor, 
        padding:"4px 8px", 
        fontWeight:500, 
        fontStyle:"bold", 
        fontSize:"14px", 
        color:"#FFFFFF",
        borderRadius:"4px",
        height:"24px",
        width:"74px"
    },
    paginationTypography:{ 
        fontSize:"16px",
        fontWeight:500,
        color:"#00000099",
    },
    paginationSelect:{
        width: "80px",
        height: "42px",
        borderRadius: "10px",
        backgroundColor: "#FFFFFF",
    },
    footerSection:{ 
        padding: "12px 24px" ,
        borderBottom:`1px solid ${appTheme.token.borderColor}`
    },
    dateRange:{
        gap:"4px",
        padding:"4px 10px",
        borderRadius:"100px",
        border:`1px solid ${appTheme.token.borderColor}`,
        color:"#00000099",
        fontSize:"14px",
        fontWeight:500 
    },
    footerBox:{
        padding:"16px 24px"
    },
    selectedBeneficiary:{
        color:"#00000099", 
        fontSize:"14px", 
        fontWeight:400
    },
    selectedBeneficiaryCount:{
        color:"#000000DE", 
        fontSize:"16px", 
        fontWeight:500
    },
    rejectBeneButton:{
        border:"1px solid #EBD5D7", 
        backgroundColor:"#FDDFDD", 
        padding:"12px 16px", borderRadius:"8px" ,
        height:"46px", minWidth:"106px", 
        color:"#EC1E30",
        fontSize:"14px", 
        fontWeight:500, 
        textTransform:"none" 
    },
    addBeneButton:{
        padding:"14px 16px", 
        gap:"6px", 
        backgroundColor:appTheme.token.primaryColor, 
        borderRadius:"8px", 
        fontSize:"14px", 
        fontWeight:500 , 
        color:"#FFFFFF", 
        textTransform:"none", 
        height:"48px", 
        minWidth:"92px", 
        lineHeight:"18px"
    },


  header: {
    padding: "20px 24px",
    borderBottom: `1px solid ${appTheme.token.borderColor}`,
  },

  modalTitle: {
    alignItems:"center",
    fontWeight: 700,
    fontSize:"24px",
    fontStyle:"bold"
  },

  infoSection: {
    display: "grid",
    gridTemplateColumns: "repeat(4,1fr)",
    gap: "24px",
    padding: "24px",
    borderBottom: `1px solid ${appTheme.token.borderColor}`,
  },

  modalLabel: {
    fontSize:"14px",
    fontWeight:400,
    color:"#00000099",
  },

  modalValue: {
    fontSize:"16px",
    fontWeight:500,
    color:"#000000DE",
  },
  commentError:{
    color: "#EC1E30",
    fontSize: "12px",
    marginTop: "4px",
    },
  dragger: {
    padding: "16px",
    borderRadius: "12px",
    gap:"16px",
    background: "#FFFFFF",
    minHeight: "168px",
  },

  fileCard: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginTop: "24px",
    padding: "16px",
    border: "1px solid #EAEAEA",
    borderRadius: "8px",
    background: "#fff",
  },

  fileIcon: {
    width: "80px",
    height: "72px",
    borderRadius: "8px",
    background: "#EEF2FF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  fileName: {
    fontSize: "16px",
    fontWeight: 500,
  },

  fileSize: {
    color: "#777",
    marginTop: "4px",
  },

  footer: {
    marginTop: "auto",
    padding: "16px",
    borderTop: "1px solid #E5E5E5",
  },
  inputField:{
        height: "56px",
        borderRadius: "8px",
    },
    inputContainer:{ 
        padding: "16px",
        borderBottom: `1px solid ${appTheme.token.borderColor}`, 
    } ,
    browseTypography:{
        color: appTheme.token.primaryColor,
        fontSize: "16px",
        fontWeight: 500,
        textDecoration:"underline"
    },
    fileFormatTypography:{
        color: "#00000066",
        fontSize:"14px",
        fontWeight:500
    },
    proceedButton:{
        borderRadius: "8px",
        textTransform: "none",
        backgroundColor:appTheme.token.primaryColor,
        padding:"14px 16px",
        color:"#FFFFFF",
        fontSize:"14px",
        fontWeight:500,
        height:"48px"
    },
    fileBox:{
        borderRadius: "8px",
    },
    fileNameText:{
        fontWeight: 500,
        fontSize:"18px"
    },
    fileSizeText:{
        fontSize: "14px", 
        fontWeight:400,
    },
    deleteIcon:{
        color: "#EC1E30",
        fontSize: "18px",
        cursor: "pointer",
        marginRight:"16px"
    },
    downloadIcon:{
        height:"14px", 
        width:"14px",
        cursor:"pointer"
    },
    previewContainer:{
        width: "118px",
        height: "84px",
        background: "#EAF0FF",
        borderRadius: "8px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    },
    fileContainer:{
        padding: "16px",
    },
    uploadIcon:{
        width: "72px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#EC1E30",
        fontSize: "26px",
    },
    disabledButton: {
        backgroundColor:"#F0EFEF",
        padding:"12px 16px",
        borderRadius:"8px",
        height:"48px",
        color:"#00000099",
        fontSize:"14px",
        fontWeight:500,
        textTransform:"none",
    },
    ellipsis:{        
        width: "180px", 
        overflow: "hidden",
        whiteSpace: "nowrap",
        textOverflow: "ellipsis",
    }
}