import { useState } from 'react'
import { CheckCircle2, Circle } from 'lucide-react'
import { useHousehold } from '../context/HouseholdContext'

export default function Groceries() {
  const { groceries, addGrocery, toggleGrocery } = useHousehold()
  const [form, setForm] = useState({ name: '', quantity: '', category: 'Essentials' })

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim()) return
    addGrocery(form)
    setForm({ ...form, name: '', quantity: '' })
  }

  return (
    <div className="page">
      <header className="page-hero">
        <div>
          <span className="eyebrow">Grocery panic list</span>
          <h1>Everything the house keeps forgetting</h1>
          <p>Shared items, emergency noodles, cleaning supplies, and breakfast survival.</p>
        </div>
      </header>

      <div className="split-layout">
        <form className="panel form-panel" onSubmit={handleSubmit}>
          <div className="section-heading">
            <span>Add item</span>
            <h2>Restock the house</h2>
          </div>
          <label>
            Item
            <input
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Coffee powder"
            />
          </label>
          <label>
            Quantity
            <input
              value={form.quantity}
              onChange={(event) => setForm({ ...form, quantity: event.target.value })}
              placeholder="1 jar"
            />
          </label>
          <label>
            Category
            <select
              value={form.category}
              onChange={(event) => setForm({ ...form, category: event.target.value })}
            >
              <option>Essentials</option>
              <option>Cleaning</option>
              <option>Breakfast</option>
              <option>Emergency</option>
              <option>Snacks</option>
            </select>
          </label>
          <button type="submit">Add grocery</button>
        </form>

        <section className="panel list-panel">
          {groceries.map((item) => (
            <button className="grocery-row" key={item.id} onClick={() => toggleGrocery(item.id)}>
              {item.purchased ? <CheckCircle2 size={20} /> : <Circle size={20} />}
              <span>
                <strong>{item.name}</strong>
                <em>{item.quantity} · {item.category}</em>
              </span>
            </button>
          ))}
        </section>
      </div>
    </div>
  )
}
