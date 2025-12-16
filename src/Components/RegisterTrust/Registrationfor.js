import React, { useState } from 'react';
import axios from 'axios';

const Registrationfor = () => {
  const [trustName, setTrustName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [landmark, setLandmark] = useState('');
  const [creationDate, setCreationDate] = useState('');
  const [trustType, setTrustType] = useState('');
  const [objectives, setObjectives] = useState('');
  const [witnessDetails, setWitnessDetails] = useState('');
  const [accountantDetails, setAccountantDetails] = useState('');

  // Files
  const [legalDocs, setLegalDocs] = useState([]);
  const [panCardFile, setPanCardFile] = useState(null);
  const [trusteePhotos, setTrusteePhotos] = useState([]);
  const [nocFile, setNocFile] = useState(null);
  const [idProofs, setIdProofs] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('trustName', trustName);
    formData.append('ownerName', ownerName);
    formData.append('contactNumber', contactNumber);
    formData.append('email', email);
    formData.append('address', address);
    formData.append('city', city);
    formData.append('state', state);
    formData.append('pincode', pincode);
    formData.append('landmark', landmark);
    formData.append('creationDate', creationDate);
    formData.append('trustType', trustType);
    formData.append('objectives', objectives);
    formData.append('witnessDetails', witnessDetails);
    formData.append('accountantDetails', accountantDetails);

    legalDocs.forEach(file => formData.append('legalDocs', file));
    if (panCardFile) formData.append('panCard', panCardFile);
    trusteePhotos.forEach(file => formData.append('trusteePhotos', file));
    if (nocFile) formData.append('noc', nocFile);
    idProofs.forEach(file => formData.append('idProof', file));

    try {
      const res = await axios.post('http://localhost:3001/api/trusts', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log('Trust registered successfully:', res.data);
      alert('Trust Registered Successfully!');
    } catch (err) {
      console.error('Error registering trust:', err);
      alert('Something went wrong!');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8">Trust Registration Form</h1>
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Basic Fields */}
        <Input label="Trust Name" value={trustName} onChange={setTrustName} />
        <Input label="Owner Name" value={ownerName} onChange={setOwnerName} />
        <Input label="Contact Number" value={contactNumber} onChange={setContactNumber} />
        <Input label="Email" value={email} onChange={setEmail} />
        <Input label="Full Address" value={address} onChange={setAddress} />
        <Input label="City" value={city} onChange={setCity} />
        <Input label="State" value={state} onChange={setState} />
        <Input label="Pincode" value={pincode} onChange={setPincode} />
        <Input label="Landmark" value={landmark} onChange={setLandmark} />
        <Input label="Creation Date" value={creationDate} onChange={setCreationDate} type="date" />
        <Input label="Type of Trust" value={trustType} onChange={setTrustType} />
        <TextArea label="Objectives / Purpose" value={objectives} onChange={setObjectives} />
        <TextArea label="Witness Details" value={witnessDetails} onChange={setWitnessDetails} />
        <TextArea label="Accountant / Auditor Details" value={accountantDetails} onChange={setAccountantDetails} />

        {/* File Uploads */}
        <FileInput label="Legal Documents (Multiple)" multiple onChange={setLegalDocs} />
        <FileInput label="PAN Card of Trust" onChange={(file) => setPanCardFile(file)} />
        <FileInput label="Trustee Photos (Multiple)" multiple onChange={setTrusteePhotos} />
        <FileInput label="NOC Document" onChange={(file) => setNocFile(file)} />
        <FileInput label="Identification Proofs (Multiple)" multiple onChange={setIdProofs} />

        {/* Submit */}
        <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700">
          Submit
        </button>
      </form>
    </div>
  );
};

// Reusable input component
const Input = ({ label, value, onChange, type = "text" }) => (
  <div>
    <label className="block mb-1 font-semibold">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full border px-4 py-2 rounded-md"
      required
    />
  </div>
);

// Reusable textarea component
const TextArea = ({ label, value, onChange }) => (
  <div>
    <label className="block mb-1 font-semibold">{label}</label>
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full border px-4 py-2 rounded-md"
      rows="4"
      required
    />
  </div>
);

// File input component
const FileInput = ({ label, multiple = false, onChange }) => (
  <div>
    <label className="block mb-1 font-semibold">{label}</label>
    <input
      type="file"
      multiple={multiple}
      onChange={(e) => {
        if (multiple) {
          onChange(Array.from(e.target.files));
        } else {
          onChange(e.target.files[0]);
        }
      }}
      className="w-full"
      required
    />
  </div>
);

export default Registrationfor;
