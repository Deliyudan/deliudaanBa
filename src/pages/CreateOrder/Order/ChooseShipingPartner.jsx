// ShippingPartnerPage.jsx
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
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { fetchRates, selectRates, selectRatesLoading, selectRatesError } from '../../../api/newOrder/ratesSlice';
import { selectOrderDraft, selectOrderCreateBody, clearDraft } from '../../../api/newOrder/orderDraftSlice';
import { createOrder } from '../../../api/newOrder/createOrderSlice';
import courierLogos from '../../../assets/courier-logo';

const BRAND = {
  primary: '#6a1b9a',
  primarySoft: '#f3e5f5'
};

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
const ratingBand = (r) => (r >= 4.5 ? 'High' : r >= 3.5 ? 'Medium' : 'Low');

export default function ShippingPartnerPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [selectedPartner, setSelectedPartner] = useState(null);
  const [mode, setMode] = useState('All'); // 'All' | 'S' | 'E'
  const [partner, setPartner] = useState('All');
  const [rating, setRating] = useState('All');
  const [search, setSearch] = useState('');
  const [openChargesId, setOpenChargesId] = useState(null);

  // draft inputs + composed API body
  const draft = useSelector(selectOrderDraft);
  const body = useSelector(selectOrderCreateBody);
  const { pickupPincode, deliverPincode, packages = [], paymentMode, paymentAmount, products = [], product = {} } = draft || {};
  const { pickupPoint = '', deliveryType = '', seller = {}, consignee = {} } = draft || {};

  const generate4DigitHSN = () => Math.floor(1000 + Math.random() * 9000).toString();
  // API rates
  const rates = useSelector(selectRates);
  const ratesLoading = useSelector(selectRatesLoading);
  const ratesError = useSelector(selectRatesError);

  // fetch quotes when core inputs change
  useEffect(() => {
    if (!pickupPincode || !deliverPincode || !packages?.length) return;
    dispatch(fetchRates());
  }, [dispatch, pickupPincode, deliverPincode, packages?.length, paymentMode]);

  // logo resolver
  const resolveLogoForName = (rawName, remoteLogo) => {
    const name = String(rawName || '').trim();
    if (!name) return remoteLogo || null;
    if (courierLogos[name]) return courierLogos[name];
    const normalized = name
      .replace(/\d+(\.\d+)?\s*kg/gi, '')
      .replace(/\d+(\.\d+)?\s*g/gi, '')
      .replace(/\bSurface\b/gi, '')
      .replace(/\bAir\b/gi, '')
      .replace(/\bPrepaid\b/gi, '')
      .replace(/[^a-zA-Z\s]/g, '')
      .trim();
    if (normalized && courierLogos[normalized]) return courierLogos[normalized];
    return remoteLogo || null;
  };

  // map rates -> partner cards (generic + shiprocket examples kept)
  const delhiveryPartners = useMemo(() => {
    if (!rates?.quotes) return [];
    return rates.quotes
      .filter((q) => q.ok)
      .map((q, i) => {
        const serviceMode = q.billingMode === 'E' ? 'E' : 'S';
        const chargedKg = (Number(q.chargedWeight || 0) / 1000).toFixed(2);
        const additionalGST = Number(q.tax?.CGST || 0) + Number(q.tax?.SGST || 0) + Number(q.tax?.IGST || 0) || 0;
        const row = q.raw || {};
        const charges = {
          weightCharge: Number(row.charge_DL || 0),
          fuelCharge: Number(row.charge_FSC || 0),
          freightCharge: Number(row.charge_DPH || 0),
          codCharge: Number(row.charge_COD || 0)
        };
        const additional = {
          gst: additionalGST,
          volWeight: '-',
          chargedWeight: `${chargedKg} Kg`,
          minWeight: '-'
        };
        const localLogo = resolveLogoForName('Delhivery', null);
        return {
          id: `delhivery-${i}-${serviceMode}`,
          name: 'Delhivery',
          logo: localLogo,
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
  }, [rates]);

  const shiprocketPartners = useMemo(() => {
    const candidate =
      rates?.quotes?.[0]?.data?.data?.listing?.shiprocket_services ||
      rates?.quotes?.[0]?.data?.listing?.shiprocket_services ||
      rates?.listing?.shiprocket_services ||
      rates?.combined?.shiprocket ||
      rates?.quotes?.[0]?.data?.combined?.shiprocket;

    const available = candidate?.available_courier_companies || (candidate?.data && candidate.data.available_courier_companies) || null;
    if (!available || !Array.isArray(available)) return [];

    // helper to detect Delhivery-like couriers (case-insensitive)
    const isDelhiveryLike = (name) => {
      if (!name) return false;
      return /\bdelhivery\b/i.test(String(name));
    };

    // Filter out Delhivery entries that are surfaced under shiprocket
    const filtered = available.filter((s) => !isDelhiveryLike(s.courier_name));

    return filtered.map((s) => {
      const price = Number(s.freight_charge || 0) + Number(s.other_charges || 0);
      const remoteLogo = s.courier_company_id
        ? `https://s3.ap-south-1.amazonaws.com/kr-shipmultichannel-mum/courier_logo/${s.courier_company_id}.png`
        : null;
      const localLogo = resolveLogoForName(s.courier_name, remoteLogo);
      return {
        id: `shiprocket-${s.courier_company_id}-${s.id || ''}`,
        name: s.courier_name,
        logo: localLogo,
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
    });
  }, [rates]);

  const partnersData = useMemo(() => [...delhiveryPartners, ...shiprocketPartners], [delhiveryPartners, shiprocketPartners]);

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

  const handleSelect = (p) => setSelectedPartner(p);

  // Accordion toggle — prevent Card clicks from firing when user clicks inside accordion
  const toggleCharges = (id, event) => {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    setOpenChargesId((prev) => (prev === id ? null : id));
  };

  // derive selectedService shape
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

  const handleShipOrder = async () => {
    if (!selectedPartner) {
      toast.error('Please select a shipping partner.', { position: 'top-right' });
      return;
    }

    const safeBody = body || {};
    const safeOrderDetails = { ...(safeBody.orderDetails || {}) };

    // derive selectedService
    const selectedService = deriveSelectedServiceFromPartner(selectedPartner);

    // map serviceMode -> deliveryType (priority: selectedService.serviceMode)
    let mappedDeliveryType = String(safeOrderDetails.deliveryType || deliveryType || '');
    if (selectedService?.serviceMode === 'E') mappedDeliveryType = 'express';
    else if (selectedService?.serviceMode === 'S') mappedDeliveryType = 'surface';
    else mappedDeliveryType = mappedDeliveryType ? String(mappedDeliveryType).toLowerCase() : mappedDeliveryType;

    // 1) derive raw items from draft/products/product (UI shape)
    const rawItems =
      Array.isArray(draft.products) && draft.products.length
        ? draft.products
        : Array.isArray(products) && products.length
          ? products
          : [{ ...product }];

    // small validation: ensure at least one item with a name and numeric price
    const invalidItem = rawItems.findIndex((p) => {
      const name = String(p.productDetail ?? p.name ?? '').trim();
      const price = Number(p.productPrice ?? p.product_price ?? p.selling_price ?? 0);
      return !name || !Number.isFinite(price) || price <= 0;
    });
    if (invalidItem !== -1) {
      toast.error(`Product ${invalidItem + 1}: name and a valid price are required.`, { position: 'top-right' });
      return;
    }

    // 2) build otherDetails.items in expected UI/backend key names (strings where your examples used strings)
    const otherDetailsItems = rawItems.map((p) => {
      return {
        productDetail: String(p.productDetail ?? p.name ?? ''),
        productPrice: String(p.productPrice ?? p.product_price ?? p.selling_price ?? '0'),
        HSNCode: p.HSNCode && String(p.HSNCode).trim() !== '' ? String(p.HSNCode) : generate4DigitHSN(),
        // HSNCode: String(p.HSNCode ?? p.hsn ?? ''),
        ewaybillNumber: String(p.ewaybillNumber ?? p.ewaybill ?? ''),
        invoiceNumber: String(p.invoiceNumber ?? p.invoice_no ?? ''),
        SGST: String(p.SGST ?? p.sgst ?? ''),
        codAmount: String(p.cod_amount ?? p.codAmount ?? ''),
        GST: String(p.GST ?? p.gst ?? p.gst_percent ?? '0'),
        quantity: String(p.quantity ?? p.qty ?? '1')
      };
    });

    // aggregated quantity and grand total
    const otherDetailsFromBody = safeBody.otherDetails || {};
    const aggregatedQuantity =
      otherDetailsFromBody.quantity ||
      String((Array.isArray(otherDetailsItems) ? otherDetailsItems.reduce((s, it) => s + Number(it.quantity || 0), 0) : 0) || '0');
    const aggregatedQuantityNumber = Number(aggregatedQuantity) || 0;

    // compute grand total (including GST) to fill grandTotal string (falls back to safeBody if present)
    const grandTotalNumber = rawItems.reduce((s, it) => {
      const qty = Number(it.quantity ?? it.qty ?? 1) || 1;
      const price = Number(it.productPrice ?? it.product_price ?? it.selling_price ?? 0) || 0;
      const gstPercent = Number(it.GST ?? it.gst ?? it.gst_percent ?? 0) || 0;
      const subtotal = qty * price;
      const gstAmount = subtotal * (gstPercent / 100);
      return s + subtotal + gstAmount;
    }, 0);

    const otherDetails = {
      items: otherDetailsItems,
      quantity: String(aggregatedQuantityNumber || '0'),
      grandTotal: String(otherDetailsFromBody.grandTotal || String(Math.round((grandTotalNumber + Number.EPSILON) * 100) / 100 || '0'))
    };

    // 3) weightDimensionsDetails: compute volumetric + applicable weight (e.g. 0.4)
    const pkg = Array.isArray(packages) && packages.length ? packages[0] : {};

    const rawWeight = Number(pkg.weight) || 0;
    const unit = String(pkg.unit || 'kg').toLowerCase();
    const lengthNum = Number(pkg.length) || 0;
    const widthNum = Number(pkg.width) || 0;
    const heightNum = Number(pkg.height) || 0;

    // convert to kg if gm
    const actualKg = unit === 'gm' ? rawWeight / 1000 : rawWeight;

    // volumetric weight in kg = (L * W * H) / 5000
    const volumetricKg =
      lengthNum > 0 && widthNum > 0 && heightNum > 0 ? Number(((lengthNum * widthNum * heightNum) / 5000).toFixed(2)) : 0;

    // applicable = max(actual, volumetric)
    const applicableKg = Number(Math.max(actualKg, volumetricKg).toFixed(2));

    const weightDimensionsDetails = {
      weight: actualKg, // in kg
      quantity: aggregatedQuantityNumber || 0,
      length: lengthNum,
      width: widthNum,
      height: heightNum,
      volumetricWeight: volumetricKg, // e.g. 0.4
      applicableWeight: applicableKg // e.g. 0.4
    };

    // 4) modeInvoiceDetails: UPDATED to include transactionId + insurance
    const modeInvoiceDetails = {
      payment_mode: safeBody?.modeInvoiceDetails?.payment_mode || paymentMode || 'Prepaid',
      payment_amount: Number(safeBody?.modeInvoiceDetails?.payment_amount ?? paymentAmount ?? otherDetails.grandTotal ?? 0) || 0,
      transactionId: safeBody?.modeInvoiceDetails?.transactionId || '',
      insurance: safeBody?.modeInvoiceDetails?.insurance ?? true
    };

    // 5) orderDetails: include orderId only if present in body/draft (we do NOT auto-generate)
    const finalOrderDetails = {
      ...safeOrderDetails,
      pickupPoint,
      deliveryType: mappedDeliveryType
    };
    const existingOrderId = String(safeOrderDetails.orderId || safeBody.order_id || '').trim();
    if (existingOrderId) finalOrderDetails.orderId = existingOrderId;
    else {
      if (!finalOrderDetails.orderId) delete finalOrderDetails.orderId;
    }

    // 6) sellerDetails
    const sellerDetails = {
      sellerName: seller?.sellerName || seller?.name || '',
      sellerAddress: seller?.sellerAddress || seller?.address || '',
      businessName: seller?.businessName || '',
      sellerGSTIN: seller.sellerGSTIN || '',
      sellerMobileNumber: seller.sellerMobileNumber || '',
      invoiceNumber: seller.invoiceNumber || '',
      ewaybilNumber: seller.ewaybilNumber || ''
    };

    // 7) destinationDetails
    const destinationDetails = {
      customerName: consignee?.customerName || consignee?.name || '',
      phoneNumber: consignee?.phoneNumber || consignee?.mobile || '',
      alternetPhoneNumber: consignee?.alternetPhoneNumber || '',
      emailAddress: consignee?.emailAddress || '',
      consigneeGSTIN: consignee?.consigneeGSTIN || '',
      address: consignee?.address || '',
      city: consignee?.city || '',
      state: consignee?.state || '',
      country: consignee?.country || 'India'
    };

    // 8) selectedService: UPDATED to match example { provider, courier_company_id, rate, zone }
    const selSvc = selectedService
      ? {
          provider: String(selectedService.provider || selectedPartner?.name || '').toLowerCase(), // "shiprocket"
          courier_company_id:
            selectedService.courier_company_id != null
              ? String(selectedService.courier_company_id)
              : selectedPartner?.id?.startsWith('shiprocket-')
                ? String(selectedPartner.id.split('-')[1] || '')
                : '',
          rate: Number(selectedService.cost || selectedPartner?.price || 0),
          zone: selectedPartner?.zone || ''
        }
      : null;

    // 9) final payload
    const payload = {
      selectedService: selSvc,
      pickupDestinationDetails: {
        pickupPincode: String(pickupPincode || ''),
        destinationPincode: String(deliverPincode || '')
      },
      weightDimensionsDetails,
      modeInvoiceDetails,
      orderDetails: finalOrderDetails,
      sellerDetails,
      otherDetails,
      destinationDetails
    };

    try {
      const res = await dispatch(createOrder(payload)).unwrap();

      const serverData = res?.data ?? null;
      const msg = res?.message || 'Order created successfully';

      // parse waybill / upload_wbn
      let waybill = null;
      let uploadWbn = null;
      try {
        uploadWbn = serverData?.metaData?.upload_wbn ?? serverData?.upload_wbn ?? null;
        const pkgs = serverData?.metaData?.packages;
        if (Array.isArray(pkgs) && pkgs.length) {
          waybill = pkgs[0]?.waybill ?? null;
        }
      } catch (e) {
        // ignore
      }

      if (waybill || uploadWbn) {
        const parts = [];
        if (waybill) parts.push(`Waybill: ${waybill}`);
        if (uploadWbn) parts.push(`Upload WBN: ${uploadWbn}`);
        toast.success(`${msg} — ${parts.join(' • ')}`, { position: 'top-right' });
      } else {
        toast.success(msg, { position: 'top-right' });
      }

      await new Promise((resolve) => setTimeout(resolve, 5000));

      dispatch(clearDraft());
      navigate('/shipment/my-order?status=ReadyToShip');
    } catch (err) {
      console.error('createOrder error', err);
      const errMsg =
        err?.message || // now "Error creating order: SKU cannot be repeated."
        err?.original?.error || // extra safety
        'Shipping failed.';
      toast.error(errMsg, { position: 'top-right' });
    }
  };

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

      {/* Rates loading/error */}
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

      {/* Partner cards */}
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
                      <Avatar
                        src={p.logo || undefined}
                        alt={p.name}
                        sx={{
                          width: 80,
                          height: 80,
                          margin: 'auto',
                          mb: 1,
                          boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
                          border: `2px solid ${BRAND.primarySoft}`,
                          bgcolor: BRAND.primarySoft,
                          color: BRAND.primary,
                          fontWeight: 700,
                          objectFit: 'contain'
                        }}
                      >
                        {!p.logo &&
                          String(p.name ?? '')
                            .slice(0, 2)
                            .toUpperCase()}
                      </Avatar>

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
                        sx={{
                          '& .MuiAccordionSummary-root': { cursor: 'pointer' },
                          borderRadius: 2
                        }}
                      >
                        <AccordionSummary
                          expandIcon={<ExpandMoreIcon />}
                          aria-controls={`charges-content-${p.id}`}
                          id={`charges-header-${p.id}`}
                          onClick={(e) => {
                            if (e && e.stopPropagation) {
                              e.stopPropagation();
                              e.preventDefault();
                            }
                          }}
                          sx={{
                            background: BRAND.primarySoft,
                            borderRadius: 2,
                            py: 1
                          }}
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