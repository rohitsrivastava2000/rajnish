import React, { useEffect, useState } from 'react';
import Layout from '../../components/shared/Layout/Layout';
import API from "../../services/API";
import moment from 'moment';
import Spinner from '../../components/shared/Spinner';
import { toast } from 'react-hot-toast';
import { useSelector } from 'react-redux';

const Organisations = () => {
  const { user } = useSelector((state) => state.auth);
  const [organisations, setOrganisations] = useState([]);
  const [donationRequests, setDonationRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedOrganisation, setSelectedOrganisation] = useState(null);
  const [showRequestModal, setShowRequestModal] = useState(false);

  // Fetch organisations with blood inventory
  const getOrganisations = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/donation-requests/organisations');
      
      if (data?.success) {
        setOrganisations(data.organisations || []);
      } else {
        console.log('API response:', data);
        setOrganisations([]);
      }
    } catch (error) {
      console.log('Error fetching organisations:', error);
      toast.error("Error fetching organisations");
      setOrganisations([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch donation requests for the donor (limit to last 6)
  const getDonationRequests = async () => {
    try {
      const { data } = await API.get('/donation-requests/donor');
      if (data?.success) {
        const allRequests = data.donationRequests || [];
        // Limit to last 6 requests
        setDonationRequests(allRequests.slice(0, 6));
      }
    } catch (error) {
      console.log(error);
      toast.error("Error fetching donation requests");
    }
  };

  useEffect(() => {
    getOrganisations();
    getDonationRequests();
  }, []);

  // Handle donation request
  const handleDonationRequest = async (organisationId) => {
    try {
      const { data } = await API.post('/donation-requests/create', {
        organisationId,
        bloodGroup: user.bloodGroup
      });
      
      if (data?.success) {
        toast.success("Donation request sent successfully!");
        getOrganisations(); // Refresh the list
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Error sending donation request");
    }
  };

  // Get blood group color
  const getBloodGroupColor = (bloodGroup) => {
    const colors = {
      'A+': 'bg-danger',
      'A-': 'bg-danger',
      'B+': 'bg-warning',
      'B-': 'bg-warning',
      'AB+': 'bg-info',
      'AB-': 'bg-info',
      'O+': 'bg-success',
      'O-': 'bg-success'
    };
    return colors[bloodGroup] || 'bg-secondary';
  };

  // Format blood quantity
  const formatBloodQuantity = (quantity) => {
    if (!quantity || quantity === 0) return '0 ml';
    if (quantity >= 1000) {
      return `${(quantity / 1000).toFixed(1)} L`;
    }
    return `${quantity} ml`;
  };

  return (
    <Layout>
      <div className="container mt-4">
        {/* Donation Requests Status */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Your Donation Requests Status</h5>
              </div>
              <div className="card-body">
                {donationRequests.length === 0 ? (
                  <p className="text-muted text-center">No donation requests found.</p>
                ) : (
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr className="table-active">
                          <th>Organisation</th>
                          <th>Blood Group</th>
                          <th>Request Date</th>
                          <th>Status</th>
                          <th>Response</th>
                        </tr>
                      </thead>
                      <tbody>
                        {donationRequests.map((request) => (
                          <tr key={request._id}>
                            <td>{request.organisation?.organisationName || 'N/A'}</td>
                            <td>
                              <span className="badge bg-danger">{request.bloodGroup}</span>
                            </td>
                            <td>{moment(request.requestDate).format('DD/MM/YYYY')}</td>
                            <td>
                              <span className={`badge ${
                                request.status === 'pending' ? 'bg-warning' : 
                                request.status === 'approved' ? 'bg-success' : 
                                request.status === 'rejected' ? 'bg-danger' : 
                                request.status === 'completed' ? 'bg-info' : 
                                'bg-secondary'
                              }`}>
                                {request.status === 'completed' ? 'Completed' : 
                                 request.status?.charAt(0).toUpperCase() + request.status?.slice(1)}
                              </span>
                            </td>
                            <td>
                              {request.responseNotes || '-'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-12">
            <h3>Browse Organisations</h3>
            <p className="text-muted">
              View all blood bank organisations, check their blood inventory, and send donation requests.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="d-flex justify-content-center align-items-center py-5">
            <Spinner size={80} />
          </div>
        ) : (
          <div className="row">
            {organisations.map((org) => (
              <div key={org._id} className="col-md-6 col-lg-4 mb-4">
                <div className="card h-100">
                  <div className="card-header bg-primary text-white">
                    <h5 className="mb-0">{org.organisationName}</h5>
                  </div>
                  <div className="card-body">
                    <div className="mb-3">
                      <p className="mb-1">
                        <strong>Contact:</strong> {org.phone || org.email}
                      </p>
                      <p className="mb-1">
                        <strong>Address:</strong> {org.address}, {org.city}
                      </p>
                      {org.website && (
                        <p className="mb-1">
                          <strong>Website:</strong> 
                          <a href={org.website} target="_blank" rel="noopener noreferrer" className="ms-1">
                            {org.website}
                          </a>
                        </p>
                      )}
                    </div>

                    <div className="mb-3">
                      <h6 className="text-muted">Blood Inventory:</h6>
                      <div className="row">
                        {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                          <div key={bg} className="col-6 mb-2">
                            <div className="d-flex align-items-center">
                              <span className={`badge ${getBloodGroupColor(bg)} me-2`}>
                                {bg}
                              </span>
                              <small className="text-muted">
                                {formatBloodQuantity(org.bloodInventory?.[bg] || 0)}
                              </small>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="d-grid">
                      <button
                        className="btn btn-success"
                        onClick={() => handleDonationRequest(org._id)}
                      >
                        <i className="fa-solid fa-heart me-2"></i>
                        Send Donation Request
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && organisations.length === 0 && (
          <div className="text-center py-5">
            <p className="text-muted">No organisations found.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Organisations;
