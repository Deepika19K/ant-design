import { BeneficiaryTableSyles } from "./BeneficiaryTableStyles"
import backIcon from '../../assets/Back-Icon.svg'
import {Button,Divider, Flex,Input,Select,Typography, Table,Pagination,DatePicker,Modal,Upload, Tooltip } from 'antd';
import { SearchOutlined } from "@ant-design/icons";
import downArrow from '../../assets/Down-Arrow.svg'
import downloadIcon from '../../assets/download.svg'
import { useEffect, useState } from "react";
import axios from "axios";
import "./BeneficiaryTableStyles.css";
import paginationIcon from '../../assets/PaginationArrow.svg'
import { useNavigate } from "react-router-dom";
import previousIcon from '../../assets/prev.svg'
import nextIcon from '../../assets/next.svg'
import { getColumns,type Beneficiary } from "./TableData";
import { useLocation } from "react-router-dom";
import { CloseOutlined} from "@ant-design/icons";
import uploadIcon from '../../assets/upload-icon.svg'
import type { RcFile } from "antd/es/upload";
import { DeleteOutlined, UploadOutlined } from "@ant-design/icons";
import preview from '../../assets/No-Preview.svg'
const { Dragger } = Upload;
import { z } from "zod";

const BeneficiaryTable = () => {

    const navigate = useNavigate();
    const [tableData, setTableData] = useState<Beneficiary[]>([]);
    const [selectedCompany, setSelectedCompany] = useState("");
    const [selectedReceiver, setSelectedReceiver] = useState("");
    const [selectedReason, setSelectedReason] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("");
    const [selectedDate, setSelectedDate] = useState<any>(null);
    const [searchText, setSearchText] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [activeStatus, setActiveStatus] = useState<string | null>(null);
    const [open, setOpen] = useState(false);
    const [selectedRecord, setSelectedRecord] = useState<Beneficiary | null>(null);
    const [comments, setComments] = useState("");
    const [submittedData, setSubmittedData] = useState<{[key: number]: {comments: string; file: File | null;};}>({});
    const pageSize = 10;
    const existingData = selectedRecord? submittedData[selectedRecord.id]: null;
    const isDataChanged = !!existingData && comments.trim() !== existingData.comments.trim();
    const [commentError, setCommentError] = useState("");

    const handleDownload = () => {
      if (!file) return;
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = file.name; 
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    };

    const handleActionClick = (record: Beneficiary) => {
      setSelectedRecord(record);
      const existing = submittedData[record.id];
      if (existing) {
        setComments(existing.comments);
        setFile(existing.file);
        setFileError("");
      } else {
        setComments("");
        setFile(null);
        setFileError("");
      }
      setOpen(true);
    };
    const commentSchema = z.object({
      comments: z.string().trim()
        .min(1, "Comments are required")
        .max(500, "Comments cannot exceed 500 characters")
        .regex(/^[A-Za-z0-9\s.,()-]+$/,"Special characters are not allowed"),
    });
    const [file, setFile] = useState<File | null>(null);
    const [fileError, setFileError] = useState("");
    const columns = getColumns(navigate,handleActionClick);
    const location = useLocation();
    const userRole = location.state?.userRole;
    const newCases = tableData.length;
    const pending = tableData.filter(i => i.status === "PENDING").length;
    const approved = tableData.filter(i => i.status === "APPROVED").length;
    const processed = tableData.filter(i => i.status === "PROCESSED").length;
    const beforeUpload = (file: RcFile) => {
    const allowedExtensions = [".jpg", ".jpeg", ".png", ".tif", ".tiff"];
    const extension = file.name.substring(file.name.lastIndexOf(".")).toLowerCase();
    if (!allowedExtensions.includes(extension)) {
      setFile(file);
      setFileError("Only JPG, PNG and TIFF files are allowed.");
      return Upload.LIST_IGNORE;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFile(file);
      setFileError("File size should be less than 5 MB");
      return Upload.LIST_IGNORE;
    }
    setFile(file);
    setFileError("");
    return false;
    };

    const formatFileSize = (bytes: number) => {
    if (bytes < 1024) {
      return `${bytes} Bytes`;
    }
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(2)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    };

    const handleProceed = () => {
      if (!selectedRecord) return;
      setSubmittedData((prev) => ({...prev,[selectedRecord.id]: {comments,file,},}));
      setTableData((prev) =>
        prev.map((item) =>
          item.id === selectedRecord.id? { ...item, action: "Modify" }: item
        )
      );

      setOpen(false);
    };

    const filteredData = tableData.filter((item) => {
    const statusMatch = activeStatus ? item.status === activeStatus : true;
    const companyMatch = selectedCompany ? item.crn === selectedCompany : true;
    const receiverMatch = selectedReceiver ? item.receiverCode === selectedReceiver : true;
    const reasonMatch = selectedReason ? item.reason === selectedReason : true;
    const statusFilterMatch = selectedStatus ? item.status === selectedStatus : true;
    const dateMatch = selectedDate? item.date === selectedDate.format("DD MMM YYYY"): true;

    const searchMatch = item.crn.includes(searchText) ||
      item.company.toLowerCase().includes(searchText.toLowerCase()) ||
      item.receiverCode.toLowerCase().includes(searchText.toLowerCase()) ||
      item.receiverName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.accountNo.toLowerCase().includes(searchText.toLowerCase()) ||
      item.ifsc.toLowerCase().includes(searchText.toLowerCase()) ||
      item.reason.toLowerCase().includes(searchText.toLowerCase()) ||
      item.initiatedBy.toLowerCase().includes(searchText.toLowerCase()) ||
      item.employeeId.toLowerCase().includes(searchText.toLowerCase()) ||
      item.date.toLowerCase().includes(searchText.toLowerCase()) ||
      item.time.toLowerCase().includes(searchText.toLowerCase()) ||
      item.makerDecision.toLowerCase().includes(searchText.toLowerCase()) ||
      item.status.toLowerCase().includes(searchText.toLowerCase());

    return (statusMatch && companyMatch && receiverMatch &&
      reasonMatch && statusFilterMatch && dateMatch &&searchMatch);
  });
    const paginatedData = filteredData.slice( (currentPage - 1) * pageSize,currentPage * pageSize);
    const rowSelection = {columnWidth:"60px", selectedRowKeys, onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys);
    },
  };

    useEffect(() => {
    const fetchData = async () => {
        try {
        const response = await axios.get("/mockData.json");
        setTableData(response.data);
        } catch (error) {
        console.error(error);
        }
    };
    fetchData();
    }, []);

  return (
    <Flex vertical style={BeneficiaryTableSyles.mainContainer}>
        <Flex align="center" style={BeneficiaryTableSyles.headerBox}>
            <img src={backIcon} alt="BackIcon" />
            <Typography style={BeneficiaryTableSyles.title}>FlashPay Beneficiary Curing</Typography>
        </Flex>

        <Flex vertical style={BeneficiaryTableSyles.tableContainer}>
        <Flex align="center" style={BeneficiaryTableSyles.topTitles}>
          {userRole !== "CHECKER" && (
          <Flex className={`statBox ${activeStatus === null ? "active" : ""}`} onClick={() => setActiveStatus(null)}>
            <Typography style={{...BeneficiaryTableSyles.statText,...(activeStatus === null && BeneficiaryTableSyles.activeStatText),}}>New cases</Typography>
            <Typography style={{...BeneficiaryTableSyles.statCount, ...(activeStatus === null && BeneficiaryTableSyles.activeStatCount),}}>{newCases}</Typography>
          </Flex>
          )}
          <Flex className={`statBox ${activeStatus === "PENDING" ? "active" : ""}`} onClick={() => setActiveStatus("PENDING")}>
            <Typography style={{...BeneficiaryTableSyles.statText,...(activeStatus === "PENDING" && BeneficiaryTableSyles.activeStatText),}}>Pending</Typography>
            <Typography style={{...BeneficiaryTableSyles.statCount,...(activeStatus === "PENDING" && BeneficiaryTableSyles.activeStatCount),}}>{pending}</Typography>
          </Flex>
          <Flex className={`statBox ${activeStatus === "APPROVED" ? "active" : ""}`} onClick={() => setActiveStatus("APPROVED")}>
            <Typography style={{...BeneficiaryTableSyles.statText,...(activeStatus === "APPROVED" && BeneficiaryTableSyles.activeStatText),}}>Approved</Typography>
            <Typography style={{...BeneficiaryTableSyles.statCount,...(activeStatus === "APPROVED" && BeneficiaryTableSyles.activeStatCount),}}>{approved}</Typography>
          </Flex>
          <Flex className={`statBox ${activeStatus === "PROCESSED" ? "active" : ""}`} onClick={() => setActiveStatus("PROCESSED")}>
            <Typography style={{...BeneficiaryTableSyles.statText,...(activeStatus === "PROCESSED" && BeneficiaryTableSyles.activeStatText),}}>Processed</Typography>
            <Typography style={{...BeneficiaryTableSyles.statCount,...(activeStatus === "PROCESSED" && BeneficiaryTableSyles.activeStatCount),}}>{processed}</Typography>
          </Flex>
        </Flex>
            <Flex style={BeneficiaryTableSyles.searchSection}>
                 <Input placeholder="Search by CRN, company name or beneficiary name / code / account no"  prefix={<SearchOutlined />} style={BeneficiaryTableSyles.searchInput}
                   value={searchText} onChange={(e) => setSearchText(e.target.value)} />
                 <Flex style={BeneficiaryTableSyles.pendingSection}>
                    <div style={BeneficiaryTableSyles.pendingPart}>
                        <Typography style={BeneficiaryTableSyles.pendingText}>Pending with me</Typography>
                        <Typography style={BeneficiaryTableSyles.pendingCount}>30</Typography>
                    </div>
                    <Divider vertical style={BeneficiaryTableSyles.divider}/>
                    <div style={BeneficiaryTableSyles.pendingOthersPart}>
                        <Typography style={BeneficiaryTableSyles.pendingOthersText}>Pending with others</Typography>
                        <Typography style={BeneficiaryTableSyles.othersCount}>45</Typography>
                    </div>
                 </Flex>
            </Flex>
            <Flex style={BeneficiaryTableSyles.filterSection}>
                <Flex style={BeneficiaryTableSyles.selectSection}>
                     <DatePicker placeholder="Date range" suffixIcon={<img src={downArrow} alt="Icon" />} className="custom-date-picker" style={BeneficiaryTableSyles.dateRange} onChange={(date) => setSelectedDate(date)}/>
                     <Select placeholder="Company CRN/ Name" value={selectedCompany || undefined} onChange={(value) => setSelectedCompany(value || "")} className="custom-select"
                      suffixIcon={<img src={downArrow} alt="Icon" />} options={[...new Set(tableData.map((item: Beneficiary) => item.crn))].map((crn) => ({label: crn, value: crn,}))}/>
                     <Select placeholder="Receiver code / Name" value={selectedReceiver || undefined} onChange={(value) => setSelectedReceiver(value || "")} className="custom-select"
                      suffixIcon={<img src={downArrow} alt="Icon" />} options={[...new Set(tableData.map((item: Beneficiary) => item.receiverCode))].map((receiver) => ({label: receiver,value: receiver,}))}/>
                     <Select placeholder="Reason" value={selectedReason || undefined} onChange={(value) => setSelectedReason(value || "")} className="custom-select"
                      suffixIcon={<img src={downArrow} alt="Icon" />} options={[...new Set(tableData.map((item: Beneficiary) => item.reason))].map((reason) => ({label: reason,value: reason,}))}/>
                     <Select placeholder="Status" value={selectedStatus || undefined} onChange={(value) => setSelectedStatus(value || "")} className="custom-select"
                      suffixIcon={<img src={downArrow} alt="Icon" />} options={[...new Set(tableData.map((item: Beneficiary) => item.status))].map((status) => ({label: status,value: status,}))}/>
                </Flex>
                <Flex style={BeneficiaryTableSyles.downloadSection}>
                    <Flex style={BeneficiaryTableSyles.downloadBox}>
                        <img src={downloadIcon} alt="Download Icon"/>
                        <Typography style={BeneficiaryTableSyles.downloadText}>PDF</Typography>
                    </Flex>
                    <Flex style={BeneficiaryTableSyles.downloadBox}>
                        <img src={downloadIcon} alt="Download Icon"/>
                        <Typography style={BeneficiaryTableSyles.downloadText}>XLS</Typography>
                    </Flex>
                    <Flex style={BeneficiaryTableSyles.downloadBox}>
                        <img src={downloadIcon} alt="Download Icon"/>
                        <Typography style={BeneficiaryTableSyles.downloadText}>CSV</Typography>
                    </Flex>
                </Flex>
            </Flex>
            <Table className="custom-table" columns={columns} dataSource={paginatedData} rowKey="id" pagination={false} rowSelection={rowSelection}/>

            <Flex justify="space-between" align="center" style={BeneficiaryTableSyles.footerSection}>
              <Flex gap="8px" align="center">
                <Typography style={BeneficiaryTableSyles.paginationTypography}>Items per page</Typography>
                <Select defaultValue="10" suffixIcon={<img src={paginationIcon} alt="Icon" />} style={BeneficiaryTableSyles.paginationSelect}
                  options={[{ value: "10", label: "10" },]}/>
              </Flex>
              <Pagination current={currentPage} className="custom-pagination" total={filteredData.length} pageSize={pageSize} onChange={(page) => setCurrentPage(page)} showSizeChanger={false}
                 itemRender={(page, type, originalElement) => {
                  if (type === "prev") {
                    return <Flex gap="8px" align="center" justify="center">
                      <img src={previousIcon} alt="Previous Icon"/>
                      <Typography>Prev</Typography>
                    </Flex>
                  }
                  if (type === "next") {
                    return <Flex gap="8px" justify="center" align="center">
                      <Typography>Next</Typography>
                      <img src={nextIcon} alt="Previous Icon"/>
                    </Flex>
                  }
                  return originalElement;
                }}/>
            </Flex>
            {selectedRowKeys.length > 0 && (
            <Flex align="center" justify="space-between" style={BeneficiaryTableSyles.footerBox}>
              <Flex vertical>
                <Typography style={BeneficiaryTableSyles.selectedBeneficiary}>Selected Beneficiary</Typography>
                <Typography style={BeneficiaryTableSyles.selectedBeneficiaryCount}>  {selectedRowKeys.length}</Typography>
              </Flex>
              <Flex align="center" justify="center" gap="16px">
                <Button style={BeneficiaryTableSyles.rejectBeneButton} onClick={()=>navigate("/rejectbene")}>Reject bene</Button>
                <Button style={BeneficiaryTableSyles.addBeneButton} onClick={()=> navigate("/addbene", {state: {selectedCount: selectedRowKeys.length,},})}>Add bene</Button>
              </Flex>
            </Flex>
            )}

          <Modal open={open} onCancel={() => setOpen(false)} footer={null} width="740px" height="560px" className="upload-modal" closeIcon={<CloseOutlined />}>
            {selectedRecord && (
              <Flex vertical>
                <Flex vertical style={BeneficiaryTableSyles.header}>
                  <Typography style={BeneficiaryTableSyles.modalTitle}>Upload</Typography>
                </Flex>

                <Flex vertical style={BeneficiaryTableSyles.infoSection}>
                  <Flex vertical>
                    <Typography style={BeneficiaryTableSyles.modalLabel}>Receiver code</Typography>
                    <Typography style={BeneficiaryTableSyles.modalValue}>{selectedRecord.receiverCode}</Typography>
                  </Flex>

                  <Flex vertical>
                    <Typography style={BeneficiaryTableSyles.modalLabel}>Receiver name</Typography>
                    <Tooltip title={selectedRecord.receiverName}>
                      <Typography style={{...BeneficiaryTableSyles.modalValue, ...BeneficiaryTableSyles.ellipsis}}>{selectedRecord.receiverName}</Typography>
                    </Tooltip>
                  </Flex>

                  <Flex vertical>
                    <Typography style={BeneficiaryTableSyles.modalLabel}>Account Id</Typography>
                    <Typography style={BeneficiaryTableSyles.modalValue}>{selectedRecord.accountNo}</Typography>
                  </Flex>

                  <Flex vertical>
                    <Typography style={BeneficiaryTableSyles.modalLabel}>Bank No</Typography>
                    <Typography style={BeneficiaryTableSyles.modalValue}>{selectedRecord.ifsc}</Typography>
                  </Flex>
                </Flex>

                <Flex vertical style={BeneficiaryTableSyles.inputContainer}>
                  <Input placeholder="Add comments *" value={comments} style={BeneficiaryTableSyles.inputField}
                  onChange={(e) => {
                    const value = e.target.value;
                    setComments(value);
                    const result = commentSchema.safeParse({
                      comments: value,
                    });
                    if (!result.success) {
                      setCommentError(result.error.issues[0].message);
                    } else {
                      setCommentError("");
                    }
                  }}
                />
              {commentError && (<Typography style={BeneficiaryTableSyles.commentError}>{commentError}</Typography>)}
                </Flex>

                <Flex vertical style={{ padding: "16px" }}>
                {!file ? (
                  <Dragger accept=".jpg,.jpeg,.png,.tif,.tiff" beforeUpload={beforeUpload} multiple={false}
                    showUploadList={false} style={BeneficiaryTableSyles.dragger}>
                    <img src={uploadIcon} alt="Upload Icon" />
                    <Flex vertical gap="4px">
                      <Typography style={BeneficiaryTableSyles.browseTypography}>Browse / Drag and drop here</Typography>
                      <Typography style={BeneficiaryTableSyles.fileFormatTypography}>JPG, PNG, TIFF. Upload limit 5MB</Typography>
                    </Flex>
                  </Dragger>
                ) : (
                  <Flex justify="space-between" align="center" style={{...{border: `1px solid ${fileError ? "#EC1E30" : "#D9D9D9"}`}, ...BeneficiaryTableSyles.fileBox}}>
                    <Flex gap={16} align="center">
                      {fileError ? (
                      <UploadOutlined style={BeneficiaryTableSyles.uploadIcon}/>
                    ) : (
                      <Flex vertical style={BeneficiaryTableSyles.previewContainer}>
                        <img src={preview} alt="Preview"/>
                      </Flex>
                    )}
                      <Flex vertical style={BeneficiaryTableSyles.fileContainer}>
                        <Typography style={{...{color: fileError ? "#EC1E30" : "#000000DE"}, ...BeneficiaryTableSyles.fileNameText}}>{file.name}</Typography>
                        <Typography style={{...{ color: fileError ? "#EC1E30" : "#00000066"},...BeneficiaryTableSyles.fileSizeText}}>{fileError || formatFileSize(file.size)}</Typography>
                      </Flex>
                    </Flex>
                    <Flex gap="24px" align="center" justify="center">
                    {!fileError && (<img src={downloadIcon} alt="download" style={BeneficiaryTableSyles.downloadIcon} onClick={handleDownload}/>)}
                    <DeleteOutlined style={BeneficiaryTableSyles.deleteIcon} onClick={() => {setFile(null); setFileError("");}}/>
                    </Flex>
                  </Flex>
                )}
              </Flex>
                <Flex justify="flex-end" style={BeneficiaryTableSyles.footer}>
                  <Button style={
                  selectedRecord?.action === "Modify"? (isDataChanged? BeneficiaryTableSyles.proceedButton: BeneficiaryTableSyles.disabledButton)
                  : (comments.trim() ? BeneficiaryTableSyles.proceedButton: BeneficiaryTableSyles.disabledButton)}
                disabled={ selectedRecord?.action === "Modify"? !isDataChanged: !comments.trim()} onClick={handleProceed}>
                {selectedRecord?.action === "Modify" ? "Edit" : "Proceed"}
              </Button>
                </Flex>
              </Flex>
            )}
          </Modal>
        </Flex>
    </Flex>
  )
}

export default BeneficiaryTable
