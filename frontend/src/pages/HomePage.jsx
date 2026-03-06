import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import api from '../lib/axios.js';
import toast from 'react-hot-toast';
import VisitorCard from '../components/VisitorCard.jsx';
import VisitorNotFound from '../components/VisitorNotFound.jsx';

const HomePage = () => {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPurpose, setSelectedPurpose] = useState('');

  useEffect(() => {
    const fetchVisitors = async () => {
      try {
        const res = await api.get('/visitors');
        setVisitors(res.data);
      } catch (error) {
        console.log("Error fetching visitors");
        toast.error("Failed to load visitors");
      } finally {
        setLoading(false);
      }
    };

    fetchVisitors();
  }, []);

  // Filter Logic (Search + Dropdown)
  const filteredVisitors = visitors.filter((visitor) => {
    const matchesSearch =
      visitor.visitorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      visitor.purpose.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPurpose =
      selectedPurpose === '' || visitor.purpose === selectedPurpose;

    return matchesSearch && matchesPurpose;
  });

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto p-4 mt-6">

        {/* Search + Dropdown */}
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          
          {/* Search Input */}
          <input type="text" placeholder="Search by Name or Purpose" className="input input-bordered w-full" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />

          {/* Purpose Dropdown */}
          <select
            className="select select-bordered w-full md:w-60"
            value={selectedPurpose}
            onChange={(e) => setSelectedPurpose(e.target.value)}
          >
            <option value="">All Purpose</option>
            <option value="Patient Visit">Patient Visit</option>
            <option value="Meeting">Meeting</option>
            <option value="Emergency">Emergency</option>
            <option value="Check-up">Check-up</option>
          </select>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center text-primary py-10">
            Loading visitors...
          </div>
        )}

        {/* No Visitors Found */}
        {!loading && filteredVisitors.length === 0 && (
          <VisitorNotFound />
        )}

        {/* Visitor Cards */}
        {!loading && filteredVisitors.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVisitors.map((visitor) => (
              <VisitorCard
                key={visitor._id}
                visitor={visitor}
                setVisitors={setVisitors}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default HomePage;