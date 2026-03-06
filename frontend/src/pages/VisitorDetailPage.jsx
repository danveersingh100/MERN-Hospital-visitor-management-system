import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { LoaderIcon, Trash2Icon, ArrowLeftIcon, FileSliders } from "lucide-react";

const VisitorDetailPage = () => {
    const [visitor, setVisitor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const navigate = useNavigate()
    const { id } = useParams();

    useEffect(() => {
        const fetchVisitor = async () => {
            try {
                const res = await api.get(`/visitors/${id}`);
                setVisitor(res.data);
            } catch (error) {
                console.error("Error fetching visitor", error);
                toast.error("Failed to fetch the visitor");
            } finally {
                setLoading(false);
            }
        };
        fetchVisitor();
    }, [id]);

    const handleDelete = async () => {
        if (!window.confirm("Are you sure want to delete this visitor?")) return;
        try {
            await api.delete(`/visitors/${id}`);
            toast.success("Visitor deleted successfully");
            navigate("/");
        } catch (error) {
            console.error("Error deleting visitor", error);
            toast.error("Failed to delete visitor");
        }
    };

    const handleSave = async () => {
        if (!visitor.visitorName.trim() || !visitor.email.trim()) {
            toast.error("Please add name and email");
            return;
        }
        setSaving(true);
        try {
            await api.put(`/visitors/${id}`, { visitorName: visitor.visitorName, email: visitor.email, visitTo: visitor.visitTo, entryTime: visitor.entryTime, purpose: visitor.purpose, phone: visitor.phone });
            toast.success("visitor updated successfully");
            navigate("/")
        } catch (error) {
            console.error("Error updating visitor", error);
            toast.error("failed to update visitor");
        } finally {
            setSaving(false);
        }
    };
    if (loading) {
        return (
            <div className="min-h-screen bg-base-200 flex items-center justify-center">
                <LoaderIcon className="animate-spin size-10" />
            </div>
        );
    }
    return (
        <div className="min-h-screen bg-base-200">
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-2xl mx-auto">
                    {/* HEADER */}
                    <div className="flex items-center justify-between mb-6">
                        <Link to="/" className="btn btn-ghost">
                            <ArrowLeftIcon className="h-5 w-5" /> Back to Visitors</Link>

                        <button onClick={handleDelete} className="btn btn-error btn-outline">
                            <Trash2Icon className="h-5 w-5" /> Delete Visitor
                        </button>
                    </div>
                    {/* FORM CARD */}
                    <div className="card bg-base-100 shadow-lg">
                        <div className="card-body">
                            {/* name */}
                            <div className="form-control mb-4">
                                <label className="label">
                                    <span className="label-text"> Name</span>
                                </label>
                                <input type="text" placeholder="Visitor Name" className="input input-bordered" value={visitor.visitorName} onChange={(e) => setVisitor({ ...visitor, visitorName: e.target.value })} />
                            </div>
                            {/*email */}
                            <div className="form-control mb-4">
                                <label className="label"><span className="label-text">email</span>
                                </label>
                                <input type="text" placeholder="Visitor Email" className="input input-bordered" value={visitor.email} onChange={(e) => setVisitor({ ...visitor, email: e.target.value })} />
                            </div>
                            {/* Phone */}
                            <div className="form-control mb-6">
                                <label className="label">
                                    <span className="label-text">Phone</span>
                                </label>
                                <input type="tel" placeholder="Phone_no." className="input input-bordered" value={visitor.phone} onChange={(e) => setVisitor({ ...visitor, phone: e.target.value })} />
                            </div>

                            {/* VisitTo */}

                            <div className="form-control mb-4">
                                <label className="label"><span className="label-text">VisitTo</span>
                                </label>
                                <input type="text" placeholder="VisitTo" className="input input-bordered" value={visitor.visitTo} onChange={(e) => setVisitor({ ...visitor, visitTo: e.target.value })} />
                            </div>

                            {/* Entry Time */}
                            <div className="form-control mb-4">
                                <label className="label">
                                    <span className="label-text">Entry Time</span>
                                </label>
                                <input
                                    type="datetime-local"
                                    className="input input-bordered"
                                    value={visitor.entryTime}
                                    onChange={(e) =>
                                        setVisitor({ ...visitor, entryTime: e.target.value })
                                    }
                                />
                            </div>

                            {/* Purpose */}
                            <div className="form-control mb-4">
                                <label className="label"><span className="label-text">Purpose</span>
                                </label>
                                <input type="text" placeholder="Purpose" className="input input-bordered" value={visitor.purpose} onChange={(e) => setVisitor({ ...visitor, purpose: e.target.value })} />
                            </div>

                              {/* ACTION */}
                            <div className="card-actions justify-end">
                                <button className="btn btn-primary" disabled={saving}
                                    onClick={handleSave}>
                                    {saving ? "Saving...." : "Save changes"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default VisitorDetailPage