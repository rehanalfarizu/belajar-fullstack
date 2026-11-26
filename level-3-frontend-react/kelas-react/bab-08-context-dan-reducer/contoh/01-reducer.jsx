import { useReducer } from "react";

function reducer(state, aksi) {
  switch (aksi.type) {
    case "masuk":
      return { ...state, antrean: state.antrean + 1 };
    case "layani":
      return state.antrean === 0 ? state : { antrean: state.antrean - 1, dilayani: state.dilayani + 1 };
    case "tutup":
      return { antrean: 0, dilayani: state.dilayani };
    default:
      throw new Error(`Aksi tidak dikenal: ${aksi.type}`);
  }
}

export default function Antrean() {
  const [state, dispatch] = useReducer(reducer, { antrean: 0, dilayani: 0 });
  return (
    <div>
      <p>
        Antrean: {state.antrean} · Dilayani hari ini: {state.dilayani}
      </p>
      <button onClick={() => dispatch({ type: "masuk" })}>Pengunjung datang</button>
      <button onClick={() => dispatch({ type: "layani" })}>Layani</button>
      <button onClick={() => dispatch({ type: "tutup" })}>Tutup loket</button>
    </div>
  );
}
