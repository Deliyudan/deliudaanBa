// material-ui
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid2';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Box from '@mui/material/Box';

// project imports
import MainCard from 'components/MainCard';
import AnalyticEcommerce from 'components/cards/statistics/AnalyticEcommerce';

import axios from 'axios';
import { useEffect, useState } from 'react';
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
import { useParams } from 'react-router';

// avatar style
const avatarSX = {
  width: 36,
  height: 36,
  fontSize: '1rem'
};

// action style
const actionSX = {
  mt: 0.75,
  ml: 1,
  top: 'auto',
  right: 'auto',
  alignSelf: 'flex-start',
  transform: 'none'
};

// ==============================|| DASHBOARD - DEFAULT ||============================== //

export default function ClientDetails() {
 const { id } = useParams();
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loading2, setLoading2] = useState(true);

  // Fetch clients
  const fetchClients = async () => {
    try {
      const token = localStorage.getItem('token'); //
      const response = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/getClientDashbordData/${id}`,{
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
      });
      setClients(response?.data?.data || []);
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


  const [callbacks, setCallbacks] = useState([]);
  const [User, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [page2, setPage2] = useState(1);
  const [totalPages2, setTotalPages2] = useState(1);

  const fetchCallbacks = async (pageNumber = 1) => {
    setLoading(true);
    try {
        const token = localStorage.getItem('token'); // or however you store your token

      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_API}/getClientDetailsBetHistoryData/${id}?page=${pageNumber}&limit=10`,
        {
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
  const fetchGetClientDetailsUserHistoryData = async (pageNumber = 1) => {
    setLoading2(true);
    try {
        const token = localStorage.getItem('token'); // or however you store your token

      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_API}/getClientDetailsUserHistoryData/${id}?page=${pageNumber}&limit=10`,
        {
       headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
      }
      );

      if (response.data && response.data.status) {
        setUsers(response.data.data || []);
        setTotalPages2(response.data.totalPages || 1);
        setPage2(response.data.currentPage || 1);
      } else {
        setUsers([]);
        setTotalPages2(1);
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
      setUsers([]);
    } finally {
      setLoading2(false);
    }
  };

  useEffect(() => {
    fetchCallbacks(page);
    fetchGetClientDetailsUserHistoryData(page2)
  }, [page,page2]);


  const handlePageChange = (_, value) => {
    setPage(value);
  };
  const handlePageChange2 = (_, value) => {
    setPage2(value);
  };

  function formatINR(amount) {
    if (amount === undefined || amount === null) return '₹0';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(amount);
  }

  return (
    <Grid container rowSpacing={4.5} columnSpacing={2.75}>
      {/* row 1 */}
      <Grid sx={{ mb: -2.25 }} size={12}>
        <Typography variant="h5">Dashboard</Typography>
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <AnalyticEcommerce title="Total Client" count={clients?.total_user}  />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <AnalyticEcommerce title="Total Bet" count={formatINR(clients?.total_bet)}  />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <AnalyticEcommerce title="Total Lose" count={formatINR(clients?.total_lose)}  />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <AnalyticEcommerce title="Total Win" count={formatINR(clients?.total_win)} />
      </Grid>
      <Grid sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} size={{ md: 8 }} />
      {/* row 2 */}
      {/* <Grid size={{ xs: 12, md: 7, lg: 8 }}>
        <UniqueVisitorCard />
      </Grid> */}
      
      {/* row 3 */}
      <Grid size={{ xs: 12, md: 12, lg: 12 }}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid>
            <Typography variant="h5">Client User Bet</Typography>
          </Grid>
          <Grid />
        </Grid>
        <MainCard sx={{ mt: 2 }} content={false}>
          {loading ? (
        <Typography>Loading callbacks...</Typography>
      ) : callbacks.length === 0 ? (
        <Typography>No Bet data found.</Typography>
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
                  <TableCell>Timestamp</TableCell>
                  <TableCell>Created At</TableCell>
                 
                </TableRow>
              </TableHead>
              <TableBody>
                {callbacks.map((record) => (
                  <TableRow key={record._id}>
                    <TableCell>{record.member_account}</TableCell>
                    <TableCell>{record.game_round}</TableCell>
                    <TableCell>{record.bet_amount}</TableCell>
                    <TableCell>{record.win_amount}</TableCell>
                    <TableCell>
                      {record.timestamp
                        ? new Date(record.timestamp).toLocaleString()
                        : '-'}
                    </TableCell>
                    <TableCell>
                      {new Date(record.createdAt).toLocaleString()}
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
      </Grid>
      {/* row 4 */}
      <Grid size={{ xs: 12, md: 12, lg: 12 }}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid>
            <Typography variant="h5">Client User </Typography>
          </Grid>
          <Grid />
        </Grid>
        <MainCard sx={{ mt: 2 }} content={false}>
          {loading2 ? (
        <Typography>Loading callbacks...</Typography>
      ) : User.length === 0 ? (
        <Typography>No User data found.</Typography>
      ) : (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Member Account</TableCell>
                  <TableCell>Balance</TableCell>
                  <TableCell>Updated At</TableCell>
                  <TableCell>Created At</TableCell>
                 
                </TableRow>
              </TableHead>
              <TableBody>
                {User.map((record) => (
                  <TableRow key={record._id}>
                    <TableCell>{record.member_account}</TableCell>
                    <TableCell>{record.balance}</TableCell>
                    <TableCell>
                      {record.updatedAt
                        ? new Date(record.updatedAt).toLocaleString()
                        : '-'}
                    </TableCell>
                    <TableCell>
                      {new Date(record.createdAt).toLocaleString()}
                    </TableCell>
                    
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Stack spacing={2} mt={2} alignItems="center">
            <Pagination
              count={totalPages2}
              page={page2}
              onChange={handlePageChange2}
              color="primary"
            />
          </Stack>
        </>
      )}
        </MainCard>
      </Grid>
  
    </Grid>
  );
}
