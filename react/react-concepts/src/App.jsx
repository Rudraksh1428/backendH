import React, { useState } from 'react';

const App = () => {
  return (
    <div>
      <Counter />
    </div>
  );
};

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <Dec onDecrease={() => setCount(count - 1)} />
      <Inc onIncrease={() => setCount(count + 1)} />
    </div>
  );
}

function Dec({ onDecrease }) {
  return (
    <div>
      <button onClick={onDecrease}>Decrease</button>
    </div>
  );
}

function Inc({ onIncrease }) {
  return (
    <div>
      <button onClick={onIncrease}>Increase</button>
    </div>
  );
}

export default App;