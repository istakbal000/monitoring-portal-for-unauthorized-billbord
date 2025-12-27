import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Box, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Grid } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import axios from 'axios';
import { format } from 'date-fns';

const columns = [
  { field: 'permitId', headerName: 'Permit ID', width: 200 },
  { field: 'owner', headerName: 'Owner', width: 200 },
  { field: 'location.address', headerName: 'Address', width: 300, valueGetter: (params) => params.row.location.address },
  { field: 'validFrom', headerName: 'Valid From', width: 180, valueFormatter: (params) => format(new Date(params.value), 'P') },
  { field: 'validUntil', headerName: 'Valid Until', width: 180, valueFormatter: (params) => format(new Date(params.value), 'P') },
  { field: 'active', headerName: 'Active', width: 120, type: 'boolean' },
];

const PermittedBillboards = () => {
  const [billboards, setBillboards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [formValues, setFormValues] = useState({
    permitId: '',
    owner: '',
    address: '',
    lat: '',
    lng: '',
    validFrom: '',
    validUntil: '',
  });

  const fetchBillboards = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/permitted-billboards');
      setBillboards(res.data);
    } catch (error) {
      console.error('Failed to fetch permitted billboards:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBillboards();
  }, []);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleFormSubmit = async () => {
    try {
      const newBillboard = {
        permitId: formValues.permitId,
        owner: formValues.owner,
        location: {
          address: formValues.address,
          coordinates: [parseFloat(formValues.lng), parseFloat(formValues.lat)],
        },
        validFrom: formValues.validFrom,
        validUntil: formValues.validUntil,
      };
      await axios.post('/api/permitted-billboards', newBillboard);
      fetchBillboards();
      handleClose();
    } catch (error) {
      console.error('Failed to add billboard:', error);
    }
  };

  return (
    <Box sx={{ height: '85vh', width: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4" gutterBottom>
          Permitted Billboards
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpen}>
          Add New
        </Button>
      </Box>
      <DataGrid
        rows={billboards}
        columns={columns}
        getRowId={(row) => row._id}
        loading={loading}
      />

      {/* Add/Edit Dialog */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>Add New Permitted Billboard</DialogTitle>
        <DialogContent>
          <TextField autoFocus margin="dense" name="permitId" label="Permit ID" type="text" fullWidth variant="outlined" value={formValues.permitId} onChange={handleFormChange} />
          <TextField margin="dense" name="owner" label="Owner" type="text" fullWidth variant="outlined" value={formValues.owner} onChange={handleFormChange} />
          <TextField margin="dense" name="address" label="Address" type="text" fullWidth variant="outlined" value={formValues.address} onChange={handleFormChange} />
          <Grid container spacing={2}>
            <Grid item xs={6}><TextField margin="dense" name="lat" label="Latitude" type="number" fullWidth variant="outlined" value={formValues.lat} onChange={handleFormChange} /></Grid>
            <Grid item xs={6}><TextField margin="dense" name="lng" label="Longitude" type="number" fullWidth variant="outlined" value={formValues.lng} onChange={handleFormChange} /></Grid>
          </Grid>
          <TextField margin="dense" name="validFrom" label="Valid From" type="date" fullWidth variant="outlined" InputLabelProps={{ shrink: true }} value={formValues.validFrom} onChange={handleFormChange} />
          <TextField margin="dense" name="validUntil" label="Valid Until" type="date" fullWidth variant="outlined" InputLabelProps={{ shrink: true }} value={formValues.validUntil} onChange={handleFormChange} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleFormSubmit}>Submit</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PermittedBillboards;
