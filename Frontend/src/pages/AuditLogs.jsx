import React, { useEffect, useState } from "react";
import axios from "../api/axios";

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    axios.get("/audits")
      .then(res => setLogs(res.data))
      .catch(err => console.error("Failed to fetch audit logs:", err));
  }, []);

  return (
    <div>
      <h2>Audit Logs</h2>
      {logs.map(log => (
        <div key={log._id}>
          <p>{log.action}</p>
          <p>User: {log.userId?.name} ({log.userId?.email})</p>
          <p>{new Date(log.timestamp).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};

export default AuditLogs;

// import React, { useEffect, useState } from 'react';
// import axios from '../api/axios';
// import CreateRequest from './components/Requests/CreateRequest';

// const AuditLogs = () => {
//   const [logs, setLogs] = useState([]);

//   useEffect(() => {
//     axios.get('/audits')
//       .then(res => setLogs(res.data))
//       .catch(err => alert('Failed to fetch audit logs'));
//   }, []);

//   return (
//     <div>
//       <h2>Audit Logs</h2>
//       {logs.map(log => (
//         <div key={log._id}>
//           <p>{log.action}</p>
//           <p>User: {log.userId.name} ({log.userId.email})</p>
//           <p>{new Date(log.timestamp).toLocaleString()}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default AuditLogs;