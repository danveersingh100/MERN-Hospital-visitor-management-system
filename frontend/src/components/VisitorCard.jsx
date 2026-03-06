

import { Link, useLocation } from "react-router";
import { User, Phone, Mail, FileText, UserCheck, Clock, Edit2, Trash2,} from "lucide-react";
import { formatDateTime } from "../lib/utils";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { useState } from "react";

const VisitorCard = ({ visitor, setVisitors }) => {
  const [showModal, setShowModal] = useState(false);
  const location = useLocation();
  const isActive = location.pathname === `/visitor/${visitor._id}`;

  const handleDelete = async () => {
    try {
      await api.delete(`/visitors/${visitor._id}`);
      setVisitors((prev) => prev.filter((b) => b._id !== visitor._id));
      toast.success("Visitor deleted successfully");
    } catch {
      toast.error("Failed to delete visitor");
    } finally {
      setShowModal(false);
    }
  };

  return (
    <>
      {/* CARD */}
      <Link
        to={`/visitor/${visitor._id}`}
        className={`relative block rounded-xl bg-base-100 p-4 border transition-all duration-200 
        ${isActive ? "border-primary shadow-lg" : "border-base-300"} 
        hover:border-primary hover:shadow-xl`}
      >
        {/* Top Row */}
        <div className="flex justify-between items-start">
          <p className="text-xs text-base-content/60 truncate">
            {visitor._id}
          </p>
          <span className="badge badge-secondary">
            {visitor.purpose}
          </span>
        </div>

        {/* Name */}
        <div className="flex items-center gap-2 mt-2">
          <User className="size-4 text-primary/80" />
          <p className="font-medium text-base-content line-clamp-1">
            {visitor.visitorName}
          </p>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-2 text-base-content/70">
          <Phone className="size-4 text-primary/80" />
          <p className="text-sm line-clamp-1">
            {visitor.phone}
          </p>
        </div>

        {/* Email */}
        <div className="flex items-center gap-2 text-base-content/70">
          <Mail className="size-4 text-primary/80" />
          <p className="text-sm line-clamp-1">
            {visitor.email}
          </p>
        </div>

        {/* Purpose */}
        <div className="flex items-center gap-2 text-base-content/70">
          <FileText className="size-4 text-primary/80" />
          <p className="text-sm line-clamp-1">
            {visitor.purpose}
          </p>
        </div>

        {/* Visit To */}
        <div className="flex items-center gap-2 text-base-content/70">
          <UserCheck className="size-4 text-primary/80" />
          <p className="text-sm line-clamp-1">
            {visitor.visitTo}
          </p>
        </div>

        {/* Entry Time */}
        <div className="flex items-center gap-2 text-base-content/70">
          <Clock className="size-4 text-secondary" />
          <p className="text-sm">
            {visitor.entryTime}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-between items-center">
          <span className="text-xs text-base-content/60">
            {formatDateTime(visitor.createdAt)}
          </span>

          <div className="flex items-center gap-4">
            {/* EDIT */}
            <div
              className="tooltip tooltip-warning"
              data-tip="Edit visitor"
            >
              <Edit2 className="size-4 text-warning hover:scale-110 transition" />
            </div>

            {/* DELETE */}
            <div
              className="tooltip tooltip-error"
              data-tip="Delete visitor"
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setShowModal(true);
                }}
                className="text-error hover:scale-110 transition"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </Link>

      {/* DELETE CONFIRMATION MODAL */}
      {showModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg text-error flex items-center gap-2">
              <Trash2 className="size-5" /> Delete Visitor
            </h3>

            <p className="py-4 text-base-content/70">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-base-content">
                "{visitor.visitorName}"
              </span>
              ? <br />
              This action cannot be undone.
            </p>

            <div className="modal-action">
              <button
                className="btn btn-ghost"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

              <button
                className="btn btn-error flex items-center gap-2"
                onClick={handleDelete}
              >
                <Trash2 className="size-4" /> Delete
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
};

export default VisitorCard;