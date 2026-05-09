import React, { createContext, useContext, useReducer } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const BookingContext = createContext();

const initialState = {
  bookings: [],
  currentBooking: null,
  loading: false,
  error: null,
};

const bookingReducer = (state, action) => {
  switch (action.type) {
    case 'BOOKING_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_BOOKINGS_SUCCESS':
      return { ...state, loading: false, bookings: action.payload };
    case 'CREATE_BOOKING_SUCCESS':
      return { 
        ...state, 
        loading: false, 
        bookings: [...state.bookings, action.payload],
        currentBooking: action.payload 
      };
    case 'BOOKING_ERROR':
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export const BookingProvider = ({ children }) => {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  const fetchMyBookings = async () => {
    dispatch({ type: 'BOOKING_START' });
    try {
      const { data } = await axios.get('/api/bookings/my-bookings');
      dispatch({ type: 'FETCH_BOOKINGS_SUCCESS', payload: data.data });
    } catch (err) {
      dispatch({ type: 'BOOKING_ERROR', payload: err.response?.data?.error || 'Failed to fetch bookings' });
    }
  };

  const createBooking = async (bookingData) => {
    dispatch({ type: 'BOOKING_START' });
    try {
      const { data } = await axios.post('/api/bookings', bookingData);
      dispatch({ type: 'CREATE_BOOKING_SUCCESS', payload: data.data.booking });
      return data.data; // Includes order info for Razorpay
    } catch (err) {
      dispatch({ type: 'BOOKING_ERROR', payload: err.response?.data?.error || 'Booking failed' });
      toast.error(err.response?.data?.error || 'Booking failed');
      return null;
    }
  };

  return (
    <BookingContext.Provider value={{ ...state, fetchMyBookings, createBooking }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);
