import { Flex } from "antd";
import downloadIcon from '../../assets/download.svg'
import { BeneficiaryDetailsSyles } from "./BeneficiaryDetailsStyles";

export const auditColumns = [
  {
    title: "User name",
    dataIndex: "userName",
    key: "userName",
    onHeaderCell: () => ({
    style: BeneficiaryDetailsSyles.headerCell,
  }),
    render: (text: string) => (
    <span style={BeneficiaryDetailsSyles.headText}>{text}</span>
    ),
  },
  {
    title: "Roles",
    dataIndex: "role",
    key: "role",
    onHeaderCell: () => ({
    style: BeneficiaryDetailsSyles.headerCell,
    }),
    render: (text: string) => (
    <span style={BeneficiaryDetailsSyles.headText}>{text}</span>
    ),
  },
  {
    title: "Timestamp",
    dataIndex: "timestamp",
    key: "timestamp",
    onHeaderCell: () => ({
    style: BeneficiaryDetailsSyles.headerCell,
    }),
    render: (text: string) => (
    <span style={BeneficiaryDetailsSyles.headText}>{text}</span>
    ),
  },
  {
    title: "Remarks",
    dataIndex: "remarks",
    key: "remarks",
    onHeaderCell: () => ({
    style: BeneficiaryDetailsSyles.headerCell,
    }),
    render: (text: string) => (
    <span style={BeneficiaryDetailsSyles.headText}>{text}</span>
    ),
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    onHeaderCell: () => ({
    style: BeneficiaryDetailsSyles.headerCell,
    }),
    render: (status: string) => (
      <Flex align="center" justify="center" style={BeneficiaryDetailsSyles.status}>{status}</Flex>
    ),
  },
  {
    title: "",
    key: "download",
    onHeaderCell: () => ({
    style: BeneficiaryDetailsSyles.headerCell,
    }),
    render: () => (
      <img src={downloadIcon} alt="Download"/>
    ),
  },
];