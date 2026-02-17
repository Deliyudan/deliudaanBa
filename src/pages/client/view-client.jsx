import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Grid,
  Typography,
  Button,
  IconButton,
  Tooltip,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Paper
} from '@mui/material';
import { Edit, Delete, Add, RemoveRedEye } from '@mui/icons-material';

// Project imports
import MainCard from 'components/MainCard';
import { useNavigate } from 'react-router';

export default function ViewClient() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState("")

  const navigate = useNavigate();

  // Fetch clients
  const fetchClients = async () => {
    try {
        const token = localStorage.getItem('token');
        const userRole = localStorage.getItem('role');
        setRole(userRole)
      const response = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/getAllClients`,{
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
      });
      setClients(response.data || []);
    } catch (error) {
      console.error('Failed to fetch clients:', error);
      alert('Failed to load clients.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  // Handle delete
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this client?')) return;
    // try {
     
    //   await axios.delete(`${import.meta.env.VITE_APP_BASE_API}/client/${id}`);
    //   setClients((prev) => prev.filter((client) => client._id !== id));
    //   alert('Client deleted successfully');
    // } catch (error) {
    //   console.error('Delete error:', error);
    //   alert('Failed to delete client.');
    // }
  };

  return (
    <MainCard
      title="Client List"
      secondary={
        <Button
          variant="contained"
          color="primary"
          startIcon={<Add />}
          onClick={() => {
            // Navigate to CreateClient page (adjust route as needed)
            navigate('/create-client');
          }}
        >
          Add Client
        </Button>
      }
    >
      {loading ? (
        <Typography>Loading clients...</Typography>
      ) : clients.length === 0 ? (
        <Typography>No clients found.</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>API Key</TableCell>
                <TableCell>Server IP</TableCell>
                <TableCell>Server URL</TableCell>
                <TableCell>Prod</TableCell>
                <TableCell>Created At</TableCell>
                {
                  role === "Admin" ? (<><TableCell align="right">Actions</TableCell></>) : null
                }
                
              </TableRow>
            </TableHead>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client._id}>
                  <TableCell>{client.name}</TableCell>
                  <TableCell>{client.api_key}</TableCell>
                  <TableCell>{client.client_server_ip}</TableCell>
                  <TableCell>{client.callback_url}</TableCell>
                  <TableCell>{client.is_prod ? 'Yes' : 'No'}</TableCell>
                  <TableCell>{new Date(client.createdAt).toLocaleString()}</TableCell>
                  {
                    role === "Admin" ? (<>
                    <TableCell align="right">
                    <Tooltip title="View">
                      <IconButton
                        color="warning"
                        onClick={() => {
                          // Navigate to edit page (adjust route as needed)
                          navigate(`/client-details/${client._id}`);
                        }}
                      >
                        <RemoveRedEye />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Edit">
                      <IconButton
                        color="primary"
                        onClick={() => {
                          // Navigate to edit page (adjust route as needed)
                          navigate(`/edit-client/${client._id}`);
                        }}
                      >
                        <Edit />
                      </IconButton>
                    </Tooltip>
                    {/* <Tooltip title="Delete">
                      <IconButton
                        color="error"
                        onClick={() => handleDelete(client._id)}
                      >
                        <Delete />
                      </IconButton>
                    </Tooltip> */}
                  </TableCell>
                    </>) : null
                  }
                  
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </MainCard>
  );
}
