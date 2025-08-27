import React, { useEffect, useState } from 'react';
import axios from '../../api/axios';

const AllRequests = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    axios.get('/requests')
      .then(res => setRequests(res.data))
      .catch(err => alert('Failed to fetch requests'));
  }, []);

  return (
    <div>
      <h2>All Requests</h2>
      {requests.map(req => (
        <div key={req._id}>
          <p>{req.serviceType} - {req.status}</p>
          <p>{req.description}</p>
          <p>By: {req.userId.name} ({req.userId.email})</p>
        </div>
      ))}
    </div>
  );
};

export default AllRequests;