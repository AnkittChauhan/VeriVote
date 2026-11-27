import React, { useEffect, useState } from "react";
import axios from "axios";
import { serverLink } from "../../../Data/Variables";
import BasicTable from "../../../Components/BasicTable";
import ContentHeader from "../../../Components/ContentHeader";
import { Edit2 } from "lucide-react";
import { Link } from "react-router-dom";

const ViewPhase = () => {
  const [data, setData] = useState("");
  const columns = [
    { field: "_id", headerName: "Id", width: 220, hide: true },
    { field: "name", headerName: "Name", width: 220 },
    { field: "candidates", headerName: "Candidates", width: 220, hide: true },
    { field: "currentPhase", headerName: "Phase", width: 220 },
    {
      field: "edit",
      headerName: "Edit",
      width: 80,
      renderCell: (params) => {
        const link = "edit/" + params.row._id;
        return (
          <Link
            to={link}
            className="p-1.5 rounded-lg text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors inline-flex items-center justify-center cursor-pointer"
            title="Edit Phase"
          >
            <Edit2 className="w-4 h-4" />
          </Link>
        );
      },
    },
  ];

  useEffect(() => {
    async function getData() {
      try {
        let link = serverLink + "elections";
        let res = await axios.get(link);
        let tmp = res.data;
        setData(tmp);
      } catch (err) {
        console.error("Error loading elections phase list:", err);
      }
    }
    getData();
  }, []);

  return (
    <>
      {data && (
        <div className="admin__content space-y-6">
          <ContentHeader />
          <div className="rounded-2xl border border-slate-750 bg-slate-900/80 backdrop-blur-md overflow-hidden shadow-xl">
            <BasicTable columns={columns} checkboxSelection rows={data} />
          </div>
        </div>
      )}
    </>
  );
};

export default ViewPhase;
