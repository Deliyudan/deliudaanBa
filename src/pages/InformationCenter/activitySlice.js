
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  logsBySection: {
    "Bulk Order Import": [
      {
        start: "21 Sep 2025 | 10:10 AM",
        end: "21 Sep 2025 | 10:15 AM",
        total: 120,
        success: 118,
        error: 2,
      },
    ],
    "Bulk Courier Assign": [
      {
        start: "20 Sep 2025 | 11:00 PM",
        end: "20 Sep 2025 | 11:02 PM",
        total: 85,
        success: 80,
        error: 5,
      },
    ],
    "Bulk Courier Reassign": [
      {
        start: "19 Sep 2025 | 6:40 PM",
        end: "19 Sep 2025 | 6:45 PM",
        total: 50,
        success: 49,
        error: 1,
      },
    ],
    "Bulk Pickup Schedule": [
      {
        start: "18 Sep 2025 | 5:00 PM",
        end: "18 Sep 2025 | 5:05 PM",
        total: 40,
        success: 40,
        error: 0,
      },
    ],
    "Bulk Invoice Download": [
      {
        start: "17 Sep 2025 | 9:30 AM",
        end: "17 Sep 2025 | 9:31 AM",
        total: 30,
        success: 30,
        error: 0,
      },
    ],
    "Bulk Label Download": [
      {
        start: "20 Sep 2025 | 11:44 PM",
        end: "20 Sep 2025 | 11:44 PM",
        total: 57,
        success: 51,
        error: 6,
      },
      {
        start: "17 Sep 2025 | 6:20 PM",
        end: "17 Sep 2025 | 6:20 PM",
        total: 7,
        success: 2,
        error: 5,
      },
    ],
    "Bulk LM Label Download (International)": [
      {
        start: "15 Sep 2025 | 1:00 PM",
        end: "15 Sep 2025 | 1:03 PM",
        total: 12,
        success: 12,
        error: 0,
      },
    ],
    "Bulk Manifest Download": [
      {
        start: "14 Sep 2025 | 3:10 PM",
        end: "14 Sep 2025 | 3:15 PM",
        total: 70,
        success: 70,
        error: 0,
      },
    ],
    "Bulk NDR Escalation": [
      {
        start: "14 Sep 2025 | 12:00 PM",
        end: "14 Sep 2025 | 12:02 PM",
        total: 22,
        success: 20,
        error: 2,
      },
    ],
    "Bulk Proof of Delivery": [
      {
        start: "13 Sep 2025 | 4:45 PM",
        end: "13 Sep 2025 | 4:50 PM",
        total: 15,
        success: 15,
        error: 0,
      },
    ],
    "Bulk Weight Discrepancy": [
      {
        start: "13 Sep 2025 | 10:00 AM",
        end: "13 Sep 2025 | 10:02 AM",
        total: 10,
        success: 9,
        error: 1,
      },
    ],
    "Bulk Order Data Download": [
      {
        start: "12 Sep 2025 | 6:30 PM",
        end: "12 Sep 2025 | 6:35 PM",
        total: 45,
        success: 45,
        error: 0,
      },
    ],
    "Bulk Return": [
      {
        start: "12 Sep 2025 | 9:00 AM",
        end: "12 Sep 2025 | 9:02 AM",
        total: 25,
        success: 25,
        error: 0,
      },
    ],
    "Bulk Exchange": [
      {
        start: "11 Sep 2025 | 3:20 PM",
        end: "11 Sep 2025 | 3:25 PM",
        total: 14,
        success: 14,
        error: 0,
      },
    ],
    "Channel Synced Orders": [
      {
        start: "11 Sep 2025 | 11:00 AM",
        end: "11 Sep 2025 | 11:02 AM",
        total: 60,
        success: 58,
        error: 2,
      },
    ],
    "Weight Insights Update": [
      {
        start: "10 Sep 2025 | 7:15 PM",
        end: "10 Sep 2025 | 7:18 PM",
        total: 35,
        success: 35,
        error: 0,
      },
    ],
    "CATALOG": [
      {
        start: "09 Sep 2025 | 5:00 PM",
        end: "09 Sep 2025 | 5:05 PM",
        total: 99,
        success: 99,
        error: 0,
      },
    ],
    "Channel Catalog Import": [
      {
        start: "08 Sep 2025 | 2:30 PM",
        end: "08 Sep 2025 | 2:32 PM",
        total: 23,
        success: 22,
        error: 1,
      },
    ],
    "Master Catalog Import": [
      {
        start: "08 Sep 2025 | 9:00 AM",
        end: "08 Sep 2025 | 9:03 AM",
        total: 12,
        success: 12,
        error: 0,
      },
    ],
    "ONDC Catalog Import": [
      {
        start: "07 Sep 2025 | 4:00 PM",
        end: "07 Sep 2025 | 4:05 PM",
        total: 20,
        success: 20,
        error: 0,
      },
    ],
    "ONDC Catalog Download": [
      {
        start: "06 Sep 2025 | 11:00 AM",
        end: "06 Sep 2025 | 11:02 AM",
        total: 18,
        success: 17,
        error: 1,
      },
    ],
  },
};

const activitySlice = createSlice({
  name: "activity",
  initialState,
  reducers: {
    addLog: (state, action) => {
      const { section, log } = action.payload;
      if (!state.logsBySection[section]) {
        state.logsBySection[section] = [];
      }
      state.logsBySection[section].unshift(log);
    },
  },
});

export const { addLog } = activitySlice.actions;
export default activitySlice.reducer;
