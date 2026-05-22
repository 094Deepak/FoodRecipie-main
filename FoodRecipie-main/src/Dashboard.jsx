import React, { useState, useEffect } from 'react';
import "./Food.css";
import FoodRecipeApp from "./FoodRecipeApp";
import { Container, Typography, Box, Button, TextField, Paper, Modal } from "@mui/material";
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState(sessionStorage.getItem("username"));
  const [fullname, setFullname] = useState("");
  const [password, setPassword] = useState("");
  const [openSettings, setOpenSettings] = useState(false); // popup state

  useEffect(() => {
    if (!email) navigate("/"); // redirect if not logged in
  }, [email, navigate]);

  // ---------------- UPDATE USER ----------------
  const handleUpdate = async () => {
    if (!fullname || !password) {
      alert("Fullname and Password are required!");
      return;
    }

    const data = { fullname, password };

    try {
      const res = await fetch(`http://localhost:9091/users/update/${email}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const text = await res.text();
      const [code, message] = text.split("::");

      if (code === "200") alert("Profile Updated Successfully!");
      else alert("Update Failed: " + message);
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  // ---------------- DELETE USER ----------------
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete your account permanently?")) return;

    try {
      const res = await fetch(`http://localhost:9091/users/delete/${email}`, {
        method: "DELETE",
      });

      const text = await res.text();
      const [code, message] = text.split("::");

      if (code === "200") {
        alert("Account Deleted Successfully.");
        sessionStorage.clear();
        navigate("/");
      } else alert("Delete Failed: " + message);
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  // ---------------- LOGOUT ----------------
  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <Container className="app-container">
      {/* Top Buttons */}
      <Box display="flex" justifyContent="flex-end" mt={2} gap={2}>
        <Button variant="contained" color="primary" onClick={() => setOpenSettings(true)}>
          Settings
        </Button>
        <Button variant="contained" color="error" onClick={handleLogout}>
          Logout
        </Button>
      </Box>

      {/* Title */}
      <Box className="title-container" mt={4}>
        <Typography
          variant="h3"
          align="center"
          gutterBottom
          sx={{ fontFamily: "'Brush Script MT', cursive", fontWeight: 700 }}
        >
          The World Of Recipes
        </Typography>
        <img className="recipe-image" src="/itm/icon.jpg" alt="Food" />
      </Box>

      {/* Recipes Section */}
      <Box mt={4}>
        <FoodRecipeApp />
      </Box>

      {/* ---------------- SETTINGS MODAL ---------------- */}
      <Modal
        open={openSettings}
        onClose={() => setOpenSettings(false)}
        aria-labelledby="settings-modal-title"
        aria-describedby="settings-modal-description"
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400,
            bgcolor: 'background.paper',
            borderRadius: 2,
            boxShadow: 24,
            p: 4
          }}
        >
          <Typography id="settings-modal-title" variant="h5" align="center" mb={2}>
            Manage Your Account
          </Typography>

          <Typography variant="body1" align="center" mb={2}>
            Logged in as: <strong>{email}</strong>
          </Typography>

          <TextField
            fullWidth
            label="New Fullname"
            variant="outlined"
            sx={{ mb: 2 }}
            onChange={(e) => setFullname(e.target.value)}
          />

          <TextField
            fullWidth
            type="password"
            label="New Password"
            variant="outlined"
            sx={{ mb: 2 }}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            fullWidth
            variant="contained"
            color="success"
            sx={{ mb: 2 }}
            onClick={handleUpdate}
          >
            Update Profile
          </Button>

          <Button
            fullWidth
            variant="contained"
            color="error"
            onClick={handleDelete}
          >
            Delete Account
          </Button>
        </Box>
      </Modal>
    </Container>
  );
};

export default Dashboard;
