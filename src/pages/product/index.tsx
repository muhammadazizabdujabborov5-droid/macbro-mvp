export const dynamic = "force-dynamic";

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { supabase } from '../../lib/supabaseClient'
import { InvestCalculator } from '../../components/InvestCalculator'

type Product = {
  id: string
  title: string
  description: string | null
  price_uzs: number
  image_url: string | null
}

export default function ProductPage() {
  const router = useRouter()
  const { id } = router.query
  const [p, setP] = useState<Product | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (!id) return
    ;(async () => {
      const { data } = await supabase.from('products').select('*').eq('id', id).maybeSingle()
      setP(data as Product)
    })()
  }, [id])

  async function submitOrder() {
    if (!p) return

    await supabase.from('orders').insert({
      product_id: p.id,
      customer_name: name,
      phone,
      status: 'NEW'
    })

    setName('')
    setPhone('')
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
  }

  if (!p) return <div style={{ padding: 24 }}>Загрузка...</div>

  return (
    <main style={{ padding: "40px 20px", maxWidth: "900px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "32px", fontWeight: 600, marginBottom: "6px" }}>
        {p.title}
      </h1>

      <div style={{ fontSize: "16px", opacity: 0.7, marginBottom: "24px" }}>
        Рассрочка до 12 месяцев от 30%
      </div>

      <div style={{ fontSize: "22px", fontWeight: 500, marginBottom: "32px" }}>
        {typeof window !== 'undefined' && new Intl.NumberFormat("uz-UZ").format(p.price_uzs)} soʻm
      </div>

      <InvestCalculator priceUZS={p.price_uzs} />

      <h3 style={{ fontSize: "20px", margin: "40px 0 16px" }}>
        Оформить рассрочку
      </h3>

      {success && (
        <div style={{
          background: '#DCFCE7',
          color: '#166534',
          padding: '12px',
          borderRadius: '8px',
          marginBottom: '16px',
          fontSize: '14px'
        }}>
          ✅ Заявка принята. Мы свяжемся с вами в ближайшее время.
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 320 }}>
        <input
          type="text"
          placeholder="Ваше имя"
          value={name}
          style={{ padding: 12, borderRadius: 8, border: "1px solid #ccc" }}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Телефон"
          value={phone}
          style={{ padding: 12, borderRadius: 8, border: "1px solid #ccc" }}
          onChange={(e) => setPhone(e.target.value)}
        />
        <button
          style={{
            padding: 14,
            borderRadius: 8,
            background: "#000",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            fontSize: "16px"
          }}
          onClick={submitOrder}
        >
          Отправить заявку
        </button>
      </div>

      {p.description && (
        <p style={{ marginTop: "40px", fontSize: "16px", lineHeight: 1.6, opacity: 0.9 }}>
          {p.description}
        </p>
      )}
    </main>
  )
}