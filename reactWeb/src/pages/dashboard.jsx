import React from 'react'
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function Dashboard() {
  const navigate = useNavigate();
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/dashboard", {
          withCredentials: true,
        });
        toast.info(`${res.data?.message}`);
        // set user context

      } catch (error) {
        // clear user context
        navigate('/login');
        if (error.response && error.response?.data?.message) {
          toast.error(`${error.response?.data?.message}`);
        } else {
          toast.error("something went wrong !");
        }
      }
    }
    fetchDashboard();
  }, [])
  return (
    <div>dashboard</div>
  )
}
