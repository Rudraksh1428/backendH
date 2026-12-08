import React from 'react';
import {
  RecoilRoot,
  atom,
  useRecoilValue,
  useSetRecoilState,
} from 'recoil';

const countAtom = atom({
  key: 'countAtom',
  default: 0,
});

const App = () => {
  return (
    <RecoilRoot>
      <div>
        <Counter />
      </div>
    </RecoilRoot>
  );
};

function Counter() {
  return (
    <div>
      <CountDisplay />
      <Dec />
      <Inc />
    </div>
  );
}

function CountDisplay() {
  const count = useRecoilValue(countAtom);
  return <p>Count: {count}</p>;
}

function Dec() {
  const setCount = useSetRecoilState(countAtom);

  return (
    <div>
      <button onClick={() => setCount((c) => c - 1)}>Decrease</button>
    </div>
  );
}

function Inc() {
  const setCount = useSetRecoilState(countAtom);

  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>Increase</button>
    </div>
  );
}

export default App;