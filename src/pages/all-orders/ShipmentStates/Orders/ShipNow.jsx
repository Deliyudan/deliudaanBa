// ShipNow.jsx
import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Button,
  Typography,
  Card,
  CardContent,
  Grid,
  Avatar,
  Divider,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  TextField,
  CircularProgress,
  Alert
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import StarIcon from '@mui/icons-material/Star';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

import { fetchRates, selectRates, selectRatesLoading, selectRatesError } from '../../../../api/newOrder/ratesSlice';

const BRAND = { primary: '#6a1b9a', primarySoft: '#f3e5f5' };
const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
const ratingBand = (r) => (r >= 4.5 ? 'High' : r >= 3.5 ? 'Medium' : 'Low');

export default function ShipNow({ shipment: propShipment = null, forceFetchKey = null }) {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const locState = location?.state || {};
  const incomingShipment = propShipment || locState.shipment || null;
  const incomingOrderId = locState.orderId || incomingShipment?.orderId || null;
  const stamp = locState.stamp ?? forceFetchKey ?? null;

  const ordersList = useSelector((s) => s.orders?.data || []);

  const [sourceOrder, setSourceOrder] = useState(() => incomingShipment?.raw || null);

  const [selectedPartner, setSelectedPartner] = useState(null);
  const [mode, setMode] = useState('All');
  const [partner, setPartner] = useState('All');
  const [rating, setRating] = useState('All');
  const [search, setSearch] = useState('');
  const [openChargesId, setOpenChargesId] = useState(null);

  const rates = useSelector(selectRates);
  const ratesLoading = useSelector(selectRatesLoading);
  const ratesError = useSelector(selectRatesError);

  // same draft-like derived values as before
  const pickupPincode =
    incomingShipment?.pickupPincode ||
    sourceOrder?.pickupDestinationDetails?.pickupPincode ||
    sourceOrder?.orderDetails?.pickupPincode ||
    '';
  const deliverPincode =
    incomingShipment?.destinationPincode ||
    sourceOrder?.pickupDestinationDetails?.destinationPincode ||
    sourceOrder?.destinationDetails?.city ||
    '';
  const packages =
    incomingShipment?.raw?.metaData?.packages || sourceOrder?.metaData?.packages || sourceOrder?.packages || sourceOrder?.package || [];
  const paymentMode = sourceOrder?.modeInvoiceDetails?.payment_mode || sourceOrder?.payment_mode || '';
  const paymentAmount = sourceOrder?.modeInvoiceDetails?.payment_amount ?? sourceOrder?.payment_amount ?? null;
  const products = sourceOrder?.otherDetails?.items || [];
  const product = (Array.isArray(products) && products[0]) || {};

  // keep sourceOrder synced
  useEffect(() => {
    if (incomingShipment?.raw) {
      setSourceOrder(incomingShipment.raw);
      return;
    }
    if (incomingOrderId) {
      const found = ordersList.find(
        (o) =>
          String(o.orderId || '').toLowerCase() === String(incomingOrderId || '').toLowerCase() ||
          String(o._id || '').toLowerCase() === String(incomingOrderId || '').toLowerCase()
      );
      setSourceOrder(found || null);
    }
  }, [incomingShipment, incomingOrderId, ordersList]);

  // fetch order helper
  const fetchOrderById = async (orderId) => {
    try {
      const token = localStorage.getItem('token') || '';
      const res = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/order/${encodeURIComponent(orderId)}`, {
        headers: {
          Accept: 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        timeout: 20000
      });
      return res.data?.data ?? res.data ?? null;
    } catch (err) {
      console.error('fetchOrderById error', err);
      throw err;
    }
  };

  // pickup resolver (unchanged)
  const resolvePickupInfo = async (baseOrder) => {
    const pickupPointId = baseOrder?.orderDetails?.pickupPoint || baseOrder?.pickupPoint || null;
    const pickupPincode = baseOrder?.pickupDestinationDetails?.pickupPincode || baseOrder?.orderDetails?.pickupPincode || '';

    if (pickupPointId) {
      try {
        const token = localStorage.getItem('token') || '';
        const res = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/pickup/${encodeURIComponent(pickupPointId)}`, {
          headers: {
            Accept: 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {})
          },
          timeout: 20000
        });
        const pickupRecord = res.data?.data ?? res.data ?? null;
        if (pickupRecord) return { pickupPoint: pickupRecord, pickupPincode: pickupRecord.pincode || pickupPincode };
      } catch (err) {
        console.warn('pickup fetch failed → using pickupPincode fallback', err?.response?.status || err.message);
      }
    }

    if (pickupPincode) return { pickupPoint: null, pickupPincode };

    return null;
  };

  // fetch rates when core inputs present (unchanged)
  useEffect(() => {
    const origin =
      incomingShipment?.pickupPincode ||
      sourceOrder?.pickupDestinationDetails?.pickupPincode ||
      sourceOrder?.orderDetails?.pickupPoint ||
      incomingShipment?.pickup ||
      '';
    const destination =
      incomingShipment?.destinationPincode ||
      sourceOrder?.pickupDestinationDetails?.destinationPincode ||
      sourceOrder?.destinationDetails?.destinationPincode ||
      incomingShipment?.delivery ||
      '';

    const pkgExists =
      !!incomingShipment?.raw?.metaData?.packages?.length ||
      !!incomingShipment?.raw?.package ||
      !!sourceOrder?.metaData?.packages?.length ||
      !!sourceOrder?.package ||
      false;

    if (!origin || !destination || !pkgExists) return;

    if (incomingShipment) dispatch(fetchRates({ shipment: incomingShipment, stamp }));
    else if (incomingOrderId) dispatch(fetchRates({ orderId: incomingOrderId, stamp }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, incomingOrderId, incomingShipment, sourceOrder?.orderDetails?.orderId, stamp]);

  // ---------------------------
  // NEW: helper to extract generic couriers from various shapes in rates.quotes
  const extractGenericCouriers = (quotes = []) => {
    const out = [];
    if (!Array.isArray(quotes)) return out;

    quotes.forEach((q, idx) => {
      // 1. If q has a top-level courier_name / courierCompany etc.
      const raw = q.raw || q.data || q;
      const candidateName =
        q.courier_name ||
        q.courierName ||
        raw?.courier_name ||
        raw?.courierName ||
        raw?.courier?.name ||
        raw?.courier_company_name ||
        raw?.courier_company ||
        null;

      // price heuristics
      const price = Number(q.totalAmount || q.price || q.freight_charge || raw?.totalAmount || raw?.price || 0) || 0;

      // serviceMode heuristics
      const serviceMode = q.billingMode || (raw && (raw.serviceMode || raw.is_surface ? (raw.is_surface ? 'S' : 'E') : null)) || null;

      if (candidateName) {
        out.push({
          id: `generic-${idx}-${String(candidateName).toLowerCase().replace(/\s+/g, '-')}-${Math.random().toString(36).slice(2, 6)}`,
          name: String(candidateName).trim(),
          logo: null,
          weight: raw?.chargedWeight ? `${Number(raw.chargedWeight) / 1000}KG` : '-',
          type: 'B2C',
          serviceMode,
          charges: {
            weightCharge: Number(raw?.charge_DL || 0),
            fuelCharge: Number(raw?.charge_FSC || 0),
            freightCharge: Number(raw?.charge_DPH || 0),
            codCharge: Number(raw?.charge_COD || 0)
          },
          additional: {
            gst: Number(raw?.tax?.CGST || 0) + Number(raw?.tax?.SGST || 0) + Number(raw?.tax?.IGST || 0) || 0,
            volWeight: raw?.volWeight || '-',
            chargedWeight: raw?.chargedWeight ? `${Number(raw.chargedWeight) / 1000} Kg` : '-',
            minWeight: raw?.minWeight || '-'
          },
          price,
          zone: q.zone || raw?.zone || '-',
          rating: Number(raw?.rating || q.rating || 4.0),
          delivery: raw?.estimated_delivery || '-',
          pickup: raw?.pickup || '-'
        });
      }

      // 2. Try to find nested shiprocket-like available_courier_companies inside q.data
      const candidateShiprocket =
        (q.data && q.data.data && q.data.data.listing && q.data.data.listing.shiprocket_services) ||
        (q.data && q.data.listing && q.data.listing.shiprocket_services) ||
        null;
      if (candidateShiprocket && candidateShiprocket.available_courier_companies) {
        candidateShiprocket.available_courier_companies.forEach((s) => {
          const priceS = Number(s.freight_charge || 0) + Number(s.other_charges || 0);
          out.push({
            id: `shiprocket-${s.courier_company_id}-${s.id || Math.random().toString(36).slice(2, 6)}`,
            name: s.courier_name,
            logo: null,
            weight: `${s.charge_weight}KG`,
            type: 'B2C',
            serviceMode: s.is_surface ? 'S' : 'E',
            charges: {
              weightCharge: s.freight_charge || 0,
              fuelCharge: 0,
              freightCharge: s.other_charges || 0,
              codCharge: s.cod_charges || 0
            },
            additional: {
              gst: 0,
              volWeight: '-',
              chargedWeight: `${s.charge_weight} Kg`,
              minWeight: '-'
            },
            price: priceS,
            zone: s.zone || '-',
            rating: Number(s.rating) || 4.0,
            delivery: s.estimated_delivery_days ? `${s.estimated_delivery_days} Days` : '-',
            pickup: s.pickup_availability === '1' ? 'Tomorrow' : '—'
          });
        });
      }

      // 3. some quotes might include a listing field with courier arrays
      const listing = q.data?.data?.listing || q.data?.listing || q.listing || null;
      if (listing && Array.isArray(listing.couriers)) {
        listing.couriers.forEach((c) => {
          out.push({
            id: `listing-${idx}-${c.name}-${Math.random().toString(36).slice(2, 6)}`,
            name: c.name,
            logo: c.logo || null,
            weight: c.weight ? `${c.weight}KG` : '-',
            type: 'B2C',
            serviceMode: c.serviceMode || null,
            charges: c.charges || {},
            additional: c.additional || {},
            price: Number(c.price || 0),
            zone: c.zone || '-',
            rating: Number(c.rating || 4.0),
            delivery: c.estimated_delivery || '-',
            pickup: c.pickup || '-'
          });
        });
      }
    });

    return out;
  };

  // map rates -> partner cards (Delhivery + shiprocket + generic) and dedupe by name
  const partnersData = useMemo(() => {
    if (!rates) return [];

    // 1) Delhivery entries (if present) - keep existing mapping
    const delhivery = (rates.quotes || [])
      .filter((q) => q.ok && q.raw && (q.raw.charge_DL !== undefined || q.raw.charge_DPH !== undefined))
      .map((q, i) => {
        const serviceMode = q.billingMode === 'E' ? 'E' : 'S';
        const chargedKg = (Number(q.chargedWeight || 0) / 1000).toFixed(2);
        const row = q.raw || {};
        const charges = {
          weightCharge: Number(row.charge_DL || 0),
          fuelCharge: Number(row.charge_FSC || 0),
          freightCharge: Number(row.charge_DPH || 0),
          codCharge: Number(row.charge_COD || 0)
        };
        const additional = {
          gst: Number(q.tax?.CGST || 0) + Number(q.tax?.SGST || 0) + Number(q.tax?.IGST || 0) || 0,
          volWeight: '-',
          chargedWeight: `${chargedKg} Kg`,
          minWeight: '-'
        };
        return {
          id: `delhivery-${i}-${serviceMode}-${Math.random().toString(36).slice(2, 6)}`,
          name: 'Delhivery',
          logo: null,
          weight: `${chargedKg}KG ${serviceMode === 'E' ? '✈️' : '🚚'}`,
          type: 'B2C',
          serviceMode,
          charges,
          additional,
          price: Number(q.totalAmount || 0),
          zone: q.zone || '-',
          rating: serviceMode === 'E' ? 4.4 : 4.5,
          delivery: '-',
          pickup: 'Tomorrow'
        };
      });

    // 2) Shiprocket entries (try multiple safe paths)
    const shiprocketCandidate =
      rates?.quotes?.[0]?.data?.data?.listing?.shiprocket_services ||
      rates?.quotes?.[0]?.data?.listing?.shiprocket_services ||
      rates?.listing?.shiprocket_services ||
      rates?.combined?.shiprocket ||
      rates?.quotes?.[0]?.data?.combined?.shiprocket ||
      null;

    const shiprocket =
      (shiprocketCandidate &&
        (shiprocketCandidate.available_courier_companies ||
          (shiprocketCandidate.data && shiprocketCandidate.data.available_courier_companies) ||
          [])) ||
      [];

    const shiprocketMapped = Array.isArray(shiprocket)
      ? shiprocket.map((s) => {
        const price = Number(s.freight_charge || 0) + Number(s.other_charges || 0);
        return {
          id: `shiprocket-${s.courier_company_id}-${s.id || Math.random().toString(36).slice(2, 6)}`,
          name: s.courier_name,
          logo: null,
          weight: `${s.charge_weight}KG`,
          type: 'B2C',
          serviceMode: s.is_surface ? 'S' : 'E',
          charges: {
            weightCharge: s.freight_charge || 0,
            fuelCharge: 0,
            freightCharge: s.other_charges || 0,
            codCharge: s.cod_charges || 0
          },
          additional: {
            gst: 0,
            volWeight: '-',
            chargedWeight: `${s.charge_weight} Kg`,
            minWeight: '-'
          },
          price,
          zone: s.zone || '-',
          rating: Number(s.rating) || 4.0,
          delivery: s.estimated_delivery_days ? `${s.estimated_delivery_days} Days` : '-',
          pickup: s.pickup_availability === '1' ? 'Tomorrow' : '—'
        };
      })
      : [];

    // 3) Generic extraction from quotes for any other couriers
    const generic = extractGenericCouriers(rates.quotes || []);

    // combine all
    const combined = [...delhivery, ...shiprocketMapped, ...generic];

    // dedupe by courier name (case-insensitive). Strategy:
    // - group by normalized name
    // - for each group pick entry with lowest price
    // - prefer one that has serviceMode defined if prices equal
    const mapByName = new Map();
    combined.forEach((entry) => {
      const nameKey = String(entry.name || 'unknown')
        .trim()
        .toLowerCase();
      if (!mapByName.has(nameKey)) {
        mapByName.set(nameKey, entry);
        return;
      }
      const existing = mapByName.get(nameKey);
      // choose entry with lower price OR prefer defined serviceMode
      const existingPrice = Number(existing.price || 0);
      const newPrice = Number(entry.price || 0);
      if (newPrice < existingPrice) {
        mapByName.set(nameKey, entry);
      } else if (newPrice === existingPrice) {
        // prefer entry that has serviceMode defined
        if ((entry.serviceMode ?? null) && !(existing.serviceMode ?? null)) {
          mapByName.set(nameKey, entry);
        }
      }
    });

    // return as array sorted by price ascending
    const final = Array.from(mapByName.values()).sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    return final;
  }, [rates]);

  const partnerNames = useMemo(() => {
    const names = Array.from(new Set(partnersData.map((p) => p.name)));
    names.sort((a, b) => a.localeCompare(b));
    return names;
  }, [partnersData]);

  const filtered = useMemo(() => {
    return partnersData.filter((p) => {
      const okMode = mode === 'All' || p.serviceMode === mode;
      const okPartner = partner === 'All' || p.name === partner;
      const okRating = rating === 'All' || ratingBand(p.rating) === rating;
      const okSearch =
        !search.trim() ||
        p.name.toLowerCase().includes(search.trim().toLowerCase()) ||
        (p.zone || '').toLowerCase() === search.trim().toLowerCase();
      return okMode && okPartner && okRating && okSearch;
    });
  }, [partnersData, mode, partner, rating, search]);

  const clearFilters = () => {
    setMode('All');
    setPartner('All');
    setRating('All');
    setSearch('');
  };

  const deriveSelectedServiceFromPartner = (p) => {
    if (!p) return null;
    const serviceMode = p.serviceMode ?? null;
    if (typeof p.id === 'string' && p.id.startsWith('shiprocket-')) {
      const parts = p.id.split('-');
      const courier_company_id = parts.length >= 2 ? Number(parts[1]) : null;
      return {
        provider: 'shiprocket',
        courier_company_id: courier_company_id || null,
        service_name: p.name || '',
        cost: Number(p.price || 0),
        serviceMode
      };
    }
    return {
      provider: (p.name || 'delhivery').toLowerCase(),
      courier_company_id: null,
      service_name: `${p.name || ''}${p.serviceMode ? ` ${p.serviceMode}` : ''}`,
      cost: Number(p.price || 0),
      serviceMode
    };
  };

  // build payload etc... (kept minimal: logs payload like your previous version)
  const buildPayloadFromBaseOrder = (baseOrder = {}, selectedService = null, pickupInfo = null) => {
    const pick = (obj, path, fallback = '') => {
      try {
        return path.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : null), obj) ?? fallback;
      } catch {
        return fallback;
      }
    };

    const pkgs =
      (baseOrder.metaData && Array.isArray(baseOrder.metaData.packages) && baseOrder.metaData.packages) ||
      (Array.isArray(baseOrder.packages) && baseOrder.packages) ||
      (baseOrder.package ? [baseOrder.package] : []);

    const weightDimensions = baseOrder.weightDimensionsDetails || {};

    const modeInvoice = baseOrder.modeInvoiceDetails || {};
    const paymentModeVal = modeInvoice.payment_mode || baseOrder.payment_mode || '';

    const payment_amount =
      baseOrder.payment_amount ?? baseOrder.modeInvoiceDetails?.payment_amount ?? baseOrder.modeInvoiceDetails?.payment_amount ?? 0;

    const orderIdCandidate = pick(baseOrder, 'orderDetails.orderId', pick(baseOrder, 'orderId', pick(baseOrder, '_id', '')));

    const payload = {
      pickupDestinationDetails: {
        pickupPincode: pick(baseOrder, 'pickupDestinationDetails.pickupPincode', ''),
        destinationPincode: pick(baseOrder, 'pickupDestinationDetails.destinationPincode', '')
      },
      weightDimensionsDetails: {
        weight: weightDimensions.weight ?? pkgs?.[0]?.weight ?? 0,
        width: weightDimensions.width ?? pkgs?.[0]?.width ?? 0,
        length: weightDimensions.length ?? pkgs?.[0]?.length ?? 0,
        quantity: weightDimensions.quantity ?? pkgs?.[0]?.qty ?? 1
      },
      modeInvoiceDetails: {
        payment_mode: paymentModeVal,
        payment_amount
      },
      orderDetails: {
        orderId: orderIdCandidate,
        pickupPoint: pick(baseOrder, 'orderDetails.pickupPoint', pick(baseOrder, 'pickupPoint', '')),
        deliveryType: pick(baseOrder, 'orderDetails.deliveryType', pick(baseOrder, 'deliveryType', ''))
      },
      sellerDetails: {
        sellerName: pick(baseOrder, 'sellerDetails.sellerName', ''),
        sellerAddress: pick(baseOrder, 'sellerDetails.sellerAddress', ''),
        sellerGSTIN: pick(baseOrder, 'sellerDetails.sellerGSTIN', ''),
        sellerMobileNumber: pick(baseOrder, 'sellerDetails.sellerMobileNumber', ''),
        businessName: pick(baseOrder, 'sellerDetails.businessName', ''),
        invoiceNumber: pick(baseOrder, 'sellerDetails.invoiceNumber', ''),
        ewaybilNumber: pick(baseOrder, 'sellerDetails.ewaybilNumber', '')
      },
      otherDetails: {
        items:
          (baseOrder.otherDetails && Array.isArray(baseOrder.otherDetails.items) && baseOrder.otherDetails.items) ||
          (Array.isArray(baseOrder.metaData?.packages) &&
            baseOrder.metaData.packages.map((pkg) => ({
              productDetail: pkg?.refnum || pkg?.productDetail || '',
              productPrice: String(pkg?.cod_amount || 0),
              HSNCode: '',
              ewaybillNumber: pkg?.ewaybill || '',
              invoiceNumber: pkg?.refnum || '',
              SGST: '',
              codAmount: String(pkg?.cod_amount || 0),
              GST: '0'
            }))) ||
          [],
        quantity: pick(baseOrder, 'otherDetails.quantity', ''),
        grandTotal: pick(baseOrder, 'otherDetails.grandTotal', '')
      },
      destinationDetails: {
        customerName: pick(baseOrder, 'destinationDetails.customerName', ''),
        phoneNumber: pick(baseOrder, 'destinationDetails.phoneNumber', ''),
        alternetPhoneNumber: pick(
          baseOrder,
          'destinationDetails.alternetPhoneNumber',
          pick(baseOrder, 'destinationDetails.alternatePhoneNumber', '')
        ),
        address: pick(baseOrder, 'destinationDetails.address', ''),
        city: pick(baseOrder, 'destinationDetails.city', ''),
        state: pick(baseOrder, 'destinationDetails.state', ''),
        country: pick(baseOrder, 'destinationDetails.country', 'India'),
        emailAddress: pick(baseOrder, 'destinationDetails.emailAddress', ''),
        consigneeGSTIN: pick(baseOrder, 'destinationDetails.consigneeGSTIN', '')
      },
      selectedService: selectedService
        ? {
          provider: String(selectedService.provider || '').toLowerCase(),
          service_name: selectedService.service_name || '',
          cost: Number(selectedService.cost || 0),
          serviceMode: selectedService.serviceMode ?? null
        }
        : null
    };

    if (pickupInfo) {
      if (pickupInfo.pickupPoint) {
        payload.orderDetails.pickupPoint = pickupInfo.pickupPoint._id ?? pickupInfo.pickupPoint;
      }
      payload.pickupDestinationDetails = payload.pickupDestinationDetails || {};
      payload.pickupDestinationDetails.pickupPincode = pickupInfo.pickupPincode || payload.pickupDestinationDetails.pickupPincode || '';
    }

    return payload;
  };

  const handleShipOrder = async () => {
    if (!selectedPartner) {
      toast.error('Please select a shipping partner.', { position: 'top-right' });
      return;
    }

    let baseOrder = sourceOrder || (incomingShipment?.raw ?? null);

    if (!baseOrder && incomingOrderId) {
      try {
        baseOrder = await fetchOrderById(incomingOrderId);
        setSourceOrder(baseOrder || null);
      } catch (err) {
        toast.error('Unable to fetch order details. Try again.', { position: 'top-right' });
        return;
      }
    }

    if (!baseOrder) {
      toast.error('Order data not available to create shipment.', { position: 'top-right' });
      return;
    }

    const pickupInfo = await resolvePickupInfo(baseOrder);
    if (!pickupInfo) {
      toast.error('Pickup details missing (no pickup point or pincode).', { position: 'top-right' });
      return;
    }

    const selectedService = deriveSelectedServiceFromPartner(selectedPartner);
    let payload = buildPayloadFromBaseOrder(baseOrder, selectedService, pickupInfo);

    if (!Array.isArray(payload.otherDetails?.items)) {
      payload.otherDetails = payload.otherDetails || {};
      payload.otherDetails.items = payload.otherDetails.items ? [payload.otherDetails.items] : [];
    }

    // final pin override
    if (pickupInfo.pickupPoint) payload.orderDetails.pickupPoint = pickupInfo.pickupPoint._id ?? pickupInfo.pickupPoint;
    payload.pickupDestinationDetails = payload.pickupDestinationDetails || {};
    payload.pickupDestinationDetails.pickupPincode = pickupInfo.pickupPincode || payload.pickupDestinationDetails.pickupPincode || '';

    // console.log('📦 AWB Payload (prepared, API call disabled):', payload);
    toast.success('API call disabled for now.', { position: 'top-right' });
  };

  // ... UI return kept identical to your supplied markup (omitted here for brevity)
  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, background: '#f9f9f9' }}>
      {/* Shipment Info */}
      <Card sx={{ borderRadius: 2, mb: 2 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={4}>
              <Typography variant="subtitle2" color="text.secondary">
                Pickup From
              </Typography>
              <Typography variant="h6">{pickupPincode || '-'}</Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography variant="subtitle2" color="text.secondary">
                Deliver To
              </Typography>
              <Typography variant="h6">{deliverPincode || '-'}</Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Grid container spacing={1}>
                <Grid item xs={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Order Value
                  </Typography>
                  <Typography variant="h6">—</Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Payment Mode
                  </Typography>
                  <Typography variant="h6">{paymentMode || '-'}</Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Dead Weight
                  </Typography>
                  <Typography variant="h6">
                    {(() => {
                      const w = packages?.[0]?.weight || '';
                      const u = packages?.[0]?.unit || 'kg';
                      return w ? `${w} ${u}` : '-';
                    })()}
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {ratesLoading && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <CircularProgress size={20} />
          <Typography variant="body2">Fetching rates…</Typography>
        </Box>
      )}
      {!!ratesError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {ratesError?.message || 'Failed to fetch rates'}
        </Alert>
      )}

      {/* Filters */}
      <Grid container spacing={2} alignItems="center" sx={{ mb: 3 }}>
        <Grid item xs={12} md={3}>
          <FormControl fullWidth size="small">
            <InputLabel id="mode-label">Mode</InputLabel>
            <Select labelId="mode-label" value={mode} label="Mode" onChange={(e) => setMode(e.target.value)}>
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="S">Surface</MenuItem>
              <MenuItem value="E">Express</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={3}>
          <FormControl fullWidth size="small">
            <InputLabel id="partner-label">Shipping Partner</InputLabel>
            <Select labelId="partner-label" value={partner} label="Shipping Partner" onChange={(e) => setPartner(e.target.value)}>
              <MenuItem value="All">All</MenuItem>
              {partnerNames.map((name) => (
                <MenuItem key={name} value={name}>
                  {name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={3}>
          <FormControl fullWidth size="small">
            <InputLabel id="rating-label">Rating</InputLabel>
            <Select labelId="rating-label" value={rating} label="Rating" onChange={(e) => setRating(e.target.value)}>
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="High">High (≥ 4.5)</MenuItem>
              <MenuItem value="Medium">Medium (≥ 3.5)</MenuItem>
              <MenuItem value="Low">Low (&lt; 3.5)</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={3}>
          <TextField
            size="small"
            fullWidth
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search partner or zone (e.g., Delhivery or B)"
          />
        </Grid>

        <Grid item xs={12} md="auto">
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {mode !== 'All' && <Chip label={`Mode: ${mode}`} onDelete={() => setMode('All')} />}
            {partner !== 'All' && <Chip label={`Partner: ${partner}`} onDelete={() => setPartner('All')} />}
            {rating !== 'All' && <Chip label={`Rating: ${rating}`} onDelete={() => setRating('All')} />}
            {(mode !== 'All' || partner !== 'All' || rating !== 'All' || search) && (
              <Button onClick={clearFilters} size="small">
                Clear
              </Button>
            )}
          </Box>
        </Grid>
      </Grid>

      {/* Partners list */}
      <Box sx={{ px: { xs: 0, sm: 1, md: 3 } }}>
        <Grid container spacing={3}>
          {filtered.length === 0 && !ratesLoading && (
            <Grid item xs={12}>
              <Card sx={{ borderRadius: 2, p: 3, textAlign: 'center' }}>
                <Typography variant="body1" color="text.secondary">
                  No partners match your filters.
                </Typography>
              </Card>
            </Grid>
          )}

          {filtered.map((p) => (
            <Grid item xs={12} key={p.id}>
              <Card
                role="button"
                tabIndex={0}
                onClick={(e) => {
                  if (e?.target?.closest && e.target.closest('.charges-accordion')) return;
                  setSelectedPartner(p);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    if (e?.target?.closest && e.target.closest('.charges-accordion')) return;
                    setSelectedPartner(p);
                  }
                }}
                sx={{
                  borderRadius: 2,
                  cursor: 'pointer',
                  border: selectedPartner?.id === p.id ? `2px solid ${BRAND.primary}` : '1px solid #e0e0e0',
                  transition: 'border-color 0.2s ease',
                  '&:hover': { borderColor: BRAND.primary }
                }}
              >
                <CardContent>
                  <Grid container spacing={2} alignItems="center">
                    {/* Logo + Name */}
                    <Grid item xs={12} md={3} textAlign="center">
                      <Avatar src={p.logo || undefined} alt={p.name} sx={{ width: 80, height: 80, margin: 'auto', mb: 1 }} />
                      <Typography variant="subtitle1" fontWeight={700}>
                        {p.name}{' '}
                        <Typography component="span" variant="subtitle2" sx={{ fontWeight: 500 }}>
                          • {p.weight}
                        </Typography>
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {p.type} • {p.serviceMode === 'E' ? 'Express' : 'Surface'}
                      </Typography>
                    </Grid>

                    {/* Charges */}
                    <Grid item xs={12} md={5}>
                      <Accordion
                        className="charges-accordion"
                        disableGutters
                        expanded={openChargesId === p.id}
                        onChange={(e, expanded) => {
                          if (e && e.stopPropagation) {
                            e.stopPropagation();
                            e.preventDefault();
                          }
                          setOpenChargesId(expanded ? p.id : null);
                        }}
                        sx={{ '& .MuiAccordionSummary-root': { cursor: 'pointer' }, borderRadius: 2 }}
                      >
                        <AccordionSummary
                          expandIcon={<ExpandMoreIcon />}
                          aria-controls={`charges-content-${p.id}`}
                          id={`charges-header-${p.id}`}
                          sx={{ background: BRAND.primarySoft, borderRadius: 2, py: 1 }}
                        >
                          <Typography variant="subtitle2" fontWeight="bold">
                            Charges
                          </Typography>
                        </AccordionSummary>
                        <AccordionDetails sx={{ background: BRAND.primarySoft }}>
                          <Box sx={{ p: 2, pt: 0 }}>
                            <Typography variant="body2">Weight Charge: {inr.format(p.charges.weightCharge || 0)}</Typography>
                            <Typography variant="body2">Fuel Charge: {inr.format(p.charges.fuelCharge || 0)}</Typography>
                            <Typography variant="body2">Freight Charges: {inr.format(p.charges.freightCharge || 0)}</Typography>
                            <Typography variant="body2">COD Charges: {inr.format(p.charges.codCharge || 0)}</Typography>
                            <Divider sx={{ my: 1 }} />
                            <Typography variant="subtitle2" fontWeight="bold">
                              Additional
                            </Typography>
                            <Typography variant="body2">+ GST: {inr.format(p.additional.gst || 0)}</Typography>
                            <Typography variant="body2">Vol. Weight: {p.additional.volWeight}</Typography>
                            <Typography variant="body2">Charged Weight: {p.additional.chargedWeight}</Typography>
                            <Typography variant="body2">Minimum Weight: {p.additional.minWeight}</Typography>
                          </Box>
                        </AccordionDetails>
                      </Accordion>
                    </Grid>

                    {/* Price + Rating */}
                    <Grid item xs={12} md={4} textAlign="center">
                      <Box sx={{ borderRadius: 2, p: 2 }}>
                        <Typography variant="h5" fontWeight="bold">
                          {inr.format(p.price)}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Zone: 📍 {p.zone}
                        </Typography>
                        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 1 }}>
                          {Array.from({ length: 5 }).map((_, i) => (
                            <StarIcon key={i} sx={{ color: '#fbc02d', opacity: i + 1 <= Math.round(p.rating) ? 1 : 0.35 }} />
                          ))}
                        </Box>
                      </Box>
                      <Typography variant="caption" display="block" sx={{ mt: 1, color: 'text.secondary' }}>
                        Estimated Delivery: {p.delivery || '-'} • Pickup: {p.pickup || '-'}
                      </Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Bottom CTA */}
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Button
            variant="contained"
            color="success"
            disabled={!selectedPartner}
            onClick={handleShipOrder}
            sx={{ px: 4, py: 1.5, fontSize: 16, fontWeight: 700, borderRadius: 2, textTransform: 'none' }}
          >
            {selectedPartner ? `AWB Generate & Ship With ${selectedPartner.name}` : 'AWB Generate & Ship With'}
          </Button>
        </Box>
      </Box>

      <ToastContainer position="top-right" autoClose={2500} />
    </Box>
  );
}

// // WHEN SHIP NOW CLICKED SEND PAYLOAD IN CONSOLE
// // ShipNow.jsx
// import React, { useEffect, useMemo, useState } from 'react';
// import {
//   Box,
//   Button,
//   Typography,
//   Card,
//   CardContent,
//   Grid,
//   Avatar,
//   Divider,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Chip,
//   TextField,
//   CircularProgress,
//   Alert
// } from '@mui/material';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import StarIcon from '@mui/icons-material/Star';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import axios from 'axios';

// // slices - adjust paths if your project structure differs
// import {
//   fetchRates,
//   selectRates,
//   selectRatesLoading,
//   selectRatesError
// } from '../../../../api/newOrder/ratesSlice';
// // NOTE: createOrder import intentionally removed per your request

// const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
// const ratingBand = (r) => (r >= 4.5 ? 'High' : r >= 3.5 ? 'Medium' : 'Low');

// export default function ShipNow({ shipment: propShipment = null, forceFetchKey = null }) {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const dispatch = useDispatch();

//   // Accept shipment from prop OR location.state
//   const locState = location?.state || {};
//   const incomingShipment = propShipment || locState.shipment || null;
//   const incomingOrderId = locState.orderId || incomingShipment?.orderId || null;
//   const stamp = locState.stamp ?? forceFetchKey ?? null; // accept either

//   // orders list fallback (if available in store)
//   const ordersList = useSelector((s) => s.orders?.data || []);

//   // resolved server order object
//   const [sourceOrder, setSourceOrder] = useState(() => incomingShipment?.raw || null);

//   // UI state (kept same layout)
//   const [selectedPartner, setSelectedPartner] = useState(null);
//   const [mode, setMode] = useState('All');
//   const [partner, setPartner] = useState('All');
//   const [rating, setRating] = useState('All');
//   const [search, setSearch] = useState('');

//   // rates selector
//   const rates = useSelector(selectRates);
//   const ratesLoading = useSelector(selectRatesLoading);
//   const ratesError = useSelector(selectRatesError);

//   // Display vals
//   const displayPickup =
//     incomingShipment?.pickupPincode ||
//     incomingShipment?.pickup ||
//     (sourceOrder ? sourceOrder.pickupDestinationDetails?.pickupPincode || sourceOrder.orderDetails?.pickupPoint : '') ||
//     '';
//   const displayDeliver =
//     incomingShipment?.destinationPincode ||
//     incomingShipment?.delivery ||
//     (sourceOrder ? sourceOrder.pickupDestinationDetails?.destinationPincode || sourceOrder.destinationDetails?.city : '') ||
//     '';

//   // keep sourceOrder synced: prefer incomingShipment.raw, else find by orderId in store
//   useEffect(() => {
//     if (incomingShipment?.raw) {
//       setSourceOrder(incomingShipment.raw);
//       return;
//     }
//     if (incomingOrderId) {
//       const found = ordersList.find(
//         (o) =>
//           String(o.orderId || '').toLowerCase() === String(incomingOrderId || '').toLowerCase() ||
//           String(o._id || '').toLowerCase() === String(incomingOrderId || '').toLowerCase()
//       );
//       setSourceOrder(found || null);
//     }
//   }, [incomingShipment, incomingOrderId, ordersList]);

//   // ---------------------------------------------------------------------------
//   // helper: fetch single order by id
//   const fetchOrderById = async (orderId) => {
//     try {
//       const token = localStorage.getItem('token') || '';
//       const res = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/order/${encodeURIComponent(orderId)}`, {
//         headers: {
//           Accept: 'application/json',
//           ...(token ? { Authorization: `Bearer ${token}` } : {})
//         },
//         timeout: 20000
//       });
//       return res.data?.data ?? res.data ?? null;
//     } catch (err) {
//       console.error('fetchOrderById error', err);
//       throw err;
//     }
//   };

//   // ---------------------------------------------------------------------------
//   // 🔧 Resolve Pickup Info (ID → object → pincode)
//   // Attempts:
//   // 1) if order has orderDetails.pickupPoint (ID) -> GET /pickup/:id
//   // 2) fallback to pickupDestinationDetails.pickupPincode
//   const resolvePickupInfo = async (baseOrder) => {
//     const pickupPointId = baseOrder?.orderDetails?.pickupPoint || baseOrder?.pickupPoint || null;

//     const pickupPincode = baseOrder?.pickupDestinationDetails?.pickupPincode || baseOrder?.orderDetails?.pickupPincode || '';

//     // STEP 1: Try to resolve pickup point object by ID
//     if (pickupPointId) {
//       try {
//         const token = localStorage.getItem('token') || '';
//         const res = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/pickup/${encodeURIComponent(pickupPointId)}`, {
//           headers: {
//             Accept: 'application/json',
//             ...(token ? { Authorization: `Bearer ${token}` } : {})
//           },
//           timeout: 20000
//         });

//         const pickupRecord = res.data?.data ?? res.data ?? null;
//         if (pickupRecord) {
//           return {
//             pickupPoint: pickupRecord,
//             pickupPincode: pickupRecord.pincode || pickupPincode
//           };
//         }
//       } catch (err) {
//         // pickup fetch failed (e.g., 404) -> continue to fallback
//         console.warn('pickup fetch failed → using pickupPincode fallback', err?.response?.status || err.message);
//       }
//     }

//     // STEP 2: Fallback ONLY to pincode
//     if (pickupPincode) {
//       return {
//         pickupPoint: null,
//         pickupPincode
//       };
//     }

//     // STEP 3: No pickup info → error
//     return null;
//   };

//   // useEffect to fetch rates whenever incoming order/shipments change or stamp changes
//   useEffect(() => {
//     const origin =
//       incomingShipment?.pickupPincode ||
//       sourceOrder?.pickupDestinationDetails?.pickupPincode ||
//       sourceOrder?.orderDetails?.pickupPoint ||
//       incomingShipment?.pickup ||
//       '';
//     const destination =
//       incomingShipment?.destinationPincode ||
//       sourceOrder?.pickupDestinationDetails?.destinationPincode ||
//       sourceOrder?.destinationDetails?.destinationPincode ||
//       incomingShipment?.delivery ||
//       '';

//     const pkgExists =
//       !!incomingShipment?.raw?.metaData?.packages?.length ||
//       !!incomingShipment?.raw?.package ||
//       !!sourceOrder?.metaData?.packages?.length ||
//       !!sourceOrder?.package ||
//       false;

//     if (!origin || !destination || !pkgExists) return;

//     // dispatch the thunk with either shipment or orderId
//     if (incomingShipment) {
//       dispatch(fetchRates({ shipment: incomingShipment, stamp }));
//     } else if (incomingOrderId) {
//       dispatch(fetchRates({ orderId: incomingOrderId, stamp }));
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [dispatch, incomingOrderId, incomingShipment, sourceOrder?.orderDetails?.orderId, stamp]);

//   // Normalize rates -> partners (kept same UI)
//   const delhiveryPartners = useMemo(() => {
//     if (!rates?.quotes) return [];
//     const logo = 'https://b2b.truxcargo.com/uploads/small.png';
//     return rates.quotes
//       .filter((q) => q.ok)
//       .map((q) => {
//         const serviceMode = q.billingMode === 'E' ? 'E' : 'S';
//         const chargedKg = (Number(q.chargedWeight || 0) / 1000).toFixed(2);
//         const additionalGST = Number(q.tax?.CGST || 0) + Number(q.tax?.SGST || 0) + Number(q.tax?.IGST || 0) || 0;
//         const row = q.raw || {};
//         const charges = {
//           weightCharge: Number(row.charge_DL || 0),
//           fuelCharge: Number(row.charge_FSC || 0),
//           freightCharge: Number(row.charge_DPH || 0),
//           codCharge: Number(row.charge_COD || 0)
//         };
//         const additional = {
//           gst: additionalGST,
//           volWeight: '-',
//           chargedWeight: `${chargedKg} Kg`,
//           minWeight: '-'
//         };

//         return {
//           id: `delhivery-${serviceMode}-${Math.random().toString(36).slice(2, 8)}`,
//           name: 'Delhivery',
//           logo,
//           weight: `${chargedKg}KG ${serviceMode === 'E' ? '✈️' : '🚚'}`,
//           type: 'B2C',
//           serviceMode,
//           charges,
//           additional,
//           price: Number(q.totalAmount || 0),
//           zone: q.zone || '-',
//           rating: serviceMode === 'E' ? 4.4 : 4.5,
//           delivery: '-',
//           pickup: 'Tomorrow'
//         };
//       });
//   }, [rates]);

//   const partnersData = delhiveryPartners;
//   const partnerNames = useMemo(() => Array.from(new Set(partnersData.map((p) => p.name))).sort(), [partnersData]);

//   const filtered = useMemo(() => {
//     return partnersData.filter((p) => {
//       const okMode = mode === 'All' || p.serviceMode === mode;
//       const okPartner = partner === 'All' || p.name === partner;
//       const okRating = rating === 'All' || ratingBand(p.rating) === rating;
//       const okSearch =
//         !search.trim() ||
//         p.name.toLowerCase().includes(search.trim().toLowerCase()) ||
//         (p.zone || '').toLowerCase() === search.trim().toLowerCase();
//       return okMode && okPartner && okRating && okSearch;
//     });
//   }, [partnersData, mode, partner, rating, search]);

//   const clearFilters = () => {
//     setMode('All');
//     setPartner('All');
//     setRating('All');
//     setSearch('');
//   };

//   const handleSelect = (p) => setSelectedPartner(p);

//   // Build final payload strictly from baseOrder (server object)
//   const buildPayloadFromBaseOrder = (baseOrder = {}) => {
//     const pick = (obj, path, fallback = '') => {
//       try {
//         return path.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : null), obj) ?? fallback;
//       } catch {
//         return fallback;
//       }
//     };

//     // packages from metaData OR packages
//     const packages =
//       (baseOrder.metaData && Array.isArray(baseOrder.metaData.packages) && baseOrder.metaData.packages) ||
//       (Array.isArray(baseOrder.packages) && baseOrder.packages) ||
//       (baseOrder.package ? [baseOrder.package] : []);

//     const weightDimensions = baseOrder.weightDimensionsDetails || {};

//     // payment mode fallback
//     const modeInvoice = baseOrder.modeInvoiceDetails || baseOrder.modeInvoiceDetails || {};
//     const paymentMode = modeInvoice.payment_mode || baseOrder.payment_mode || baseOrder.modeInvoiceDetails?.payment_mode || '';

//     // cod / payment_amount fields
//     const cod_amount = baseOrder.cod_amount ?? baseOrder.metaData?.cod_amount ?? 0;
//     const payment_amount =
//       baseOrder.payment_amount ?? baseOrder.modeInvoiceDetails?.payment_amount ?? baseOrder.modeInvoiceDetails?.payment_amount ?? 0;

//     const payload = {
//       orderDetails: {
//         orderId: pick(baseOrder, 'orderDetails.orderId', pick(baseOrder, 'orderId', pick(baseOrder, '_id', incomingOrderId || ''))),
//         pickupPoint: pick(baseOrder, 'orderDetails.pickupPoint', pick(baseOrder, 'pickupPoint', '')),
//         deliveryType: pick(baseOrder, 'orderDetails.deliveryType', pick(baseOrder, 'deliveryType', '')),
//         pickupPincode: pick(baseOrder, 'pickupDestinationDetails.pickupPincode', ''),
//         destinationPincode: pick(baseOrder, 'pickupDestinationDetails.destinationPincode', '')
//       },

//       sellerDetails: {
//         sellerName: pick(baseOrder, 'sellerDetails.sellerName', ''),
//         sellerAddress: pick(baseOrder, 'sellerDetails.sellerAddress', ''),
//         sellerGSTIN: pick(baseOrder, 'sellerDetails.sellerGSTIN', ''),
//         sellerMobileNumber: pick(baseOrder, 'sellerDetails.sellerMobileNumber', ''),
//         businessName: pick(baseOrder, 'sellerDetails.businessName', ''),
//         invoiceNumber: pick(baseOrder, 'sellerDetails.invoiceNumber', ''),
//         ewaybilNumber: pick(baseOrder, 'sellerDetails.ewaybilNumber', '')
//       },

//       destinationDetails: {
//         customerName: pick(baseOrder, 'destinationDetails.customerName', ''),
//         phoneNumber: pick(baseOrder, 'destinationDetails.phoneNumber', ''),
//         alternetPhoneNumber: pick(
//           baseOrder,
//           'destinationDetails.alternetPhoneNumber',
//           pick(baseOrder, 'destinationDetails.alternatePhoneNumber', '')
//         ),
//         address: pick(baseOrder, 'destinationDetails.address', ''),
//         city: pick(baseOrder, 'destinationDetails.city', ''),
//         state: pick(baseOrder, 'destinationDetails.state', ''),
//         country: pick(baseOrder, 'destinationDetails.country', 'India'),
//         emailAddress: pick(baseOrder, 'destinationDetails.emailAddress', ''),
//         consigneeGSTIN: pick(baseOrder, 'destinationDetails.consigneeGSTIN', '')
//       },

//       otherDetails: {
//         productDetail: pick(baseOrder, 'otherDetails.productDetail', pick(baseOrder, 'metaData.productDetail', '')),
//         productPrice: pick(baseOrder, 'otherDetails.productPrice', ''),
//         HSNCode: pick(baseOrder, 'otherDetails.HSNCode', pick(baseOrder, 'otherDetails.HSNCode', '')),
//         ewaybillNumber: pick(baseOrder, 'otherDetails.ewaybillNumber', pick(baseOrder, 'otherDetails.ewaybillNumber', '')),
//         invoiceNumber: pick(baseOrder, 'otherDetails.invoiceNumber', pick(baseOrder, 'modeInvoiceDetails.invoiceNumber', '')),
//         packages,
//         weightDimensions
//       },

//       paymentDetails: {
//         paymentMode,
//         payment_amount,
//         cod_amount
//       },

//       carrier: selectedPartner?.name || 'Delhivery',
//       serviceMode: selectedPartner?.serviceMode || 'S',

//       sourceOrderId: pick(baseOrder, 'orderDetails.orderId', pick(baseOrder, 'orderId', pick(baseOrder, '_id', incomingOrderId || '')))
//     };

//     return payload;
//   };

//   // Main ship action (AWB Generate & Ship With) — NO API call, just construct payload
//   const handleShipOrder = async () => {
//     if (!selectedPartner) {
//       toast.error('Please select a shipping partner.', { position: 'top-right' });
//       return;
//     }

//     // Resolve baseOrder (server-side object)
//     let baseOrder = sourceOrder || (incomingShipment?.raw ?? null);

//     if (!baseOrder && incomingOrderId) {
//       try {
//         baseOrder = await fetchOrderById(incomingOrderId);
//         setSourceOrder(baseOrder || null);
//       } catch (err) {
//         toast.error('Unable to fetch order details. Try again.', { position: 'top-right' });
//         return;
//       }
//     }

//     if (!baseOrder) {
//       toast.error('Order data not available to create shipment.', { position: 'top-right' });
//       return;
//     }

//     // Resolve pickup info (try pickupPoint id -> fallback to pincode)
//     const pickupInfo = await resolvePickupInfo(baseOrder);
//     if (!pickupInfo) {
//       toast.error('Pickup details missing (no pickup point or pincode).', { position: 'top-right' });
//       return;
//     }

//     // Build final payload from baseOrder
//     const payload = buildPayloadFromBaseOrder(baseOrder);

//     // Override/add pickup information determined by resolver
//     if (pickupInfo.pickupPoint) {
//       // Send pickupPoint id (or object if needed). Here we put id to match earlier expectations.
//       payload.orderDetails.pickupPoint = pickupInfo.pickupPoint._id ?? pickupInfo.pickupPoint;
//     }
//     payload.orderDetails.pickupPincode = pickupInfo.pickupPincode || payload.orderDetails.pickupPincode || '';

//     // DO NOT CALL createOrder — just log & toast
//     console.log('📦 AWB Payload (prepared, API call disabled):', payload);
//     toast.success('Payload prepared (API call disabled). Check console for payload.', { position: 'top-right' });

//     // If you later want to send to API, call your createOrder thunk with `dispatch(createOrder(payload))`
//   };

//   return (
//     <Box sx={{ p: { xs: 2, sm: 3 }, background: '#f9f9f9' }}>
//       {/* Shipment Info */}
//       <Card sx={{ borderRadius: 2, mb: 2 }}>
//         <CardContent>
//           <Grid container spacing={2} alignItems="center">
//             <Grid item xs={12} sm={4}>
//               <Typography variant="subtitle2" color="text.secondary">
//                 Pickup From
//               </Typography>
//               <Typography variant="h6">{displayPickup || '-'}</Typography>
//             </Grid>
//             <Grid item xs={12} sm={4}>
//               <Typography variant="subtitle2" color="text.secondary">
//                 Deliver To
//               </Typography>
//               <Typography variant="h6">{displayDeliver || '-'}</Typography>
//             </Grid>
//             <Grid item xs={12} sm={4}>
//               <Grid container spacing={1}>
//                 <Grid item xs={4}>
//                   <Typography variant="subtitle2" color="text.secondary">
//                     Order Value
//                   </Typography>
//                   <Typography variant="h6">—</Typography>
//                 </Grid>
//                 <Grid item xs={4}>
//                   <Typography variant="subtitle2" color="text.secondary">
//                     Payment Mode
//                   </Typography>
//                   <Typography variant="h6">
//                     {sourceOrder?.modeInvoiceDetails?.payment_mode || sourceOrder?.payment_mode || sourceOrder?.payment || '-'}
//                   </Typography>
//                 </Grid>
//                 <Grid item xs={4}>
//                   <Typography variant="subtitle2" color="text.secondary">
//                     Dead Weight
//                   </Typography>
//                   <Typography variant="h6">
//                     {(() => {
//                       const pkg =
//                         incomingShipment?.raw?.metaData?.packages?.[0] ||
//                         sourceOrder?.metaData?.packages?.[0] ||
//                         sourceOrder?.package ||
//                         {};
//                       const w = pkg?.weight || sourceOrder?.weightDimensionsDetails?.weight || '';
//                       const u = pkg?.unit || 'g';
//                       if (!w) return '-';
//                       if (String(u).toLowerCase() === 'gm' || String(u).toLowerCase() === 'g') return `${Number(w) / 1000} kg`;
//                       return `${w} ${u}`;
//                     })()}
//                   </Typography>
//                 </Grid>
//               </Grid>
//             </Grid>
//           </Grid>
//         </CardContent>
//       </Card>

//       {/* Rates loading/error */}
//       {ratesLoading && (
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
//           <CircularProgress size={20} />
//           <Typography variant="body2">Fetching Delhivery rates…</Typography>
//         </Box>
//       )}
//       {!!ratesError && (
//         <Alert severity="error" sx={{ mb: 2 }}>
//           {ratesError?.message || 'Failed to fetch rates'}
//         </Alert>
//       )}

//       {/* Filters simplified */}
//       <Grid container spacing={2} alignItems="center" sx={{ mb: 3 }}>
//         <Grid item xs={12} md={3}>
//           <TextField
//             size="small"
//             fullWidth
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search partner or zone"
//           />
//         </Grid>
//         <Grid item xs={12} md="auto">
//           <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//             {(mode !== 'All' || partner !== 'All' || rating !== 'All' || search) && (
//               <Button onClick={clearFilters} size="small">
//                 Clear
//               </Button>
//             )}
//           </Box>
//         </Grid>
//       </Grid>

//       {/* Partners list */}
//       <Box sx={{ px: { xs: 0, sm: 1, md: 3 } }}>
//         <Grid container spacing={3}>
//           {filtered.length === 0 && !ratesLoading && (
//             <Grid item xs={12}>
//               <Card sx={{ borderRadius: 2, p: 3, textAlign: 'center' }}>
//                 <Typography variant="body1" color="text.secondary">
//                   No partners match your filters.
//                 </Typography>
//               </Card>
//             </Grid>
//           )}

//           {filtered.map((p) => (
//             <Grid item xs={12} key={p.id}>
//               <Card
//                 role="button"
//                 tabIndex={0}
//                 onClick={() => setSelectedPartner(p)}
//                 onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelectedPartner(p)}
//                 sx={{
//                   borderRadius: 2,
//                   cursor: 'pointer',
//                   border: selectedPartner?.id === p.id ? '2px solid #673ab7' : '1px solid #e0e0e0',
//                   transition: 'border-color 0.2s ease',
//                   '&:hover': { borderColor: '#673ab7' }
//                 }}
//               >
//                 <CardContent>
//                   <Grid container spacing={2} alignItems="center">
//                     {/* Logo + Name */}
//                     <Grid item xs={12} md={3} textAlign="center">
//                       <Avatar src={p.logo} alt={p.name} sx={{ width: 80, height: 80, margin: 'auto', mb: 1 }} />
//                       <Typography variant="subtitle1" fontWeight={700}>
//                         {p.name}{' '}
//                         <Typography component="span" variant="subtitle2">
//                           • {p.weight}
//                         </Typography>
//                       </Typography>
//                       <Typography variant="caption" color="text.secondary">
//                         {p.type} • {p.serviceMode === 'E' ? 'Express' : 'Surface'}
//                       </Typography>
//                     </Grid>

//                     {/* Charges */}
//                     <Grid item xs={12} md={5}>
//                       <Accordion disableGutters>
//                         <AccordionSummary
//                           expandIcon={<ExpandMoreIcon />}
//                           aria-controls={`charges-content-${p.id}`}
//                           id={`charges-header-${p.id}`}
//                           sx={{ background: '#f3e5f5', borderRadius: 2 }}
//                         >
//                           <Typography variant="subtitle2" fontWeight="bold">
//                             Charges
//                           </Typography>
//                         </AccordionSummary>
//                         <AccordionDetails sx={{ background: '#f3e5f5' }}>
//                           <Box sx={{ p: 2, pt: 0 }}>
//                             <Typography variant="body2">Weight Charge: {inr.format(p.charges.weightCharge || 0)}</Typography>
//                             <Typography variant="body2">Fuel Charge: {inr.format(p.charges.fuelCharge || 0)}</Typography>
//                             <Typography variant="body2">Freight Charges: {inr.format(p.charges.freightCharge || 0)}</Typography>
//                             <Typography variant="body2">COD Charges: {inr.format(p.charges.codCharge || 0)}</Typography>

//                             <Divider sx={{ my: 1 }} />

//                             <Typography variant="subtitle2" fontWeight="bold">
//                               Additional
//                             </Typography>
//                             <Typography variant="body2">+ GST: {inr.format(p.additional.gst || 0)}</Typography>
//                             {/* <Typography variant="body2">Vol. Weight: {p.additional.volWeight}</Typography> */}
//                             <Typography variant="body2">Charged Weight: {p.additional.chargedWeight}</Typography>
//                             <Typography variant="body2">Minimum Weight: {p.additional.minWeight}</Typography>
//                           </Box>
//                         </AccordionDetails>
//                       </Accordion>
//                     </Grid>

//                     {/* Price + Rating */}
//                     <Grid item xs={12} md={4} textAlign="center">
//                       <Box sx={{ borderRadius: 2, p: 2 }}>
//                         <Typography variant="h5" fontWeight="bold">
//                           {inr.format(p.price)}
//                         </Typography>
//                         <Typography variant="body2" color="text.secondary">
//                           Zone: 📍 {p.zone}
//                         </Typography>
//                         <Box sx={{ display: 'flex', justifyContent: 'center', mt: 1 }}>
//                           {Array.from({ length: 5 }).map((_, i) => (
//                             <StarIcon key={i} sx={{ color: '#fbc02d', opacity: i + 1 <= Math.round(p.rating) ? 1 : 0.35 }} />
//                           ))}
//                         </Box>
//                       </Box>
//                       <Typography variant="caption" display="block" sx={{ mt: 1, color: 'text.secondary' }}>
//                         Estimated Delivery: {p.delivery || '-'} • Pickup: {p.pickup || '-'}
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>

//         {/* Bottom CTA */}
//         <Box sx={{ mt: 4, textAlign: 'center' }}>
//           <Button
//             variant="contained"
//             color="success"
//             disabled={!selectedPartner}
//             onClick={handleShipOrder}
//             sx={{ px: 4, py: 1.5, fontSize: 16, fontWeight: 700, borderRadius: 2, textTransform: 'none' }}
//           >
//             {selectedPartner ? `AWB Generate & Ship With ${selectedPartner.name}` : 'AWB Generate & Ship With'}
//           </Button>
//         </Box>
//       </Box>

//       <ToastContainer position="top-right" autoClose={2500} />
//     </Box>
//   );
// }

// WHEN SHIP NOW CICKED NOTHING HAPPENS
// import React, { useEffect, useMemo, useState } from 'react';
// import {
//   Box,
//   Button,
//   Typography,
//   Card,
//   CardContent,
//   Grid,
//   Avatar,
//   Divider,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Chip,
//   TextField,
//   CircularProgress,
//   Alert
// } from '@mui/material';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import StarIcon from '@mui/icons-material/Star';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import axios from 'axios';

// // slices - adjust paths if needed
// import {
//   fetchRates,
//   selectRates,
//   selectRatesLoading,
//   selectRatesError
// } from '../../../../api/newOrder/oneDelhivery/createDelhiveryOrderSlice';
// // createOrder thunk (your provided file)
// import { createOrder } from '../../../../api/newOrder/createOrderSlice';

// const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
// const ratingBand = (r) => (r >= 4.5 ? 'High' : r >= 3.5 ? 'Medium' : 'Low');

// export default function ShipNow({ shipment: propShipment = null, forceFetchKey = null }) {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const dispatch = useDispatch();

//   // Accept shipment from prop OR location.state
//   const locState = location?.state || {};
//   const incomingShipment = propShipment || locState.shipment || null;
//   const incomingOrderId = locState.orderId || incomingShipment?.orderId || null;
//   const stamp = locState.stamp ?? forceFetchKey ?? null; // accept either

//   // orders list fallback
//   const ordersList = useSelector((s) => s.orders?.data || []);

//   // resolved server order object
//   const [sourceOrder, setSourceOrder] = useState(() => incomingShipment?.raw || null);

//   // UI state (kept same layout)
//   const [selectedPartner, setSelectedPartner] = useState(null);
//   const [mode, setMode] = useState('All');
//   const [partner, setPartner] = useState('All');
//   const [rating, setRating] = useState('All');
//   const [search, setSearch] = useState('');

//   // rates selector
//   const rates = useSelector(selectRates);
//   const ratesLoading = useSelector(selectRatesLoading);
//   const ratesError = useSelector(selectRatesError);

//   // Display vals
//   const displayPickup =
//     incomingShipment?.pickupPincode ||
//     incomingShipment?.pickup ||
//     (sourceOrder ? sourceOrder.pickupDestinationDetails?.pickupPincode || sourceOrder.orderDetails?.pickupPoint : '') ||
//     '';
//   const displayDeliver =
//     incomingShipment?.destinationPincode ||
//     incomingShipment?.delivery ||
//     (sourceOrder ? sourceOrder.pickupDestinationDetails?.destinationPincode || sourceOrder.destinationDetails?.city : '') ||
//     '';

//   // keep sourceOrder synced: prefer incomingShipment.raw, else find by orderId in store
//   useEffect(() => {
//     if (incomingShipment?.raw) {
//       setSourceOrder(incomingShipment.raw);
//       return;
//     }
//     if (incomingOrderId) {
//       const found = ordersList.find(
//         (o) =>
//           String(o.orderId || '').toLowerCase() === String(incomingOrderId || '').toLowerCase() ||
//           String(o._id || '').toLowerCase() === String(incomingOrderId || '').toLowerCase()
//       );
//       setSourceOrder(found || null);
//     }
//   }, [incomingShipment, incomingOrderId, ordersList]);

//   // helper: fetch single order from API by id (used before createOrder if needed)
//   const fetchOrderById = async (orderId) => {
//     try {
//       const token = localStorage.getItem('token') || '';
//       const res = await axios.get(`${import.meta.env.VITE_APP_BASE_API}/order/${encodeURIComponent(orderId)}`, {
//         headers: {
//           Accept: 'application/json',
//           ...(token ? { Authorization: `Bearer ${token}` } : {})
//         },
//         timeout: 20000
//       });
//       return res.data?.data ?? res.data ?? null;
//     } catch (err) {
//       console.error('fetchOrderById error', err);
//       throw err;
//     }
//   };

//   // useEffect to fetch rates whenever orderId or stamp/forceFetchKey changes
//   useEffect(() => {
//     const origin =
//       incomingShipment?.pickupPincode ||
//       sourceOrder?.pickupDestinationDetails?.pickupPincode ||
//       sourceOrder?.orderDetails?.pickupPoint ||
//       incomingShipment?.pickup ||
//       '';
//     const destination =
//       incomingShipment?.destinationPincode ||
//       sourceOrder?.pickupDestinationDetails?.destinationPincode ||
//       sourceOrder?.destinationDetails?.destinationPincode ||
//       incomingShipment?.delivery ||
//       '';

//     const pkgExists =
//       !!(incomingShipment?.raw?.metaData?.packages?.length) ||
//       !!incomingShipment?.raw?.package ||
//       !!(sourceOrder?.metaData?.packages?.length) ||
//       !!sourceOrder?.package ||
//       false;

//     if (!origin || !destination || !pkgExists) return;

//     // dispatch the thunk with either shipment or orderId
//     if (incomingShipment) {
//       dispatch(fetchRates({ shipment: incomingShipment, stamp }));
//     } else if (incomingOrderId) {
//       dispatch(fetchRates({ orderId: incomingOrderId, stamp }));
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [dispatch, incomingOrderId, incomingShipment, sourceOrder?.orderDetails?.orderId, stamp]);

//   // Normalize rates -> partners (kept same UI)
//   const delhiveryPartners = useMemo(() => {
//     if (!rates?.quotes) return [];
//     const logo = 'https://b2b.truxcargo.com/uploads/small.png';
//     return rates.quotes
//       .filter((q) => q.ok)
//       .map((q) => {
//         const serviceMode = q.billingMode === 'E' ? 'E' : 'S';
//         const chargedKg = (Number(q.chargedWeight || 0) / 1000).toFixed(2);
//         const additionalGST = Number(q.tax?.CGST || 0) + Number(q.tax?.SGST || 0) + Number(q.tax?.IGST || 0) || 0;
//         const row = q.raw || {};
//         const charges = {
//           weightCharge: Number(row.charge_DL || 0),
//           fuelCharge: Number(row.charge_FSC || 0),
//           freightCharge: Number(row.charge_DPH || 0),
//           codCharge: Number(row.charge_COD || 0)
//         };
//         const additional = {
//           gst: additionalGST,
//           volWeight: '-',
//           chargedWeight: `${chargedKg} Kg`,
//           minWeight: '-'
//         };

//         return {
//           id: `delhivery-${serviceMode}-${Math.random().toString(36).slice(2, 8)}`,
//           name: 'Delhivery',
//           logo,
//           weight: `${chargedKg}KG ${serviceMode === 'E' ? '✈️' : '🚚'}`,
//           type: 'B2C',
//           serviceMode,
//           charges,
//           additional,
//           price: Number(q.totalAmount || 0),
//           zone: q.zone || '-',
//           rating: serviceMode === 'E' ? 4.4 : 4.5,
//           delivery: '-',
//           pickup: 'Tomorrow'
//         };
//       });
//   }, [rates]);

//   const partnersData = delhiveryPartners;
//   const partnerNames = useMemo(() => Array.from(new Set(partnersData.map((p) => p.name))).sort(), [partnersData]);

//   const filtered = useMemo(() => {
//     return partnersData.filter((p) => {
//       const okMode = mode === 'All' || p.serviceMode === mode;
//       const okPartner = partner === 'All' || p.name === partner;
//       const okRating = rating === 'All' || ratingBand(p.rating) === rating;
//       const okSearch =
//         !search.trim() ||
//         p.name.toLowerCase().includes(search.trim().toLowerCase()) ||
//         (p.zone || '').toLowerCase() === search.trim().toLowerCase();
//       return okMode && okPartner && okRating && okSearch;
//     });
//   }, [partnersData, mode, partner, rating, search]);

//   const clearFilters = () => {
//     setMode('All');
//     setPartner('All');
//     setRating('All');
//     setSearch('');
//   };

//   const handleSelect = (p) => setSelectedPartner(p);

//   // Build final payload strictly from baseOrder (server object)
//   const buildPayloadFromBaseOrder = (baseOrder = {}) => {
//     // helpers to read nested fields safely
//     const pick = (obj, path, fallback = '') => {
//       try {
//         return path.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : null), obj) ?? fallback;
//       } catch {
//         return fallback;
//       }
//     };

//     // packages from metaData OR packages
//     const packages =
//       (baseOrder.metaData && Array.isArray(baseOrder.metaData.packages) && baseOrder.metaData.packages) ||
//       (Array.isArray(baseOrder.packages) && baseOrder.packages) ||
//       (baseOrder.package ? [baseOrder.package] : []);

//     const weightDimensions = baseOrder.weightDimensionsDetails || {};

//     // payment mode fallback
//     const modeInvoice = baseOrder.modeInvoiceDetails || baseOrder.modeInvoiceDetails || {};
//     const paymentMode = modeInvoice.payment_mode || baseOrder.payment_mode || baseOrder.modeInvoiceDetails?.payment_mode || '';

//     // cod / payment_amount fields
//     const cod_amount = baseOrder.cod_amount ?? baseOrder.metaData?.cod_amount ?? 0;
//     const payment_amount = baseOrder.payment_amount ?? baseOrder.modeInvoiceDetails?.payment_amount ?? baseOrder.modeInvoiceDetails?.payment_amount ?? 0;

//     const payload = {
//       orderDetails: {
//         orderId: pick(baseOrder, 'orderDetails.orderId', pick(baseOrder, 'orderId', pick(baseOrder, '_id', incomingOrderId || ''))),
//         pickupPoint: pick(baseOrder, 'orderDetails.pickupPoint', pick(baseOrder, 'pickupPoint', '')),
//         deliveryType: pick(baseOrder, 'orderDetails.deliveryType', pick(baseOrder, 'deliveryType', '')),
//         pickupPincode: pick(baseOrder, 'pickupDestinationDetails.pickupPincode', ''),
//         destinationPincode: pick(baseOrder, 'pickupDestinationDetails.destinationPincode', '')
//       },

//       sellerDetails: {
//         sellerName: pick(baseOrder, 'sellerDetails.sellerName', ''),
//         sellerAddress: pick(baseOrder, 'sellerDetails.sellerAddress', ''),
//         sellerGSTIN: pick(baseOrder, 'sellerDetails.sellerGSTIN', ''),
//         sellerMobileNumber: pick(baseOrder, 'sellerDetails.sellerMobileNumber', ''),
//         businessName: pick(baseOrder, 'sellerDetails.businessName', ''),
//         invoiceNumber: pick(baseOrder, 'sellerDetails.invoiceNumber', ''),
//         ewaybilNumber: pick(baseOrder, 'sellerDetails.ewaybilNumber', '')
//       },

//       destinationDetails: {
//         customerName: pick(baseOrder, 'destinationDetails.customerName', ''),
//         phoneNumber: pick(baseOrder, 'destinationDetails.phoneNumber', ''),
//         alternetPhoneNumber: pick(baseOrder, 'destinationDetails.alternetPhoneNumber', pick(baseOrder, 'destinationDetails.alternatePhoneNumber', '')),
//         address: pick(baseOrder, 'destinationDetails.address', ''),
//         city: pick(baseOrder, 'destinationDetails.city', ''),
//         state: pick(baseOrder, 'destinationDetails.state', ''),
//         country: pick(baseOrder, 'destinationDetails.country', 'India'),
//         emailAddress: pick(baseOrder, 'destinationDetails.emailAddress', ''),
//         consigneeGSTIN: pick(baseOrder, 'destinationDetails.consigneeGSTIN', '')
//       },

//       otherDetails: {
//         productDetail: pick(baseOrder, 'otherDetails.productDetail', pick(baseOrder, 'otherDetails.productDetail', '')),
//         productPrice: pick(baseOrder, 'otherDetails.productPrice', ''),
//         HSNCode: pick(baseOrder, 'otherDetails.HSNCode', ''),
//         ewaybillNumber: pick(baseOrder, 'otherDetails.ewaybillNumber', pick(baseOrder, 'otherDetails.ewaybillNumber', '')),
//         invoiceNumber: pick(baseOrder, 'otherDetails.invoiceNumber', pick(baseOrder, 'modeInvoiceDetails.invoiceNumber', '')),
//         // include packages and weightDimensions if present
//         packages,
//         weightDimensions
//       },

//       paymentDetails: {
//         paymentMode,
//         payment_amount,
//         cod_amount
//       },

//       carrier: selectedPartner?.name || 'Delhivery',
//       serviceMode: selectedPartner?.serviceMode || 'S',

//       sourceOrderId: pick(baseOrder, 'orderDetails.orderId', pick(baseOrder, 'orderId', pick(baseOrder, '_id', incomingOrderId || '')))
//     };

//     return payload;
//   };

//   // Main ship action (AWB Generate & Ship With)
//  const handleShipOrder = async () => {
//    if (!selectedPartner) {
//      toast.error('Please select a shipping partner.', { position: 'top-right' });
//      return;
//    }

//    // Resolve base order from sourceOrder or incomingShipment
//    let baseOrder = sourceOrder || incomingShipment?.raw || incomingShipment;

//    // If baseOrder still missing, fetch from backend (optional, remove this too if needed)
//    if (!baseOrder && incomingOrderId) {
//      try {
//        baseOrder = await fetchOrderById(incomingOrderId);
//        setSourceOrder(baseOrder || null);
//      } catch (err) {
//        toast.error('Unable to fetch order details.', { position: 'top-right' });
//        return;
//      }
//    }

//    if (!baseOrder) {
//      toast.error('Order data not available.', { position: 'top-right' });
//      return;
//    }

//    // Resolve pickup details (ID → object → pincode)
//    const pickupInfo = await resolvePickupInfo(baseOrder);
//    if (!pickupInfo) {
//      toast.error('Pickup details missing (no pickup point or pincode).', { position: 'top-right' });
//      return;
//    }

//    // Build the final payload (your full mapped order)
//    const payload = buildPayloadFromBaseOrder(baseOrder);

//    // Override correct pickup information
//    if (pickupInfo.pickupPoint) {
//      payload.orderDetails.pickupPoint = pickupInfo.pickupPoint._id || pickupInfo.pickupPoint;
//    }
//    payload.orderDetails.pickupPincode = pickupInfo.pickupPincode || payload.orderDetails.pickupPincode || '';

//    // 🚨 DO NOT CALL API — we only print the payload for now
//    console.log('📦 Final AWB Payload (NO API CALL):', payload);

//    toast.success('Payload prepared. (API call disabled)', { position: 'top-right' });

//    // Later when ready, you will add:
//    // dispatch(createOrder(payload));
//  };

//   return (
//     <Box sx={{ p: { xs: 2, sm: 3 }, background: '#f9f9f9' }}>
//       {/* Shipment Info */}
//       <Card sx={{ borderRadius: 2, mb: 2 }}>
//         <CardContent>
//           <Grid container spacing={2} alignItems="center">
//             <Grid item xs={12} sm={4}>
//               <Typography variant="subtitle2" color="text.secondary">
//                 Pickup From
//               </Typography>
//               <Typography variant="h6">{displayPickup || '-'}</Typography>
//             </Grid>
//             <Grid item xs={12} sm={4}>
//               <Typography variant="subtitle2" color="text.secondary">
//                 Deliver To
//               </Typography>
//               <Typography variant="h6">{displayDeliver || '-'}</Typography>
//             </Grid>
//             <Grid item xs={12} sm={4}>
//               <Grid container spacing={1}>
//                 <Grid item xs={4}>
//                   <Typography variant="subtitle2" color="text.secondary">
//                     Order Value
//                   </Typography>
//                   <Typography variant="h6">—</Typography>
//                 </Grid>
//                 <Grid item xs={4}>
//                   <Typography variant="subtitle2" color="text.secondary">
//                     Payment Mode
//                   </Typography>
//                   <Typography variant="h6">
//                     {sourceOrder?.modeInvoiceDetails?.payment_mode || sourceOrder?.payment_mode || sourceOrder?.payment || '-'}
//                   </Typography>
//                 </Grid>
//                 <Grid item xs={4}>
//                   <Typography variant="subtitle2" color="text.secondary">
//                     Dead Weight
//                   </Typography>
//                   <Typography variant="h6">
//                     {(() => {
//                       const pkg =
//                         incomingShipment?.raw?.metaData?.packages?.[0] || sourceOrder?.metaData?.packages?.[0] || sourceOrder?.package || {};
//                       const w = pkg?.weight || sourceOrder?.weightDimensionsDetails?.weight || '';
//                       const u = pkg?.unit || 'g';
//                       if (!w) return '-';
//                       // if unit gm convert to kg display
//                       if (u.toLowerCase() === 'gm' || u.toLowerCase() === 'g') return `${Number(w) / 1000} kg`;
//                       return `${w} ${u}`;
//                     })()}
//                   </Typography>
//                 </Grid>
//               </Grid>
//             </Grid>
//           </Grid>
//         </CardContent>
//       </Card>

//       {/* Rates loading/error */}
//       {ratesLoading && (
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
//           <CircularProgress size={20} />
//           <Typography variant="body2">Fetching Delhivery rates…</Typography>
//         </Box>
//       )}
//       {!!ratesError && (
//         <Alert severity="error" sx={{ mb: 2 }}>
//           {ratesError?.message || 'Failed to fetch rates'}
//         </Alert>
//       )}

//       {/* Filters simplified */}
//       <Grid container spacing={2} alignItems="center" sx={{ mb: 3 }}>
//         <Grid item xs={12} md={3}>
//           <TextField size="small" fullWidth value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search partner or zone" />
//         </Grid>
//         <Grid item xs={12} md="auto">
//           <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//             {(mode !== 'All' || partner !== 'All' || rating !== 'All' || search) && (
//               <Button onClick={clearFilters} size="small">
//                 Clear
//               </Button>
//             )}
//           </Box>
//         </Grid>
//       </Grid>

//       {/* Partners list */}
//       <Box sx={{ px: { xs: 0, sm: 1, md: 3 } }}>
//         {filtered.length === 0 && !ratesLoading ? (
//           <Card sx={{ borderRadius: 2, p: 3, textAlign: 'center' }}>
//             <Typography variant="body1" color="text.secondary">
//               No partners match your filters.
//             </Typography>
//           </Card>
//         ) : (
//           filtered.map((p) => (
//             <Card
//               key={p.id}
//               role="button"
//               tabIndex={0}
//               onClick={() => setSelectedPartner(p)}
//               onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelectedPartner(p)}
//               sx={{
//                 borderRadius: 2,
//                 cursor: 'pointer',
//                 border: selectedPartner?.id === p.id ? '2px solid #673ab7' : '1px solid #e0e0e0',
//                 transition: 'border-color 0.2s ease',
//                 '&:hover': { borderColor: '#673ab7' },
//                 mb: 2
//               }}
//             >
//               <CardContent>
//                 <Grid container spacing={2} alignItems="center">
//                   <Grid item xs={12} md={3} textAlign="center">
//                     <Avatar src={p.logo} alt={p.name} sx={{ width: 80, height: 80, margin: 'auto', mb: 1 }} />
//                     <Typography variant="subtitle1" fontWeight={700}>
//                       {p.name}{' '}
//                       <Typography component="span" variant="subtitle2">
//                         • {p.weight}
//                       </Typography>
//                     </Typography>
//                     <Typography variant="caption" color="text.secondary">
//                       {p.type} • {p.serviceMode === 'E' ? 'Express' : 'Surface'}
//                     </Typography>
//                   </Grid>

//                   <Grid item xs={12} md={5}>
//                     <Accordion disableGutters>
//                       <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls={`charges-content-${p.id}`} id={`charges-header-${p.id}`} sx={{ background: '#f3e5f5', borderRadius: 2 }}>
//                         <Typography variant="subtitle2" fontWeight="bold">
//                           Charges
//                         </Typography>
//                       </AccordionSummary>
//                       <AccordionDetails sx={{ background: '#f3e5f5' }}>
//                         <Box sx={{ p: 2, pt: 0 }}>
//                           <Typography variant="body2">Weight Charge: {inr.format(p.charges.weightCharge || 0)}</Typography>
//                           <Typography variant="body2">Fuel Charge: {inr.format(p.charges.fuelCharge || 0)}</Typography>
//                           <Typography variant="body2">Freight Charges: {inr.format(p.charges.freightCharge || 0)}</Typography>
//                           <Typography variant="body2">COD Charges: {inr.format(p.charges.codCharge || 0)}</Typography>

//                           <Divider sx={{ my: 1 }} />

//                           <Typography variant="subtitle2" fontWeight="bold">
//                             Additional
//                           </Typography>
//                           <Typography variant="body2">+ GST: {inr.format(p.additional.gst || 0)}</Typography>
//                           <Typography variant="body2">Vol. Weight: {p.additional.volWeight}</Typography>
//                           <Typography variant="body2">Charged Weight: {p.additional.chargedWeight}</Typography>
//                           <Typography variant="body2">Minimum Weight: {p.additional.minWeight}</Typography>
//                         </Box>
//                       </AccordionDetails>
//                     </Accordion>
//                   </Grid>

//                   <Grid item xs={12} md={4} textAlign="center">
//                     <Box sx={{ borderRadius: 2, p: 2 }}>
//                       <Typography variant="h5" fontWeight="bold">
//                         {inr.format(p.price)}
//                       </Typography>
//                       <Typography variant="body2" color="text.secondary">
//                         Zone: 📍 {p.zone}
//                       </Typography>
//                       <Box sx={{ display: 'flex', justifyContent: 'center', mt: 1 }}>
//                         {Array.from({ length: 5 }).map((_, i) => (
//                           <StarIcon key={i} sx={{ color: '#fbc02d', opacity: i + 1 <= Math.round(p.rating) ? 1 : 0.35 }} />
//                         ))}
//                       </Box>
//                     </Box>
//                     <Typography variant="caption" display="block" sx={{ mt: 1, color: 'text.secondary' }}>
//                       Estimated Delivery: {p.delivery || '-'} • Pickup: {p.pickup || '-'}
//                     </Typography>
//                   </Grid>
//                 </Grid>
//               </CardContent>
//             </Card>
//           ))
//         )}

//         {/* Bottom CTA */}
//         <Box sx={{ mt: 4, textAlign: 'center' }}>
//           <Button
//             variant="contained"
//             color="success"
//             disabled={!selectedPartner}
//             onClick={handleShipOrder}
//             sx={{ px: 4, py: 1.5, fontSize: 16, fontWeight: 700, borderRadius: 2, textTransform: 'none' }}
//           >
//             {selectedPartner ? `AWB Generate & Ship With ${selectedPartner.name}` : 'AWB Generate & Ship With'}
//           </Button>
//         </Box>
//       </Box>

//       <ToastContainer position="top-right" autoClose={2500} />
//     </Box>
//   );
// }
