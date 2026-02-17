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
import { Delete, OpenInNew } from '@mui/icons-material';

// Project imports
import MainCard from 'components/MainCard';

export default function ViewGameSession() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchSessions = async (pageNumber = 1) => {
    setLoading(true);
    try {

        const token = localStorage.getItem('token');
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_API}/getAllGameSession?page=${pageNumber}&limit=10`,{
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        }
      );

      if (response.data && response.data.status) {
        setSessions(response.data.data || []);
        setTotalPages(response.data.totalPages || 1);
        setPage(response.data.currentPage || 1);
      } else {
        setSessions([]);
        setTotalPages(1);
      }
    } catch (error) {
      console.error('Failed to fetch game sessions:', error);
      alert('Failed to load game sessions.');
      setSessions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions(page);
  }, [page]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this game session?')) return;
    try {
      await axios.delete(`${import.meta.env.VITE_APP_BASE_API}/game-session/${id}`);
      fetchSessions(page);
      alert('Game session deleted successfully');
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete game session.');
    }
  };

  const handlePageChange = (_, value) => {
    setPage(value);
  };

  return (
    <MainCard title="Game Sessions">
      {loading ? (
        <Typography>Loading game sessions...</Typography>
      ) : sessions.length === 0 ? (
        <Typography>No game sessions found.</Typography>
      ) : (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Member Account</TableCell>
                  <TableCell>Credit Amount</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Launch URL</TableCell>
                  <TableCell>Timestamp</TableCell>
                  <TableCell>Created At</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sessions.map((session) => (
                  <TableRow key={session._id}>
                    <TableCell>{session.member_account}</TableCell>
                    <TableCell>{session.credit_amount}</TableCell>
                    <TableCell>{session.status}</TableCell>
                    <TableCell>
                      {session.launch_data?.payload?.game_launch_url ? (
                        <a
                          href={session.launch_data.payload.game_launch_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Open
                        </a>
                      ) : (
                        '-'
                      )}
                    </TableCell>
                    <TableCell>
                      {session.timestamp
                        ? new Date(parseInt(session.timestamp)).toLocaleString()
                        : '-'}
                    </TableCell>
                    <TableCell>
                      {new Date(session.createdAt).toLocaleString()}
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip title="Open Game URL">
                        <span>
                          {session.launch_data?.payload?.game_launch_url && (
                            <IconButton
                              color="primary"
                              component="a"
                              href={session.launch_data.payload.game_launch_url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <OpenInNew />
                            </IconButton>
                          )}
                        </span>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton
                          color="error"
                          onClick={() => handleDelete(session._id)}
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
