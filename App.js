import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);

  const generatePlan = async () => {
   try{
    const res = await 
    axios.post("http://localhost:5001/diet",{
        name,
        weight: Number(weight)
      }
    );

    setResult(res.data);
  }catch(error){
    console.error(error);
  }
};

  return (
    <div className="container">
      <h1>🥗 Diet Planner Application</h1>

      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Enter Weight"
        onChange={(e) =>
          setWeight(e.target.value)
        }
      />

      <button onClick={generatePlan}>
        Generate Plan
      </button>

      {result && (
        <div className="card">
          <h2>Welcome {name}</h2>

          <h3>💪 Workout Plan</h3>
          <p>{result.workout}</p>

          <h3>🍳 Breakfast</h3>
          <p>{result.breakfast}</p>

          <h3>🍛 Lunch</h3>
          <p>{result.lunch}</p>

          <h3>🌙 Dinner</h3>
          <p>{result.dinner}</p>
        </div>
      )}
    </div>
  );
}

export default App;