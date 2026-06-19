import { Col,Card, Flex,Row,Typography, Input, Tooltip, Button, Table } from "antd";
import backIcon from '../../assets/Back-Icon.svg'
import { BeneficiaryDetailsSyles } from "./BeneficiaryDetailsStyles";
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams , useNavigate} from "react-router-dom";
import { auditColumns } from "./AuditTable";

const BeneficiaryDetails = () => {

  const [beneficiary, setBeneficiary] = useState<any>(null);
  const [auditTrail, setAuditTrail] = useState<any[]>([]);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
  const fetchBeneficiary = async () => {
    try {
      const response = await axios.get("/mockData.json");
      console.log(response.data);
      const selectedBeneficiary = response.data.find(
        (item: any) => item.id === Number(id)
      );
      setBeneficiary(selectedBeneficiary);
    } catch (error) {
      console.error(error);
    }
    };
    fetchBeneficiary();
  }, [id]);

    useEffect(() => {
    const fetchAuditTrail = async () => {
      try {
        const response = await axios.get("/userAuditData.json");
        setAuditTrail(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchAuditTrail();
  }, []);

  if (!beneficiary) {
  return <div>Loading...</div>;
  }
  
  return (
    <Flex vertical style={BeneficiaryDetailsSyles.mainContainer}>
        <Flex vertical>
            <Flex align="center" style={BeneficiaryDetailsSyles.headerBox}>
                <img src={backIcon} alt="BackIcon" />
                <Typography style={BeneficiaryDetailsSyles.title}>Beneficiary details</Typography>
            </Flex>
            <Card style={BeneficiaryDetailsSyles.boxContainer}>
              <Flex vertical>
                <Row style={BeneficiaryDetailsSyles.infoCard}>
                  <Col span={5} style={BeneficiaryDetailsSyles.firstContent}>
                  <Typography style={BeneficiaryDetailsSyles.label}>Company name</Typography>
                  <Typography style={BeneficiaryDetailsSyles.value}>{beneficiary.company}</Typography>
                  </Col>
                  <Col span={5}>
                  <Typography style={BeneficiaryDetailsSyles.label}>Beneficiary code</Typography>
                  <Typography style={BeneficiaryDetailsSyles.value}>{beneficiary.beneficiaryCode}</Typography>
                  </Col>
                  <Col span={5}>
                  <Typography style={BeneficiaryDetailsSyles.label}>Beneficiary name</Typography>
                  <Typography style={BeneficiaryDetailsSyles.value}>{beneficiary.beneficiaryType}</Typography>
                  </Col>
                  <Col span={5}>
                  <Typography style={BeneficiaryDetailsSyles.label}>Limit level</Typography>
                  <Typography style={BeneficiaryDetailsSyles.value}>{beneficiary.limitLevel}</Typography>
                  </Col>
                  <Col span={5} style={BeneficiaryDetailsSyles.firstContent}>
                  <Typography style={BeneficiaryDetailsSyles.label}>Daily limit</Typography>
                  <Typography style={BeneficiaryDetailsSyles.value}>{beneficiary.dailyLimit}</Typography>
                  </Col>
                  <Col span={5}>
                  <Typography style={BeneficiaryDetailsSyles.label}>Monthly limit</Typography>
                  <Typography style={BeneficiaryDetailsSyles.value}>{beneficiary.monthlyLimit}</Typography>
                  </Col>
                </Row>
                <Flex vertical>
                  <Typography style={BeneficiaryDetailsSyles.contactTypography}>Account Details</Typography>

                  {beneficiary.accounts?.map((account: any, index: number) => (
                    <Flex vertical key={account.accountId}>
                      <Typography style={BeneficiaryDetailsSyles.accountTypography}>Account {index + 1}</Typography>

                      <Row style={BeneficiaryDetailsSyles.infoCard}>
                        <Col span={5} style={BeneficiaryDetailsSyles.firstContent}>
                          <Typography style={BeneficiaryDetailsSyles.label}>Payment Type</Typography>
                          <Typography style={BeneficiaryDetailsSyles.value}>{account.paymentType}</Typography>
                        </Col>

                        <Col span={5}>
                          <Typography style={BeneficiaryDetailsSyles.label}>Account Name</Typography>
                          <Typography style={BeneficiaryDetailsSyles.value}>{account.accountName}</Typography>
                        </Col>

                        <Col span={5}>
                          <Typography style={BeneficiaryDetailsSyles.label}>Payment Category</Typography>
                          <Typography style={BeneficiaryDetailsSyles.value}>{account.paymentCategory}
                          </Typography>
                        </Col>

                        <Col span={5}>
                          <Typography style={BeneficiaryDetailsSyles.label}>Package Type</Typography>
                          <Typography style={BeneficiaryDetailsSyles.value}>{account.packageType}</Typography>
                        </Col>

                        <Col span={5} style={BeneficiaryDetailsSyles.firstContent}>
                          <Typography style={BeneficiaryDetailsSyles.label}>Currency</Typography>
                          <Typography style={BeneficiaryDetailsSyles.value}>{account.currency}</Typography>
                        </Col>

                        <Col span={5}>
                          <Typography style={BeneficiaryDetailsSyles.label}>Account Type</Typography>
                          <Typography style={BeneficiaryDetailsSyles.value}>{account.accountType}</Typography>
                        </Col>

                        <Col span={5}>
                          <Typography style={BeneficiaryDetailsSyles.label}>IFSC Code</Typography>
                          <Typography style={BeneficiaryDetailsSyles.value}>{account.ifscCode}</Typography>
                        </Col>

                        <Col span={5}>
                          <Typography style={BeneficiaryDetailsSyles.label}>Branch Name</Typography>
                          <Typography style={BeneficiaryDetailsSyles.value}>{account.branchName}
                          </Typography>
                        </Col>
                      </Row>
                    </Flex>
                  ))}
                </Flex>
                <Flex vertical>
                <Typography style={BeneficiaryDetailsSyles.contactTypography}>Contact Details</Typography>
                  <Row style={{...BeneficiaryDetailsSyles.infoCard, ...BeneficiaryDetailsSyles.contactCard}}>
                  <Col span={7} >
                  <Flex vertical style={BeneficiaryDetailsSyles.inputWrapper}>
                    <span style={BeneficiaryDetailsSyles.inputLabel}>Address line 1</span>
                    <Tooltip title="Lorem ipsum dolor sit amet consectetur dolor sit amet consectetur">
                      <Input value="Lorem ipsum dolor sit amet consectetur dolor sit amet consectetur" readOnly style={BeneficiaryDetailsSyles.contactInput}/>
                    </Tooltip>
                  </Flex>
                  </Col>
                  <Col span={7}>
                  <Flex vertical style={BeneficiaryDetailsSyles.inputWrapper}>
                    <span style={BeneficiaryDetailsSyles.inputLabel}>Address line 2</span>
                    <Tooltip title="Lorem ipsum dolor sit amet consectetur dolor sit amet consectetur">
                      <Input value="Lorem ipsum dolor sit amet consectetur dolor sit amet consectetur" readOnly style={BeneficiaryDetailsSyles.contactInput}/>
                    </Tooltip>
                  </Flex>
                  </Col>
                  <Col span={7}>
                  <Flex vertical style={BeneficiaryDetailsSyles.inputWrapper}>
                    <span style={BeneficiaryDetailsSyles.inputLabel}>Address line 3</span>
                    <Tooltip title="Mumbai">
                      <Input value="Mumbai" readOnly style={BeneficiaryDetailsSyles.contactInput}/>
                    </Tooltip>
                  </Flex>
                  </Col>
                  <Col span={7}>
                  <Flex vertical style={BeneficiaryDetailsSyles.inputWrapper}>
                    <span style={BeneficiaryDetailsSyles.inputLabel}>Email Id</span>
                    <Tooltip title="deepika@gmail.com">
                      <Input value="deepika@gmail.com" readOnly style={BeneficiaryDetailsSyles.contactInput}/>
                    </Tooltip>
                  </Flex>
                  </Col>
                  <Col span={7}>
                  <Flex vertical style={BeneficiaryDetailsSyles.inputWrapper}>
                    <span style={BeneficiaryDetailsSyles.inputLabel}>Mobile no</span>
                    <Input value="3344556677" readOnly style={BeneficiaryDetailsSyles.contactInput}/>
                  </Flex>
                  </Col>
                </Row>
                </Flex>
                <Flex vertical>
                  <Typography style={BeneficiaryDetailsSyles.contactTypography}>User audit Trail</Typography>
                  <Table columns={auditColumns} dataSource={auditTrail} rowKey="id" pagination={false}style={BeneficiaryDetailsSyles.auditTable}/>
                </Flex>
              </Flex>
              <Flex justify="end" gap="10px" style={BeneficiaryDetailsSyles.buttonContainer} >
                <Button style={BeneficiaryDetailsSyles.button} onClick={()=> navigate("/")}>Done</Button>
              </Flex>
            </Card>
        </Flex>
    </Flex>
    
  )
}

export default BeneficiaryDetails
