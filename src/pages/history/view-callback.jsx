import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Typography,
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
import { Delete } from '@mui/icons-material';

// Project imports
import MainCard from 'components/MainCard';

export default function ViewCallback() {
  const [callbacks, setCallbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchCallbacks = async (pageNumber = 1) => {
    setLoading(true);
    try {
        const token = localStorage.getItem('token');
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_API}/getAllCallback?page=${pageNumber}&limit=10`,{
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        }
      );

      if (response.data && response.data.status) {
        setCallbacks(response.data.data || []);
        setTotalPages(response.data.totalPages || 1);
        setPage(response.data.currentPage || 1);
      } else {
        setCallbacks([]);
        setTotalPages(1);
      }
    } catch (error) {
       if (error.response && error.response.status === 401) {
      // 🔒 Unauthorized — remove token and redirect
      localStorage.removeItem('token');
      alert('Session expired or unauthorized. Please log in again.');
      window.location.href = '/login'; // change this if your login path is different
    } else {
      alert('Failed to load clients.');
    }
      setCallbacks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCallbacks(page);
  }, [page]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this callback record?')) return;
    try {
      await axios.delete(`${import.meta.env.VITE_APP_BASE_API}/callback/${id}`);
      fetchCallbacks(page);
      alert('Callback record deleted successfully');
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete callback record.');
    }
  };

  const handlePageChange = (_, value) => {
    setPage(value);
  };

  return (
    <MainCard title="Callback Records">
      {loading ? (
        <Typography>Loading callbacks...</Typography>
      ) : callbacks.length === 0 ? (
        <Typography>No callback data found.</Typography>
      ) : (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Member Account</TableCell>
                  <TableCell>Game Round</TableCell>
                  <TableCell>Bet Amount</TableCell>
                  <TableCell>Win Amount</TableCell>
                  <TableCell>Currency</TableCell>
                  <TableCell>Timestamp</TableCell>
                  <TableCell>Created At</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {callbacks.map((record) => (
                  <TableRow key={record._id}>
                    <TableCell>{record.member_account}</TableCell>
                    <TableCell>{record.game_round}</TableCell>
                    <TableCell>{record.bet_amount}</TableCell>
                    <TableCell>{record.win_amount}</TableCell>
                    <TableCell>{record?.raw?.currency_code}</TableCell>
                    <TableCell>
                      {record.timestamp
                        ? new Date(record.timestamp).toLocaleString()
                        : '-'}
                    </TableCell>
                    <TableCell>
                      {new Date(record.createdAt).toLocaleString()}
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip title="Delete">
                        <IconButton
                          color="error"
                          onClick={() => handleDelete(record._id)}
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
