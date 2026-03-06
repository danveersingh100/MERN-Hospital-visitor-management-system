
import api from "../lib/axios";
import { ArrowLeftIcon } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";
import { isValidPhone, isValidEmail } from "../lib/utils";

const CreatePage = () => {
  const [visitorName, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [purpose, setPurpose] = useState("");
  const [visitTo, setVisitTo] = useState("");
  const [entryTime, setEntry] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    //  Phone Validation
    if (!isValidPhone(phone)) {
      toast.error("Enter valid 10-digit phone number starting with 6-9");
      setLoading(false);
      return;
    }

    //  Email Validation
    if (!isValidEmail(email)) {
      toast.error("Enter valid email address");
      setLoading(false);
      return;
    }

    try {
      await api.post("/visitors", { visitorName, email, purpose, visitTo, entryTime, phone});
      toast.success("Visitor created successfully!");
      navigate("/");
    } catch (error) {
      console.log("Error creating visitor", error);
      toast.error("Failed to create visitor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to="/" className="btn btn-ghost mb-6">
            <ArrowLeftIcon className="size-5" /> Back to visitors
          </Link>

          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">
                Create New Visitor
              </h2>

              <form onSubmit={handleSubmit}>
                {/* Name */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Name</span>
                  </label>
                  <input type="text" placeholder="Visitor Name" className="input input-bordered" value={visitorName} onChange={(e) => setName(e.target.value)} required/>
                </div>

                {/* Email */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Email</span>
                  </label>
                  <input type="email" placeholder="Visitor Email" className="input input-bordered" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>

                {/* Phone */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Phone</span>
                  </label>
                  <input type="tel" placeholder="Phone Number" className="input input-bordered" value={phone} maxLength={10} 
                  onChange={(e) => {
                      const numericValue = e.target.value.replace(
                        /[^0-9]/g,
                        ""
                      );
                      setPhone(numericValue);
                    }}
                    required
                  />
                </div>

                {/* Purpose */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Purpose</span>
                  </label>

                  <select className="select select-bordered" value={purpose} onChange={(e) => setPurpose(e.target.value)} required>
                    <option value="">Select Purpose</option>
                    <option value="Patient Visit">Patient Visit</option>
                    <option value="Meeting">Meeting</option>
                    <option value="Emergency">Emergency</option>
                    <option value="Check-up">Check-up</option>
                  </select>
                </div>

                {/* Entry Time */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Entry Time</span>
                  </label>
                  <input type="datetime-local" className="input input-bordered" value={entryTime} onChange={(e) => setEntry(e.target.value)} />
                </div>

                {/* Visit To */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Visit To</span>
                  </label>
                  <input type="text" placeholder="Visit To" className="input input-bordered" value={visitTo} onChange={(e) => setVisitTo(e.target.value)} required />
                </div>

                <div className="card-actions justify-end">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "Creating..." : "Create Visitor"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;