import React, { useEffect, useState } from "react";
import axios from "../../api/axios";
import CreateRequest from "./CreateRequest"; // ✅ Correct path

const MyRequests = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    axios.get("/requests/my")
      .then(res => setRequests(res.data))
      .catch(err => console.error("Failed to fetch requests:", err));
  }, []);

  return (
    <div>
      <h2>My Requests</h2>
      {requests.map(req => (
        <div key={req._id}>
          <p>{req.serviceType} - {req.status}</p>
          <p>{req.description}</p>
        </div>
      ))}
    </div>
  );
};

export default MyRequests;
// import React, { useEffect, useState } from 'react';
// import axios from '../../api/axios';
// import CreateRequest from './components/Requests/CreateRequest';

// const MyRequests = () => {
//   const [requests, setRequests] = useState([]);

//   useEffect(() => {
//     axios.get('/requests/my')
//       .then(res => setRequests(res.data))
//       .catch(err => alert('Failed to fetch requests'));
//   }, []);

//   return (
//     <div>
//       <h2>My Requests</h2>
//       {requests.map(req => (
//         <div key={req._id}>
//           <p>{req.serviceType} - {req.status}</p>
//           <p>{req.description}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default MyRequests;