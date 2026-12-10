// import React, { useState } from 'react';

// const App = () => {
//   return (
//     <div>
//       <Counter />
//     </div>
//   );
// };

// function Counter() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <p>Count: {count}</p>
//       <CurrentCount  count={count} />
//       <Dec onDecrease={() => setCount(count - 1)} />
//       <Inc onIncrease={() => setCount(count + 1)} />
//     </div>
//   );
// }

// function CurrentCount({count})
// {
//   return <div>
//     {count}
//   </div>
// }

// function Dec({ onDecrease }) {
//   return (
//     <div>
//       <button onClick={onDecrease}>Decrease</button>
//     </div>
//   );
// }

// function Inc({ onIncrease }) {
//   return (
//     <div>
//       <button onClick={onIncrease}>Increase</button>
//     </div>
//   );
// }

// export default App;

// import React from 'react';
// import {
//   RecoilRoot,
//   atom,
//   useRecoilValue,
//   useSetRecoilState,
// } from 'recoil';

// const countAtom = atom({
//   key: 'countAtom',
//   default: 0,
// });

// const App = () => {
//   return (
//     <RecoilRoot>
//       <div>
//         <Counter />
//       </div>
//     </RecoilRoot>
//   );
// };

// function Counter() {
//   return (
//     <div>
//       <CountDisplay />
//       <Dec />
//       <Inc />
//     </div>
//   );
// }

// function CountDisplay() {
//   const count = useRecoilValue(countAtom);
//   return <p>Count: {count}</p>;
// }

// function Dec() {
//   const setCount = useSetRecoilState(countAtom);

//   return (
//     <div>
//       <button onClick={() => setCount((c) => c - 1)}>Decrease</button>
//     </div>
//   );
// }

// function Inc() {
//   const setCount = useSetRecoilState(countAtom);

//   return (
//     <div>
//       <button onClick={() => setCount((c) => c + 1)}>Increase</button>
//     </div>
//   );
// }

// export default App;

// import React, { useState, memo } from 'react';

// const App = () => {
//   return (
//     <div>
//       <Counter />
//     </div>
//   );
// };

// function Counter() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <CountDisplay count={count} />
//       <Dec setCount={setCount} />
//       <Inc setCount={setCount} />
//     </div>
//   );
// }

// function CountDisplay({ count }) {
//   return <p>Count: {count}</p>;
// }

// const Dec = memo(function Dec({ setCount }) {
//   return (
//     <div>
//       <button onClick={() => setCount((c) => c - 1)}>Decrease</button>
//     </div>
//   );
// });

// const Inc = memo(function Inc({ setCount }) {
//   return (
//     <div>
//       <button onClick={() => setCount((c) => c + 1)}>Increase</button>
//     </div>
//   );
// });

// export default App;

// import React from 'react';
// import {
//   RecoilRoot,
//   atom,
//   selector,
//   useRecoilValue,
//   useSetRecoilState,
// } from 'recoil';

// const countAtom = atom({
//   key: 'countAtom',
//   default: 0,
// });

// const isEvenSelector = selector({
//   key: 'isEvenSelector',
//   get: ({ get }) => {
//     const count = get(countAtom);
//     return count % 2 === 0;
//   },
// });

// const App = () => {
//   return (
//     <RecoilRoot>
//       <div>
//         <Counter />
//       </div>
//     </RecoilRoot>
//   );
// };

// function Counter() {
//   return (
//     <div>
//       <CountDisplay />
//       <EvenOddDisplay />
//       <Dec />
//       <Inc />
//     </div>
//   );
// }

// function CountDisplay() {
//   const count = useRecoilValue(countAtom);
//   return <p>Count: {count}</p>;
// }

// function EvenOddDisplay() {
//   const isEven = useRecoilValue(isEvenSelector);
//   return <p>{isEven ? 'It is even' : 'It is odd'}</p>;
// }

// function Dec() {
//   const setCount = useSetRecoilState(countAtom);

//   return (
//     <div>
//       <button onClick={() => setCount((c) => c - 1)}>Decrease</button>
//     </div>
//   );
// }

// function Inc() {
//   const setCount = useSetRecoilState(countAtom);

//   return (
//     <div>
//       <button onClick={() => setCount((c) => c + 1)}>Increase</button>
//     </div>
//   );
// }

// export default App;

//----------------------------------------------

//Use useSetRecoilState when a component only needs to update an atom's value without subscribing to its reads (so it doesn't re-render when that atom changes).

// import React from "react";
// import {
//   networkAtom,
//   jobsAtom,
//   notificationAtom,
//   messagingAtom,
// } from "./atoms";
// import { RecoilRoot, useRecoilValue, useSetRecoilState } from "recoil";

// const App = () => {
//   return (
//     <RecoilRoot>
//       <MainApp />
//     </RecoilRoot>
//   );
// };

// function MainApp() {
//   const networkNotificationCount = useRecoilValue(networkAtom);
//   const jobsCount = useRecoilValue(jobsAtom);
//   const notificationCount = useRecoilValue(notificationAtom);
//   const messagingCount = useRecoilValue(messagingAtom);

//   return (
//     <div>
//       <button>Home</button>
//       <button>
//         My network (
//         {networkNotificationCount >= 100 ? "99+" : networkNotificationCount})
//       </button>
//       <button>Jobs ({jobsCount})</button>
//       <button>Messaging ({messagingCount})</button>
//       <button>Notification ({notificationCount})</button>
//       <ButtonUpdater />
//     </div>
//   );
// }

// function ButtonUpdater() {
//    Only gets the setter function — does NOT subscribe to messagingAtom changes
//   const setMessagingCount = useSetRecoilState(messagingAtom);

//   return (
//     <button
//       onClick={() => {
//         setMessagingCount((c) => c + 1);
//       }}
//     >
//       Me
//     </button>
//   );
// }

// export default App;


// import React from "react";
// import {
//   networkAtom,
//   jobsAtom,
//   notificationAtom,
//   messagingAtom,
//   totalNotificationSelector,
// } from "./atoms";
// import { RecoilRoot, useRecoilValue, useSetRecoilState } from "recoil";

// const App = () => {
//   return (
//     <RecoilRoot>
//       <MainApp />
//     </RecoilRoot>
//   );
// };

// function MainApp() {
//   const networkNotificationCount = useRecoilValue(networkAtom);
//   const jobsCount = useRecoilValue(jobsAtom);
//   const notificationCount = useRecoilValue(notificationAtom);
//   const messagingCount = useRecoilValue(messagingAtom);

//   return (
//     <div>
//       <button>Home</button>
//       <button>
//         My network (
//         {networkNotificationCount >= 100 ? "99+" : networkNotificationCount})
//       </button>
//       <button>Jobs ({jobsCount})</button>
//       <button>Messaging ({messagingCount})</button>
//       <button>Notification ({notificationCount})</button>
//       <MeButton />
//     </div>
//   );
// }

// function MeButton() {
// Subscribes to the derived selector value
//   const totalNotificationCount = useRecoilValue(totalNotificationSelector);
// Gets only the setter for messagingAtom
//   const setMessagingCount = useSetRecoilState(messagingAtom);

//   return (
//     <button
//       onClick={() => {
//         setMessagingCount((c) => c + 1);
//       }}
//     >
//       Me ({totalNotificationCount})
//     </button>
//   );
// }

// export default App;

import React, { useMemo } from "react";
import {
  networkAtom,
  jobsAtom,
  notificationAtom,
  messagingAtom,
} from "./atoms";
import { RecoilRoot, useRecoilValue, useSetRecoilState } from "recoil";

const App = () => {
  return (
    <RecoilRoot>
      <MainApp />
    </RecoilRoot>
  );
};

function MainApp() {
  const networkNotificationCount = useRecoilValue(networkAtom);
  const jobsCount = useRecoilValue(jobsAtom);
  const notificationCount = useRecoilValue(notificationAtom);
  const messagingCount = useRecoilValue(messagingAtom);

  // Memoizes the sum so it only recomputes when one of the four counts changes
  const totalNotificationCount = useMemo(() => {
    return (
      networkNotificationCount +
      jobsCount +
      notificationCount +
      messagingCount
    );
  }, [networkNotificationCount, jobsCount, notificationCount, messagingCount]);

  return (
    <div>
      <button>Home</button>
      <button>
        My network (
        {networkNotificationCount >= 100 ? "99+" : networkNotificationCount})
      </button>
      <button>Jobs ({jobsCount})</button>
      <button>Messaging ({messagingCount})</button>
      <button>Notification ({notificationCount})</button>
      <MeButton totalNotificationCount={totalNotificationCount} />
    </div>
  );
}

function MeButton({ totalNotificationCount }) {
  const setMessagingCount = useSetRecoilState(messagingAtom);

  return (
    <button
      onClick={() => {
        setMessagingCount((c) => c + 1);
      }}
    >
      Me ({totalNotificationCount})
    </button>
  );
}

export default App;