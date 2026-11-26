import { useState } from "react";

export default function TombolSuka({ onUbah = () => {} }) {
  const [suka, setSuka] = useState(false);
  function klik() {
    setSuka(!suka);
    onUbah(!suka);
  }
  return (
    <button aria-pressed={suka} onClick={klik}>
      {suka ? "Disukai" : "Suka"}
    </button>
  );
}
