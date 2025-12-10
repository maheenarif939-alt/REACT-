// const Login = () => {
//     return (
//         <h1 className="text-3xl font-bold underline bg-blue-200 text-blue-800">
//             solve our problem
//         </h1>
//     );
// }

// export default Login;
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../../store';
import { increment, decrement, reset } from '../../store';

const ReduxCounter = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch: AppDispatch = useDispatch();

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Redux Toolkit Counter</h2>
      <div style={{ fontSize: '2rem', margin: '20px 0' }}>
        Count: {count}
      </div>

      <div style={{ gap: '10px', display: 'flex', justifyContent: 'center' }}>
        <button onClick={() => dispatch(decrement())} style={{ padding: '10px 20px' }}>
          -
        </button>
        <button onClick={() => dispatch(reset())} style={{ padding: '10px 20px' }}>
          Reset
        </button>
        <button onClick={() => dispatch(increment())} style={{ padding: '10px 20px' }}>
          +
        </button>
      </div>

      <p style={{ marginTop: '20px', color: '#666' }}>
        Redux state also persists if you add Redux-Persist (optional).
      </p>
    </div>
  );
};

export default ReduxCounter;
