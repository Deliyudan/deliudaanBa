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
  Paper,
  Pagination,
  Stack
} from '@mui/material';
import { Edit, Delete, Add } from '@mui/icons-material';

// Project imports
import MainCard from 'components/MainCard';

export default function ViewUsers() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchClients = async (pageNumber = 1) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token'); //
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_API}/getAllUsers?page=${pageNumber}&limit=10`,{
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        }
      );

      if (response.data && response.data.status) {
        setClients(response.data.data || []);
        setTotalPages(response.data.totalPages || 1);
        setPage(response.data.currentPage || 1);
      } else {
        setClients([]);
        setTotalPages(1);
      }
    } catch (error) {
      console.error('Failed to fetch clients:', error);
      alert('Failed to load clients.');
      setClients([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients(page);
  }, [page]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this client?')) return;
    // try {
    //   await axios.delete(`${import.meta.env.VITE_APP_BASE_API}/client/${id}`);
    //   // Refetch current page after deletion
    //   fetchClients(page);
    //   alert('Client deleted successfully');
    // } catch (error) {
    //   console.error('Delete error:', error);
    //   alert('Failed to delete client.');
    // }
  };

  const handlePageChange = (_, value) => {
    setPage(value);
  };

  return (
    <MainCard
      
    >
      {loading ? (
        <Typography>Loading clients...</Typography>
      ) : clients.length === 0 ? (
        <Typography>No clients found.</Typography>
      ) : (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Member Account</TableCell>
                  <TableCell>Balance</TableCell>
                  <TableCell>Created At</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {clients.map((client) => (
                  <TableRow key={client._id}>
                    <TableCell>{client.member_account}</TableCell>
                    <TableCell>{client.balance}</TableCell>
                    <TableCell>
                      {new Date(client.createdAt).toLocaleString()}
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip title="Edit">
                        <IconButton
                          color="primary"
                          onClick={() => {
                            window.location.href = `/edit-client/${client._id}`;
                          }}
                        >
                          <Edit />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton
                          color="error"
                          onClick={() => handleDelete(client._id)}
                        >
                          <Delete />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination Controls */}
          <Stack spacing={2} mt={2} alignItems="center">
            <Pagination
              count={totalPages}
              page={page}
              onChange={handlePageChange}
              color="primary"
            />
          </Stack>
        </>
      )}
    </MainCard>
  );
}
