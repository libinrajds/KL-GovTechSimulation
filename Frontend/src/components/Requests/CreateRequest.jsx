import React, { useState } from 'react';
import axios from '../../api/axios';

const CreateRequest = () => {
  const [form, setForm] = useState({
    serviceType: '', description: '', feeAmount: ''
  });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('/requests', form);
      alert('Request submitted');
    } catch (err) {
      alert(err.response?.data?.error || 'Submission failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <select name="serviceType" onChange={handleChange} required>
        <option value="">Select Service</option>
        <option value="Water">Water</option>
        <option value="Electricity">Electricity</option>
        <option value="Sanitation">Sanitation</option>
        <option value="Road Repair">Road Repair</option>
        <option value="Other">Other</option>
      </select>
      <textarea name="description" placeholder="Description" onChange={handleChange} required />
      <input name="feeAmount" placeholder="Fee Amount" onChange={handleChange} required />
      <button type="submit">Submit</button>
    </form>
  );
};

export default CreateRequest;