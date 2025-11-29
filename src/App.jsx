import "./App.css";
import { useState, useCallback, useEffect, useRef } from "react";
function App() {
  const [length, setLength] = useState(16);
  const [number, setNumber] = useState(false);
  const [charallow, setCharallow] = useState(false);
  const [password, setPassowrdd] = useState("");

  const passwordGennerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqurstuvwxyz";
    if (number) str += "0123456789";

    if (charallow) str += "!£$%&^@-_()[]?/|";
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassowrdd(pass);
  }, [length, number, charallow, setPassowrdd]);
  useEffect(() => {
    passwordGennerator();
  }, [length, number, charallow, passwordGennerator]);

  const passref = useRef(null);
  const passtoclip = useCallback(() => {
    passref.current?.select();
    passref.current?.setSelectionRange(0, 20);
    window.navigator.clipboard.writeText(password);
  }, [password]);
  return (
    <>
      <div className="flex flex-col w-full max-w-[600px] h-auto m-auto justify-center items-center bg-cyan-600 border-2 rounded-2xl p-4 gap-4 my-50 ">
        <p>Password Generator</p>
        <div className="flex w-full justify-between items-center bg-white/20 rounded-2xl overflow-hidden">
          <input
            className="bg-amber-100 flex-1 p-3 text-center"
            type="text"
            value={password}
            ref={passref}
            readOnly
            placeholder="Password"
          />
          <button className="bg-blue-300 px-4 py-3" onClick={passtoclip}>
            Copy
          </button>
        </div>

        <div className="flex flex-col sm:flex-row justify-center sm:justify-between gap-4 w-full">
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={8}
              max={40}
              value={length}
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label>Length:({length})</label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={number}
              onChange={() => {
                setNumber((prev) => {
                  return !prev;
                });
              }}
            />
            <label>Number</label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={charallow}
              onChange={() => {
                setCharallow((prev) => {
                  return !prev;
                });
              }}
            />
            <label>Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
