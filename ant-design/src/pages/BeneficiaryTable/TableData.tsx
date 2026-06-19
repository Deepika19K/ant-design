import { Button, Flex, Typography } from "antd";
import { StarOutlined ,StarFilled} from "@ant-design/icons";
import eyeIcon from "../../assets/view-eye_large.svg";
import { BeneficiaryTableSyles } from "./BeneficiaryTableStyles";

export interface Beneficiary {
  id: number;
  crn: string;
  company: string;
  accountNo: string;
  ifsc: string;
  receiverCode: string;
  receiverName: string;
  date: string;
  time: string;
  reason: string;
  initiatedBy: string;
  employeeId: string;
  makerDecision: string;
  status: string;
  action: string;
  favFlag: boolean;
}

export const getColumns = (navigate: (path: string)  => void, onActionClick: (record: Beneficiary) => void) => [
    
  {
    title: "CRN/CompBeneficiary",
    key: "compBeneficiary",
    render: (record:Beneficiary) => (
      <Flex vertical gap="4px">
        <Typography style={BeneficiaryTableSyles.tableTextOne}>{record.crn}</Typography>
        <Typography style={BeneficiaryTableSyles.tableTextTwo}>{record.company}</Typography>
      </Flex>
    ),
  },

  {
    title: "A/C No/IFSC Code",
    key: "accode",
    render: (record:Beneficiary) => (
      <Flex vertical>
        <Typography style={BeneficiaryTableSyles.tableTextOne}>{record.accountNo}</Typography>
        <Typography style={BeneficiaryTableSyles.tableTextTwo}>{record.ifsc}</Typography>
      </Flex>
    ),
  },

  {
    title: "Receiver Code",
    key: "receivercode",
    render: (record:Beneficiary) => (
      <Flex vertical>
        <Typography style={BeneficiaryTableSyles.tableTextOne}>{record.receiverCode}</Typography>
        <Typography.Text ellipsis={{ tooltip: record.receiverName }} style={BeneficiaryTableSyles.tableTextTwo}>{record.receiverName}</Typography.Text>
      </Flex>
    ),
  },

  {
    title: "Data added",
    key: "dataadded",
    render: (record:Beneficiary) => (
      <Flex vertical>
        <Typography style={BeneficiaryTableSyles.tableTextOne}>{record.date}</Typography>
        <Typography style={BeneficiaryTableSyles.tableTextTwo}>{record.time}</Typography>
      </Flex>
    ),
  },

  {
    title: "Reason",
    key: "reason",
    render:(record:Beneficiary) =>(
      <Typography style={BeneficiaryTableSyles.tableTextOne}>{record.reason}</Typography>
    )
  },

  {
    title: "Initiated By",
    key: "initiatedby",
    render: (record:Beneficiary) => (
      <Flex vertical>
        <Typography style={BeneficiaryTableSyles.tableTextOne}>{record.initiatedBy}</Typography>
        <Typography style={BeneficiaryTableSyles.tableTextTwo}>{record.employeeId}</Typography>
      </Flex>
    ),
  },

  {
    title: "Marker Decision",
    key: "markerdecision",
    render:(record:Beneficiary) => (
      <Button style={BeneficiaryTableSyles.markerButton}>{record.makerDecision}</Button>
    )
  },

  {
    title: "Status",
    key: "status",
    render:(record:Beneficiary) => (
      <Button style={BeneficiaryTableSyles.statusButton}>{record.status}</Button>
    )
  },

  {
    title: "Fav",
    key: "fav",
   render: (record: Beneficiary) =>
    record.favFlag ? (
      <StarFilled style={{...BeneficiaryTableSyles.starIcon,color: "#3857FF",}}/>
       ) : (
      <StarOutlined style={BeneficiaryTableSyles.starIcon}/>
    ),
  },

  {
    title: "Action",
    key: "action",
    render: (record:Beneficiary) => (
      <Flex gap="12px">
        <Button style={BeneficiaryTableSyles.actionButton}  onClick={() => {if (record.action !== "Takeover") {onActionClick(record);}}}>{record.action}</Button>
        <img src={eyeIcon} alt="Eye Icon" onClick={() => navigate(`/beneficiarydetails/${record.id}`)}/>
      </Flex>
    ),
  },
]