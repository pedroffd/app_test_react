import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    const res = await fetch("http://localhost:3001/transactions");
    const data = await res.json();
    setTransactions(data);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);


  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!amount || !description){
      alert("Please insert all the fields");
      return;
    }

    await fetch("http://localhost:3001/transactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount, description}),
    });

    setAmount("");
    setDescription("");

    fetchTransactions();
  };

  return (
    <div style={{ padding: "30px", maxWidth: "500px", margin: "auto"}}>
      Transaction
      <form onSubmit={handleSubmit}>
        <input 
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          />
          <input 
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button type="submit">Send request</button>

      </form>

    </div>
  )
}

export default App
