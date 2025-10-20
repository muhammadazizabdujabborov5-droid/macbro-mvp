'use client'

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
    <main style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "28px", fontWeight: 600, marginBottom: "30px" }}>
        MacBro — Гаджеты и рассрочка
      </h1>

      <div
        style={{
          display: "grid",
          gap: "32px",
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
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
              transition: "all 0.25s ease",
              cursor: "pointer",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-6px)"
              e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.12)"
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)"
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)"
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
              <div style={{ fontSize: "16px", opacity: 0.8, marginBottom: "16px" }}>
                {typeof window !== 'undefined' && new Intl.NumberFormat("uz-UZ").format(p.price_uzs)} soʻm
              </div>
              <Link href={`/product/${p.id}`}>
                <button
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "none",
                    borderRadius: "8px",
                    background: "#000",
                    color: "#fff",
                    fontSize: "15px",
                    cursor: "pointer",
                  }}
                >
                  Подробнее
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}