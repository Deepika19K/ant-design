import { Flex,Button,Typography,Input, Upload, Divider } from "antd"
import { RejectBeneStyles } from "./RejectBeneStyles"
import backIcon from '../../assets/Back-Icon.svg'
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { UploadOutlined } from "@ant-design/icons"
import { DeleteOutlined } from "@ant-design/icons"
import preview from '../../assets/No-Preview.svg'

const RejectBene = () => {
    const navigate= useNavigate();
    const [fileName, setFileName] = useState("");
    const [fileSize, setFileSize] = useState("");
    const [fileError, setFileError] = useState("");
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const handleFileChange = (file: File) => {
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
    const maxSize = 5 * 1024 * 1024;

    setSelectedFile(file);
    const errorMessage = !allowedTypes.includes(file.type)? "Only JPG and PNG images are allowed": file.size > maxSize? "File size should be less than 5 MB": "";
    setFileError(errorMessage);
    if (!errorMessage) {
        setFileName(file.name);
        setFileSize(`${(file.size / (1024 * 1024)).toFixed(2)} MB`);
    } else {
        setFileName("");
        setFileSize("");
    }

    return false;
    };
  return (
    <Flex vertical style={RejectBeneStyles.mainContainer}>
        <Flex align="center" style={RejectBeneStyles.headerBox}>
            <img src={backIcon} alt="BackIcon" />
            <Typography style={RejectBeneStyles.title}>Reject reason</Typography>
        </Flex>

        <Flex vertical style={RejectBeneStyles.container}>
            <Flex gap="24px" style={RejectBeneStyles.contentContainer} vertical>
                <Typography style={RejectBeneStyles.containerTitle}>Reject remarks</Typography>
                <Flex vertical style={{margin:"0px"}}>
                    <Input placeholder="Lorem ipsum dolor sit amet" style={RejectBeneStyles.input}/>
                        {!fileName || fileError ? (
                        <Upload style={RejectBeneStyles.uploadContainer} showUploadList={false} beforeUpload={handleFileChange}>
                            <Flex align="center" style={{...RejectBeneStyles.uploadBox, borderColor:fileError?"#D32F6A":"#CCCCCC"}}>
                                <Flex style={RejectBeneStyles.uploadIconSection}>
                                <UploadOutlined style={{ ...RejectBeneStyles.uploadIcon, color: fileError ? "#D32F6A" : "#3857FF",}}/>
                                </Flex>
                            <Divider vertical style={{...RejectBeneStyles.divider, backgroundColor: fileError ? "#D32F6A" : "#CCCCCC",}}/>
                        {fileError ? (
                        <Flex style={RejectBeneStyles.fileErrorContainer}>
                            <Flex vertical style={RejectBeneStyles.uploadContent}>
                                <Typography style={RejectBeneStyles.fileNameTypography}>{selectedFile?.name}</Typography>
                                <Typography style={RejectBeneStyles.fileErrorTypography}>{fileError}</Typography>
                            </Flex>
                             <Button style={{border:"none"}} onClick={(e) => { e.stopPropagation(); setSelectedFile(null); setFileError("");setFileName("");setFileSize("");}}>
                                <DeleteOutlined style={RejectBeneStyles.deleteIcon} />
                            </Button>
                        
                        </Flex>
                    ) :(
                        <Flex align="center">
                            <Flex vertical style={RejectBeneStyles.uploadContent}>
                                <Typography style={RejectBeneStyles.uploadTitle}>Upload</Typography>
                                <Typography style={RejectBeneStyles.uploadSubtitle}>JPG, PNG, TIFF or PDF. Upload limit 500kb</Typography>
                            </Flex>
                        </Flex>
                    )}
                        </Flex>
                        </Upload>
                    ):(
                    <Flex style={RejectBeneStyles.previewContainer}>
                        <Flex style={RejectBeneStyles.previewLeft}>
                        <Flex style={RejectBeneStyles.previewIconBox}>
                            <img src={preview} alt="Preview Image"/>
                        </Flex>
                        <Flex vertical>
                            <Typography style={RejectBeneStyles.selectedFileName}>{fileName}</Typography>
                            <Typography style={RejectBeneStyles.selectedFileSize}>{fileSize}</Typography>
                        </Flex>
                        </Flex>
                        <Button style={{border:"none"}} onClick={(e) => { e.stopPropagation(); setSelectedFile(null); setFileName(""); setFileSize("");}}>
                        <DeleteOutlined style={RejectBeneStyles.deleteIcon}/>
                        </Button>
                    </Flex>
                    )}
                    </Flex>
            </Flex>
            <Flex align="center" justify="space-between" style={RejectBeneStyles.buttonContainer}>
                <Button style={RejectBeneStyles.cancelButton} onClick={()=> navigate("/")}>Cancel</Button>
                <Button style={ RejectBeneStyles.rejectButton} onClick={()=> navigate("/addbene")}>Reject</Button>               
            </Flex>
        </Flex>
    </Flex>
  )
}

export default RejectBene
