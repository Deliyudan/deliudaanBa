import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    selectedOption: null, // default is null
};

const shippingSlice = createSlice({
    name: "shipping",
    initialState,
    reducers: {
        setShippingOption: (state, action) => {
            state.selectedOption = action.payload;
        },
    },
});

export const { setShippingOption } = shippingSlice.actions;
export default shippingSlice.reducer;
