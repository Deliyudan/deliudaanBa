// React
import React from 'react';
// Material UI
import {
  Grid,
  Stack,
  InputLabel,
  OutlinedInput,
  FormHelperText,
  Button,
  Checkbox,
  FormControlLabel,
} from '@mui/material';
// Formik & Yup
import { Formik } from 'formik';
import * as Yup from 'yup';
// Project imports
import MainCard from 'components/MainCard';
import axios from 'axios';

export default function CreateClient() {
  const initialValues = {
    name: '',
    api_key: '',
    agency_uid: '822c28c44145dcbfad8d08039c3bc1db',
    aes_key: '4b2ce0a23420ec55e13b25f0dcd697e8',
    server_url: 'https://huidu.bet',
    member_prefix: 'hefb99',
    is_prod: true,
    home_url: 'https://client-frontend.com',
    callback_url: 'https://client-frontend.com/game-callback',
    client_server_ip:'',
    client_wallet_balance:''
  };

  const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    api_key: Yup.string().required('API Key is required'),
    agency_uid: Yup.string().required('Agency UID is required'),
    aes_key: Yup.string().required('AES Key is required'),
    server_url: Yup.string().url('Must be a valid URL').required('Server URL is required'),
    member_prefix: Yup.string().required('Member Prefix is required'),
    home_url: Yup.string().url('Must be a valid URL').required('Home URL is required'),
    callback_url: Yup.string().url('Must be a valid URL').required('Callback URL is required'),
    client_server_ip: Yup.string().required('Server IP is required'),
    client_wallet_balance: Yup.number().required('Wallet balance is required'),
  });

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
  try {
    // Show loading indicator if you have one
    console.log('Submitting:', values);

    const token = localStorage.getItem('token'); //

    const response = await axios.post(
      `${import.meta.env.VITE_APP_BASE_API}/createClient`, // adjust your endpoint
      values,{
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.data.status) {
      console.log('Saved successfully:', response.data);
      // Optionally reset form
      resetForm();
      // Optionally show success notification
      alert('Client configuration saved successfully!');
    } else {
      console.error('Save failed:', response.data.message);
      alert(`Save failed: ${response.data.message}`);
    }
  } catch (error) {
    console.error('API error:', error);
    alert(`Error: ${error.response?.data?.message || error.message}`);
  } finally {
    setSubmitting(false);
  }
};


  return (
    <MainCard title="Create Client Configuration">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({
          errors,
          handleBlur,
          handleChange,
          touched,
          values,
          handleSubmit,
        }) => (
          <form noValidate onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {/* Name */}
              <Grid item xs={12}>
                <Stack spacing={1}>
                  <InputLabel htmlFor="name">Name</InputLabel>
                  <OutlinedInput
                    id="name"
                    name="name"
                    value={values.name}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="Enter name"
                    fullWidth
                    error={Boolean(touched.name && errors.name)}
                  />
                  {touched.name && errors.name && (
                    <FormHelperText error>{errors.name}</FormHelperText>
                  )}
                </Stack>
              </Grid>

              {/* API Key */}
              <Grid item xs={12}>
                <Stack spacing={1}>
                  <InputLabel htmlFor="api_key">API Key</InputLabel>
                  <OutlinedInput
                    id="api_key"
                    name="api_key"
                    value={values.api_key}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="Enter API Key"
                    fullWidth
                    error={Boolean(touched.api_key && errors.api_key)}
                  />
                  {touched.api_key && errors.api_key && (
                    <FormHelperText error>{errors.api_key}</FormHelperText>
                  )}
                </Stack>
              </Grid>

              {/* Agency UID */}
              {/* <Grid item xs={12}>
                <Stack spacing={1}>
                  <InputLabel htmlFor="agency_uid">Agency UID</InputLabel>
                  <OutlinedInput
                    id="agency_uid"
                    name="agency_uid"
                    value={values.agency_uid}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="Enter Agency UID"
                    fullWidth
                    readOnly
                    error={Boolean(touched.agency_uid && errors.agency_uid)}
                  />
                  {touched.agency_uid && errors.agency_uid && (
                    <FormHelperText error>{errors.agency_uid}</FormHelperText>
                  )}
                </Stack>
              </Grid> */}

              {/* AES Key */}
              {/* <Grid item xs={12}>
                <Stack spacing={1}>
                  <InputLabel htmlFor="aes_key">AES Key</InputLabel>
                  <OutlinedInput
                    id="aes_key"
                    name="aes_key"
                    value={values.aes_key}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="Enter AES Key"
                    fullWidth
                    readOnly
                    error={Boolean(touched.aes_key && errors.aes_key)}
                  />
                  {touched.aes_key && errors.aes_key && (
                    <FormHelperText error>{errors.aes_key}</FormHelperText>
                  )}
                </Stack>
              </Grid> */}

              {/* Server URL */}
              {/* <Grid item xs={12}>
                <Stack spacing={1}>
                  <InputLabel htmlFor="server_url">Server URL</InputLabel>
                  <OutlinedInput
                    id="server_url"
                    name="server_url"
                    value={values.server_url}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="https://"
                    fullWidth
                    error={Boolean(touched.server_url && errors.server_url)}
                  />
                  {touched.server_url && errors.server_url && (
                    <FormHelperText error>{errors.server_url}</FormHelperText>
                  )}
                </Stack>
              </Grid> */}

              {/* Member Prefix */}
              {/* <Grid item xs={12}>
                <Stack spacing={1}>
                  <InputLabel htmlFor="member_prefix">Member Prefix</InputLabel>
                  <OutlinedInput
                    id="member_prefix"
                    name="member_prefix"
                    value={values.member_prefix}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="Enter Member Prefix"
                    fullWidth
                    error={Boolean(touched.member_prefix && errors.member_prefix)}
                  />
                  {touched.member_prefix && errors.member_prefix && (
                    <FormHelperText error>{errors.member_prefix}</FormHelperText>
                  )}
                </Stack>
              </Grid> */}

              {/* Is Production */}
              {/* <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={values.is_prod}
                      name="is_prod"
                      onChange={handleChange}
                    />
                  }
                  label="Is Production"
                />
              </Grid> */}

              {/* Home URL */}
              <Grid item xs={12}>
                <Stack spacing={1}>
                  <InputLabel htmlFor="home_url">Home URL</InputLabel>
                  <OutlinedInput
                    id="home_url"
                    name="home_url"
                    value={values.home_url}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="https://"
                    fullWidth
                    error={Boolean(touched.home_url && errors.home_url)}
                  />
                  {touched.home_url && errors.home_url && (
                    <FormHelperText error>{errors.home_url}</FormHelperText>
                  )}
                </Stack>
              </Grid>

              {/* Callback URL */}
              <Grid item xs={12}>
                <Stack spacing={1}>
                  <InputLabel htmlFor="callback_url">Callback URL</InputLabel>
                  <OutlinedInput
                    id="callback_url"
                    name="callback_url"
                    value={values.callback_url}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="https://"
                    fullWidth
                    error={Boolean(touched.callback_url && errors.callback_url)}
                  />
                  {touched.callback_url && errors.callback_url && (
                    <FormHelperText error>{errors.callback_url}</FormHelperText>
                  )}
                </Stack>
              </Grid>

              <Grid item xs={12}>
                <Stack spacing={1}>
                  <InputLabel htmlFor="callback_url">Client Server IP</InputLabel>
                  <OutlinedInput
                    id="client_server_ip"
                    name="client_server_ip"
                    value={values.client_server_ip}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="0.0.0.0"
                    fullWidth
                    error={Boolean(touched.client_server_ip && errors.client_server_ip)}
                  />
                  {touched.client_server_ip && errors.client_server_ip && (
                    <FormHelperText error>{errors.client_server_ip}</FormHelperText>
                  )}
                </Stack>
              </Grid>

              <Grid item xs={12}>
                <Stack spacing={1}>
                  <InputLabel htmlFor="callback_url">Client Wallet Balance</InputLabel>
                  <OutlinedInput
                    id="client_wallet_balance"
                    name="client_wallet_balance"
                    value={values.client_wallet_balance}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="500"
                    fullWidth
                    error={Boolean(touched.client_wallet_balance && errors.client_wallet_balance)}
                  />
                  {touched.client_wallet_balance && errors.client_wallet_balance && (
                    <FormHelperText error>{errors.client_wallet_balance}</FormHelperText>
                  )}
                </Stack>
              </Grid>

              {/* Submit */}
              <Grid item xs={12}>
                <Button fullWidth type="submit" variant="contained" color="primary">
                  Save Configuration
                </Button>
              </Grid>
            </Grid>
          </form>
        )}
      </Formik>
    </MainCard>
  );
}
