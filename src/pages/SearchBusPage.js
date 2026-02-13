import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBuses from '../components/SearchBuses';
import BusResults from '../components/BusResults';

export default function SearchBusPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    date: '',
    selectedBus: null,
    selectedSeats: [],
    passengers: { name: '', age: '', gender: '', mobile: '' }
  });

  const handleBusSelect = (bus) => {
    setFormData({...formData, selectedBus: bus});
    navigate('/select-seats', { state: { formData: {...formData, selectedBus: bus} } });
  };

  return (
    <div className="search-bus-page">
      {step === 1 && <SearchBuses formData={formData} setFormData={setFormData} setStep={setStep} />}
      {step === 2 && <BusResults formData={formData} setFormData={setFormData} setStep={setStep} onSelectBus={handleBusSelect} />}
    </div>
  );
}
