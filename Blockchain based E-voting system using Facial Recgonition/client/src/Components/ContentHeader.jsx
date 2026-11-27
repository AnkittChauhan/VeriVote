import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Plus, Home } from "lucide-react";

const ContentHeader = (props) => {
  const location = useLocation();
  const url = location.pathname;
  const adminIndex = url.indexOf("/admin");
  const subPath = adminIndex !== -1 ? url.substring(adminIndex + 7) : "";
  const pathParts = subPath ? subPath.split("/").filter(Boolean) : [];

  return (
    <div className="pb-6 mb-6 border-b border-slate-850 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      {/* Breadcrumb Path */}
      <nav className="flex items-center gap-2 text-xs font-medium text-slate-400">
        <Link
          to="/admin/dashboard"
          className="flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Dashboard</span>
        </Link>

        {pathParts.map((item, index) => {
          const isLast = index === pathParts.length - 1;
          const label = item.charAt(0).toUpperCase() + item.slice(1);
          return (
            <React.Fragment key={index}>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              {isLast ? (
                <span className="text-cyan-400 font-semibold">{label}</span>
              ) : (
                <span className="text-slate-400">{label}</span>
              )}
            </React.Fragment>
          );
        })}
      </nav>

      {/* Action Button */}
      {props.title && props.link && (
        <Link
          to={props.link}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-all self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{props.title}</span>
        </Link>
      )}
    </div>
  );
};

export default ContentHeader;
