import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

export default function ProductDialog({ open, onClose, onSelect }) {
  // Example product list (this can come from API)
  const productList = [
    { id: 1, name: "product2", sku: "sssss", price: 12, image: "https://cdn-icons-png.flaticon.com/512/3207/3207264.png" },
    { id: 2, name: "baggg", sku: "b111", price: 1000, image: "https://cdn-icons-png.flaticon.com/512/891/891462.png" },
  ];

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Select Product</DialogTitle>
      <DialogContent>
        <List>
          {productList.map((p) => (
            <ListItem
              button
              key={p.id}
              onClick={() => onSelect(p)}
            >
              <ListItemText
                primary={p.name}
                secondary={`SKU: ${p.sku} | ₹${p.price}`}
              />
            </ListItem>
          ))}
        </List>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
      </DialogActions>
    </Dialog>
  );
}
