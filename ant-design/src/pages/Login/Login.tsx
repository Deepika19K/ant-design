import Link from "antd/es/typography/Link"
import { LoginStyles } from "./LoginStyles"
import { Button, Checkbox, Flex, Input, Typography } from "antd"
import {useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

type User = {
  userCrn: string;
  role: string;
};

const Login = () => {

    const [users, setUsers] = useState<User[]>([]);
    const [showUsers, setShowUsers] = useState(false);
    const navigate = useNavigate();
    const handleEasyLogin = async () => {
    try {
      const response = await axios.get("/data.json");
      const usersList = Object.values(response.data as any).map((user:any) => ({
        userCrn: user.userCrn,
        role: user.userRoles[0],
      }));
      setUsers(usersList);
      setShowUsers(true);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };
    const handleUserSelect = (user: User) => {
      navigate("/", {
        state: {
          userRole: user.role,
          userCrn: user.userCrn,
        },
      });
    };
  return (
    <Flex vertical style={LoginStyles.pageContainer}>
      <Flex vertical style={LoginStyles.loginCard}>
        <Typography style={LoginStyles.heading}>Login into Kotak</Typography>
        <Input placeholder="Corp CRN *" required style={LoginStyles.textField}/>
        <Input required placeholder="User CRN *" style={LoginStyles.textField}/>

        <Flex justify="space-between" style={LoginStyles.rememberSection}>
          <Flex align="center">
              <Checkbox style={LoginStyles.checkboxLabel}>Remember me</Checkbox>
            </Flex>
          <Typography style={LoginStyles.virtualKeypad}>Use virtual keypad</Typography>
        </Flex>
        <Link href="#" style={LoginStyles.generatePassword}>Generate Password?</Link>
        <Typography style={LoginStyles.termsText}>By clicking on 'Next', you accept that you have read our
          <Link style={LoginStyles.linkText}> Terms & Conditions Privacy Policy Tips for Safe Banking </Link>
        </Typography>

        <Flex style={LoginStyles.bottomSection}>
          <Flex flex={1}>
          <Button style={LoginStyles.easyLoginBtn} onClick={handleEasyLogin}>Easy Login</Button>
          </Flex>
          <Button disabled style={LoginStyles.nextBtn}>Next</Button>
        </Flex>

        {showUsers && (
        <Flex vertical style={LoginStyles.optionsBox}>
          <Flex vertical style={LoginStyles.optionsCard}>
            {users.map((user, index) => (
              <Flex vertical key={index} style={LoginStyles.optionsText} onClick={() => handleUserSelect(user)}>
                <Typography>
                  {user.userCrn}/{user.role}
                </Typography>
              </Flex>
            ))}
          </Flex>
        </Flex>
        )}
      </Flex>
    </Flex>
  )
}

export default Login
