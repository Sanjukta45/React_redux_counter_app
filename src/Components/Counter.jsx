import { useSelector, useDispatch } from 'react-redux';
import {
  increment,
  decrement,
  reset,
  incrementByAmount,
} from '../store/slice/counterSlice';
import { useState } from 'react';
import './Counter.css'; // Add styling

export function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState('');

  const handleAddAmount = () => {
    if (amount) {
      dispatch(incrementByAmount(parseInt(amount)));
      setAmount('');
    }
  };

  return (
    <div className="counter-container">
      <h2>⏱️ Counter App</h2>
      
      <div className="counter-display">
        <h1>{count}</h1>
      </div>

      <div className="button-group">
        <button onClick={() => dispatch(decrement())} className="btn btn-danger">
          ➖ Decrease
        </button>
        
        <button onClick={() => dispatch(increment())} className="btn btn-success">
          ➕ Increase
        </button>
        
        <button onClick={() => dispatch(reset())} className="btn btn-warning">
          🔄 Reset
        </button>
      </div>

      <div className="custom-amount">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          className="input"
        />
        <button onClick={handleAddAmount} className="btn btn-info">
          Add Amount
        </button>
      </div>
    </div>
  );
}