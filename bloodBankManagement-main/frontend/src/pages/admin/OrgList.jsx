import React, { useEffect, useState } from "react";
import Layout from "../../components/shared/Layout/Layout";
import moment from "moment";
import API from "../../services/API";
import Spinner from '../../components/shared/Spinner';
import { toast } from 'react-hot-toast';

const OrgList = () => {
  const [data, setData] = useState([]);
  const [temp, setTemp] = useState(false);
  //find organisation records
  const getOrganisations = async () => {
    try {
      const { data } = await API.get("/admin/org-list");
      console.log(data);
      if (data?.success) {
        setData(data?.orgData);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setTemp(false);
    }
  };

  useEffect(() => {
    setTemp(true);
    getOrganisations();
  }, []);

  //DELETE FUNCTION
  const handelDelete = async (id) => {
    try {
      let answer = window.prompt(
        "Are You Sure Want To Delete This Organisation",
        "Sure"
      );
      if (!answer) return;
              const { data } = await API.delete(`/admin/delete-donor/${id}`);
      toast.success(data?.message);
      window.location.reload();
    } catch (error) {
      console.log(error);
      toast.error("Error deleting organisation");
    }
  };

  // BLOCK/UNBLOCK FUNCTION
  const handleBlockUnblock = async (id, currentStatus) => {
    try {
      const action = currentStatus === 'blocked' ? 'unblock' : 'block';
      const answer = window.confirm(
        `Are you sure you want to ${action} this organisation?`
      );
      if (!answer) return;
      
      const { data } = await API.put(`/admin/block-unblock/${id}`, {
        action: action
      });
      
      if (data?.success) {
        toast.success(data.message);
        getOrganisations(); // Refresh the list
      }
    } catch (error) {
      console.log(error);
      toast.error(`Error ${currentStatus === 'blocked' ? 'unblocking' : 'blocking'} organisation`);
    }
  };

  return (
    <Layout>
      {temp ? (
        <div className="d-flex justify-content-center align-items-center"><Spinner size={80} /></div>
      ) : (
        <div className="container mt-3">
          <table className="table ">
            <thead>
              <tr className="table-active">
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Phone</th>
                <th scope="col">Status</th>
                <th scope="col">Date</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {data?.map((record) => (
                <tr key={record._id}>
                  <td>{record.organisationName}</td>
                  <td>{record.email}</td>
                  <td>{record.phone}</td>
                  <td>
                    <span className={`badge ${record.status === 'blocked' ? 'bg-danger' : 'bg-success'}`}>
                      {record.status === 'blocked' ? 'Blocked' : 'Active'}
                    </span>
                  </td>
                  <td>{moment(record.createdAt).format("DD/MM/YYYY hh:mm A")}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className={`btn btn-sm ${record.status === 'blocked' ? 'btn-success' : 'btn-warning'}`}
                        onClick={() => handleBlockUnblock(record._id, record.status)}
                      >
                        {record.status === 'blocked' ? 'Unblock' : 'Block'}
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                          onClick={() => handelDelete(record._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Layout>
  );
};

export default OrgList;
