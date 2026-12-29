import { useCurrency } from '../hooks/useCurrency'

export default function CountrySwitcher({ id }) {
  const { region, setCountry } = useCurrency()
  return (
    <span className="country-switch">
      <label htmlFor={id} className="sr-only">Country / pricing region</label>
      <select id={id} value={region} onChange={(e) => setCountry(e.target.value)} aria-label="Country / pricing region">
        <option value="IN">India ₹</option>
        <option value="US">USA $</option>
        <option value="GB">UK £</option>
      </select>
    </span>
  )
}
