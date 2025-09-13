import { useState } from 'react';
import axios from 'axios';

function App() {
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [result, setResult] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async () => {
    try {
      const response = await axios.post('https://flames-8qfw.onrender.com/flames', {
        name1, 
        name2
        // email
      });
      setResult(response.data.result);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-200 to-purple-300 flex flex-col justify-center items-center p-6">
      <h1 className="text-4xl font-bold mb-6 text-white">🔥 FLAMES Checker 🔥</h1>
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-2 border rounded"
          value={name1}
          onChange={e => setName1(e.target.value)}
        />
        <input
          type="text"
          placeholder="Crush's Name"
          className="w-full p-2 border rounded"
          value={name2}
          onChange={e => setName2(e.target.value)}
        />
        {/* <input
          type="email"
          placeholder="Your Email"
          className="w-full p-2 border rounded"
          value={email}
          onChange={e => setEmail(e.target.value)}
        /> */}
        <button
          className="w-full bg-pink-500 text-white py-2 rounded hover:bg-pink-600"
          onClick={handleSubmit}
        >
          Check FLAMES
        </button>
        {result && (
          <div className="mt-4 text-center text-lg text-purple-700">
            💖 Result: <strong>{result}</strong>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
