import * as React from "react";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";

export default function DataTable(props) {
  return (
    <div className="rounded-2xl border border-slate-750 bg-slate-900 overflow-hidden shadow-2xl p-2">
      <DataGrid
        getRowId={(row) => row._id}
        autoHeight
        rows={props.rows}
        pageSize={25}
        columns={props.columns}
        checkboxSelection={props.checkboxSelection ? false : true}
        disableSelectionOnClick
        components={{ Toolbar: GridToolbar }}
        sx={{
          border: "none",
          color: "#f8fafc",
          fontFamily: "inherit",
          "& .MuiDataGrid-cell": {
            borderColor: "#1e293b",
            color: "#f8fafc",
            fontSize: "0.8125rem",
          },
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: "#070b14",
            borderColor: "#334155",
            color: "#38bdf8",
            fontSize: "0.8125rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          },
          "& .MuiDataGrid-columnSeparator": {
            color: "#334155",
          },
          "& .MuiDataGrid-footerContainer": {
            backgroundColor: "#070b14",
            borderColor: "#334155",
            color: "#94a3b8",
          },
          "& .MuiTablePagination-root": {
            color: "#94a3b8",
          },
          "& .MuiButton-root": {
            color: "#38bdf8",
            fontSize: "0.75rem",
            fontWeight: 700,
          },
          "& .MuiCheckbox-root": {
            color: "#38bdf8",
          },
          "& .MuiDataGrid-toolbarContainer": {
            padding: "12px 16px",
            backgroundColor: "#070b14",
            borderBottom: "1px solid #1e293b",
          },
          "& .MuiDataGrid-row:hover": {
            backgroundColor: "rgba(56, 189, 248, 0.08)",
          },
        }}
      />
    </div>
  );
}
