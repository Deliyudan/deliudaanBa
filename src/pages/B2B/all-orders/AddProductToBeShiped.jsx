import React, { useState } from "react";
import {
    Box, TextField, List, ListItem, ListItemAvatar, Avatar,
    ListItemText, Typography, Divider, Button, Paper,
} from "@mui/material";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";

const productsData = [
    { name: "product2", sku: "sssss", price: 12.0 },
    { name: "item", sku: "sku_item", price: 1200.0 },
    { name: "baggg", sku: "bag_sku", price: 1000.0 },
    { name: "itemx", sku: "xxxxx", price: 100.0 },
];

export default function AddProductToBeShiped() {
    const [search, setSearch] = useState("");

    const filteredProducts = productsData.filter(
        (p) =>
            p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.sku.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <Paper
            elevation={2}
            sx={{ width: 400, borderRadius: 2, p: 2, fontFamily: "sans-serif" }}
        >
            <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
                📦 Add products to be shipped
            </Typography>

            {/* Search Bar */}
            <TextField
                fullWidth
                placeholder="Search by product name / SKU code"
                variant="outlined"
                size="small"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{ mb: 2 }}
            />

            {/* Product List */}
            <List sx={{ maxHeight: 250, overflowY: "auto" }}>
                {filteredProducts.map((product, index) => (
                    <React.Fragment key={index}>
                        <ListItem
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                py: 1,
                            }}
                        >
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                                <ListItemAvatar>
                                    <Avatar>
                                        <Inventory2OutlinedIcon />
                                    </Avatar>
                                </ListItemAvatar>
                                <ListItemText
                                    primary={product.name}
                                    secondary={`SKU: ${product.sku}`}
                                />
                            </Box>
                            <Typography variant="body1" fontWeight="bold">
                                ₹{product.price.toFixed(2)}
                            </Typography>
                        </ListItem>
                        <Divider />
                    </React.Fragment>
                ))}
            </List>

            {/* Add Item Button */}
            <Box sx={{ textAlign: "center", mt: 1 }}>
                <Button variant="text" color="primary">
                    + Add item
                </Button>
            </Box>
        </Paper>
    );
}
