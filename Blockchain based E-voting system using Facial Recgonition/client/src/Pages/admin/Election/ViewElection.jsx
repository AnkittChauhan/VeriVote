import React, { useEffect, useState } from "react";
import BasicTable from "../../../Components/BasicTable";
import ContentHeader from "../../../Components/ContentHeader";
import "../../../style.css";
import axios from "axios";
import { serverLink } from "../../../Data/Variables";
import { Trash2 } from "lucide-react";
import { Alert, Snackbar } from "@mui/material";

const ViewElection = () => {
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);

  const columns = [
    { field: "_id", headerName: "Id", width: 220, hide: true },
    { field: "name", headerName: "Name", width: 220 },
    { field: "candidates", headerName: "Candidates", width: 220 },
    {
      field: "delete",
      headerName: "Delete",
      width: 80,
      renderCell: (params) => {
        const deleteBtn = () => {
          const link = serverLink + "election/delete/" + params.row._id;
          axios.get(link);
          setOpen(true);
        };
        return (
          <button
            type="button"
            onClick={deleteBtn}
            className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors cursor-pointer"
            title="Delete Election"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        );
      },
    },
  ];

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpen(false);
  };

  useEffect(() => {
    async function getData() {
      try {
        let res = await axios.get(serverLink + "elections");
        let users = res.data;
        setData(users || []);
      } catch (err) {
        console.error("Error loading elections:", err);
      }
    }
    getData();
  }, [open]);

  return (
    <div className="admin__content space-y-6">
      <ContentHeader title="Add Election" link="/admin/election/add" />
      <div className="rounded-2xl border border-slate-750 bg-slate-900/80 backdrop-blur-md overflow-hidden shadow-xl">
        <BasicTable columns={columns} rows={data} />
      </div>
        <Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
          <Alert onClose={handleClose} severity="error" sx={{ width: "100%" }}>
            Election Deleted
          </Alert>
        </Snackbar>
      </div>
  );
};

export default ViewElection;
