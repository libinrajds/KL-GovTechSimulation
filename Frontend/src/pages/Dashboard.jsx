import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Button, Grid, Paper } from "@mui/material";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user) {
    return (
      <Box textAlign="center" mt={8}>
        <Typography variant="h5">Please log in to access the dashboard.</Typography>
        <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate("/login")}>
          Go to Login
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome, {user.name}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Role: {user.role}
        </Typography>
      </Paper>

      <Grid container spacing={3}>
        {user.role === "Citizen" && (
          <>
            <Grid item xs={12} sm={6}>
              <Button
                fullWidth
                variant="contained"
                onClick={() => navigate("/create-request")}
              >
                Create Service Request
              </Button>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => navigate("/my-requests")}
              >
                View My Requests
              </Button>
            </Grid>
          </>
        )}

        {user.role === "Officer" && (
          <Grid item xs={12}>
            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate("/all-requests")}
            >
              Manage All Requests
            </Button>
          </Grid>
        )}

        {user.role === "Admin" && (
          <>
            <Grid item xs={12} sm={6}>
              <Button
                fullWidth
                variant="contained"
                onClick={() => navigate("/audit-logs")}
              >
                View Audit Logs
              </Button>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => navigate("/all-requests")}
              >
                View All Requests
              </Button>
            </Grid>
          </>
        )}
      </Grid>
    </Box>
  );
};

export default Dashboard;

// import React, { useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { Button, Typography, Box } from "@mui/material";
// import { AuthContext } from "../context/AuthContext";

// import CreateRequest from "../components/Requests/CreateRequest";
// import MyRequests from "../components/Requests/MyRequests";
// import AllRequests from "../components/Requests/AllRequests";

// const Dashboard = () => {
//   const { user } = useContext(AuthContext);
//   const navigate = useNavigate();

//   if (!user) {
//     return (
//       <Box textAlign="center" mt={5}>
//         <Typography variant="h5">Please log in to access the dashboard.</Typography>
//         <Button variant="contained" onClick={() => navigate('/login')} sx={{ mt: 2 }}>
//           Go to Login
//         </Button>
//       </Box>
//     );
//   }

//   return (
//     <Box textAlign="center" mt={5}>
//       <Typography variant="h4" gutterBottom>
//         Welcome, {user.name}
//       </Typography>
//       <Typography variant="subtitle1" gutterBottom>
//         Role: {user.role}
//       </Typography>

//       {user.role === 'Citizen' && (
//         <Box mt={3}>
//           <Button variant="contained" onClick={() => navigate('/create-request')} sx={{ m: 1 }}>
//             Create Service Request
//           </Button>
//           <Button variant="outlined" onClick={() => navigate('/my-requests')} sx={{ m: 1 }}>
//             View My Requests
//           </Button>
//         </Box>
//       )}

//       {user.role === 'Officer' && (
//         <Box mt={3}>
//           <Button variant="contained" onClick={() => navigate('/all-requests')} sx={{ m: 1 }}>
//             Manage All Requests
//           </Button>
//         </Box>
//       )}

//       {user.role === 'Admin' && (
//         <Box mt={3}>
//           <Button variant="contained" onClick={() => navigate('/audit-logs')} sx={{ m: 1 }}>
//             View Audit Logs
//           </Button>
//           <Button variant="outlined" onClick={() => navigate('/all-requests')} sx={{ m: 1 }}>
//             View All Requests
//           </Button>
//         </Box>
//       )}
//     </Box>
//   );
// };

// export default Dashboard;