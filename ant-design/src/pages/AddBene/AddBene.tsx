import { Button, Flex,Typography } from "antd"
import { AddBeneStyles } from "./AddBeneStyles"
import successIcon from '../../assets/success.svg'
import { useNavigate,useLocation } from "react-router-dom"

const AddBene = () => {
    const navigate= useNavigate();
    const location = useLocation();
    const selectedCount = location.state?.selectedCount || 0;
  return (
    <Flex style={AddBeneStyles.mainContainer}>
        <Flex vertical style={AddBeneStyles.paperContainer}>
            <Flex align="center" vertical justify="center" gap="16px" style={AddBeneStyles.contentContainer}>
                <img src={successIcon} alt="Success Icon"/>
                <Typography style={AddBeneStyles.title}>Sent for checker verification</Typography>
                <Typography style={AddBeneStyles.text}> {selectedCount} {selectedCount === 1 ? "case has" : "cases have"} been sent to checker for verification.</Typography>
            </Flex>

            <Flex justify="end" gap="10px" style={AddBeneStyles.buttonContainer}>
                <Button style={AddBeneStyles.button} onClick={()=> navigate("/")}>Go home</Button>
            </Flex>
        </Flex>
      
    </Flex>
  )
}

export default AddBene
