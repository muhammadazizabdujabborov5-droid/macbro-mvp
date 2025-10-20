import React, { useState, useMemo } from 'react'

type Props = {
  priceUZS: number
}

function fmt(n: number) {
  return new Intl.NumberFormat('uz-UZ').format(n) + ' soʻm'
}

export const InvestCalculator: React.FC<Props> = ({ priceUZS }) => {
  const [months, setMonths] = useState(12)
  const [downPct, setDownPct] = useState(0.30)

  const { down, monthly } = useMemo(() => {
    const down = Math.round(priceUZS * downPct)
    const principal = priceUZS - down
    const commission = principal * (months * 0.04) // m * 4%
    const financed = principal + commission
    const monthly = Math.round(financed / months)
    return { down, monthly }
  }, [priceUZS, downPct, months])

  const pctOptions = [0.30, 0.40, 0.50, 0.60]
  const monthOptions = Array.from({ length: 12 }, (_, i) => i + 1)

  return (
    <div style={{ padding: "0 0 32px 0" }}>

      {/* Срок */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 14, opacity: 0.7, marginBottom: 8 }}>Срок (мес)</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8 }}>
          {monthOptions.map(m => (
            <button
              key={m}
              onClick={() => setMonths(m)}
              style={{
                padding: "10px 0",
                borderRadius: 8,
                border: "1px solid #ccc",
                background: months === m ? "#000" : "#fff",
                color: months === m ? "#fff" : "#000",
                cursor: "pointer",
                fontSize: 14
              }}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Аванс */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 14, opacity: 0.7, marginBottom: 8 }}>Аванс</div>
        <div style={{ display: "flex", gap: 8 }}>
          {pctOptions.map(p => (
            <button
              key={p}
              onClick={() => setDownPct(p)}
              style={{
                flex: 1,
                padding: "10px 0",
                borderRadius: 8,
                border: "1px solid #ccc",
                background: downPct === p ? "#000" : "#fff",
                color: downPct === p ? "#fff" : "#000",
                cursor: "pointer",
                fontSize: 14
              }}
            >
              {p * 100}%
            </button>
          ))}
        </div>
      </div>

      {/* Итоги */}
      <div style={{ marginBottom: 12, fontSize: 16 }}>
        Аванс: <b>{fmt(down)}</b>
      </div>
      <div style={{ fontSize: 20 }}>
        Ежемесячный платёж: <b>{fmt(monthly)}</b>
      </div>

    </div>
  )
}