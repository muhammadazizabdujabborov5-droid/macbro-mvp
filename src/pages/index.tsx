import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '../lib/supabaseClient'

type Product = {
  id: string
  title: string
  description: string | null
  price_uzs: number
  image_url: string | null
  brand: string | null
}

export default function Home() {
  const [items, setItems] = useState<Product[]>([])

  useEffect(() => {
    ;(async () => {
      const { data } = await supabase.from('products').select('*').limit(50)
      setItems(data || [])
    })()
  }, [])

  return (
    <main style={{ padding: "40px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "28px", fontWeight: 600, marginBottom: "30px" }}>
        MacBro — Гаджеты и рассрочка
      </h1>

      <div
        style={{
          display: "grid",
          gap: "30px",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        }}
      >
        {items.map((p) => (
          <div
            key={p.id}
            style={{
              borderRadius: "16px",
              overflow: "hidden",
              background: "#fff",
              boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
            }}
          >
            {p.image_url && (
              <img
                src={p.image_url}
                alt={p.title}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                }}
              />
            )}
            <div style={{ padding: "18px" }}>
              <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>{p.title}</h3>
              <div style={{ fontSize: "16px", opacity: 0.8, marginBottom: "12px" }}>
                {new Intl.NumberFormat("uz-UZ").format(p.price_uzs)} soʻm
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <Link href={`/product/${p.id}`}>
                  <button style={{
                    flex: 1,
                    padding: "10px",
                    border: "none",
                    borderRadius: "8px",
                    background: "#000",
                    color: "#fff",
                    cursor: "pointer"
                  }}>Подробнее</button>
                </Link>
                <Link href={`/product/${p.id}`}>
                  <button style={{
                    flex: 1,
                    padding: "10px",
                    border: "1px solid #000",
                    borderRadius: "8px",
                    background: "#fff",
                    cursor: "pointer"
                  }}>Рассрочка</button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}