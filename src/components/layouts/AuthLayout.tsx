import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <Box sx={{ 
      height: "100vh", 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center", 
      p: 2,
      bgcolor: "background.default"
    }}>
      <Outlet />
    </Box>
  );
};

export default AuthLayout;
