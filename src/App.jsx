import { useState, useCallback, useEffect } from 'react';

function App() {
  // Password ki length store karta hai
  const [length, setLength] = useState(8);

  // Numbers allow karne ka option
  const [numberAllowed, setNumberAllowed] = useState(false);

  // Special characters allow karne ka option
  const [charAllowed, setCharAllowed] = useState(false);

  // Final generated password
  const [password, setPassword] = useState("");

  // Password generator function
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"; // base letters

    if (numberAllowed) str += "0123456789"; // numbers add karo agar allowed hai
    if (charAllowed) str += "!@#$%^&*(){}"; // special characters add karo agar allowed hai

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length); // random index
      pass += str.charAt(char); // character add karo
    }

    setPassword(pass); // password state update
  }, [length, numberAllowed, charAllowed]);

  // Page load hone par aur jab bhi settings change ho password auto generate karo
  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator]);

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-800">
        
        {/* Heading */}
        <h1 className='text-white text-center my-3'>Password Generator</h1>

        {/* Password display + Copy button */}
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3"
            placeholder="password"
            readOnly
          />
          <button
            className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
            onClick={() => {
              navigator.clipboard.writeText(password);
              alert("Password Copied!");
            }}
          >
            Copy
          </button>
        </div>

        {/* Length slider */}
        <div className='flex text-sm gap-x-2'>
          <input 
            type="range"
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e) => { setLength(e.target.value) }}
          />
          <label>Length: {length}</label>
        </div>

        {/* Checkboxes side by side */}
        <div className="flex items-center gap-x-4 mt-3">
          {/* Numbers */}
          <div className="flex items-center gap-x-1">
            <input
              type='checkbox'
              defaultChecked={numberAllowed}
              id='numberInput'
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
            />
            <label htmlFor='numberInput'>Numbers</label>
          </div>

          {/* Characters */}
          <div className="flex items-center gap-x-1">
            <input
              type='checkbox'
              defaultChecked={charAllowed}
              id='characterInput'
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
            />
            <label htmlFor='characterInput'>Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
