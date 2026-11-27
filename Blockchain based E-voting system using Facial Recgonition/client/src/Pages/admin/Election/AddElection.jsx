import React from "react";
import { Button, Grid, Paper, Typography, Alert } from "@mui/material";
import { Box } from "@mui/system";
import InputField from "../../../Components/Form/InputField";
import InputTags from "../../../Components/Form/InputTags";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ContentHeader from "../../../Components/ContentHeader";
import { serverLink } from "../../../Data/Variables";

const AddElection = () => {
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    const name = e.target.name.value;
    if (!name || !name.trim()) {
      setErrorMsg("Election name cannot be empty.");
      return;
    }
    const data = { name: name.trim(), candidates };
    console.log(data);

    axios
      .post(serverLink + "election/register", data)
      .then((res) => {
        console.log(res.status);
        if (res.status === 201) {
          navigate("/admin/election");
        } else {
          setErrorMsg(typeof res.data === "string" ? res.data : "Failed to create election.");
        }
      })
      .catch((err) => {
        console.error("Election creation error:", err);
        const msg =
          (typeof err.response?.data === "string"
            ? err.response?.data
            : err.response?.data?.message) ||
          "Network error or backend server unavailable. Please try again.";
        setErrorMsg(msg);
      });
  };

  return (
    <>
      <div className="admin__content">
        <ContentHeader />
        <div className="content">
          <form onSubmit={handleSubmit} method="POST">
            <Paper elevation={3}>
              <Box px={3} py={2}>
                <Typography variant="h6" align="center" margin="dense">
                  Add New Election
                </Typography>
                {errorMsg && (
                  <Box mt={2}>
                    <Alert severity="error">{errorMsg}</Alert>
                  </Box>
                )}
                <Grid container pt={3} spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <InputField label="name" name="name" fullWidth={true} />
                  </Grid>
                  <Grid item xs={12} sm={6}></Grid>
                  <Grid item xs={12} sm={6}>
                    <InputTags
                      setCandidates={setCandidates}
                      candidates={candidates}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}></Grid>
                </Grid>
                <Box mt={3}>
                  <Button type="submit" variant="contained" color="primary">
                    Save
                  </Button>
                </Box>
              </Box>
            </Paper>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddElection;
