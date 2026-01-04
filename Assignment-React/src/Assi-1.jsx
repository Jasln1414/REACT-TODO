import React, { useState, useRef } from 'react';
import './index.css'; 

const FormExample = () => {
  const [inputValue, setInputValue] = useState(''); 
  const inputRef = useRef(null); 
const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') {
      alert('Input cannot be empty!');
      inputRef.current.focus(); 
    } else {
      console.log('Input Value:', inputValue);
      setInputValue(''); 
    }
  };
const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  return (
    <div className="form-container">
     
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="inputField">Enter Text:</label>
          <input
            id="inputField"
            type="text"
            ref={inputRef} 
            value={inputValue} 
            onChange={handleInputChange} 
            className="input-field"
            placeholder="Type something..."
          />
        </div>
        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  );
};
export default FormExample;
