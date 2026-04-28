import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  formData: {
    hcpName: '',
    dateTime: new Date().toISOString().slice(0, 16),
    interactionType: 'meeting',
    attendees: '',
    topicsDiscussed: '',
    materialsShared: '',
    samplesDistributed: '',
    sentiment: 'neutral',
    outcomes: '',
    followUpActions: '',
  },
  chatMessages: [
    { role: 'assistant', content: 'Hello! I am your AI medical assistant. Tell me about your interaction with the HCP, and I will help you fill the form.' }
  ],
  isProcessing: false,
};

export const interactionSlice = createSlice({
  name: 'interaction',
  initialState,
  reducers: {
    updateFormField: (state, action) => {
      const { field, value } = action.payload;
      state.formData[field] = value;
    },
    updateAllFormFields: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    addChatMessage: (state, action) => {
      state.chatMessages.push(action.payload);
    },
    setProcessing: (state, action) => {
      state.isProcessing = action.payload;
    },
    resetForm: (state) => {
      state.formData = initialState.formData;
    }
  },
});

export const { updateFormField, updateAllFormFields, addChatMessage, setProcessing, resetForm } = interactionSlice.actions;

export default interactionSlice.reducer;
