import { useState } from 'react';

const categories = [
  'Police', 'Fire', 'Ambulance',
  'Garbage', 'Water Supply', 'Electrical', 'Road', 'Other'
];

export default function ComplaintForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    category: categories[0],
    description: '',
    location: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', phone: '', category: categories[0], description: '', location: '' });
      } else {
        alert('Submission failed');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong');
    }
  };

  if (submitted) {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-green-100 border border-green-400 rounded">
        <h2 className="text-xl font-bold text-green-700">Thank you!</h2>
        <p className="text-green-600">Your complaint has been filed. We'll get back to you soon.</p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-4 bg-primary hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
        >
          File Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md rounded">
      <h2 className="text-3xl font-bold text-red-600">File a Complaint</h2>
      
      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Name (optional)</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Phone</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        >
          {categories.map(cat => <option key={cat}>{cat}</option>)}
        </select>
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows="3"
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Location</label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          required
          placeholder="e.g., Street, City, Landmark"
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
      >
        Submit Complaint
      </button>
    </form>
  );
}