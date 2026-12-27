import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'

interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
  label: string
}

export default function SearchField({ value, onChange, label }: SearchFieldProps) {
  return (
    <div className="search-field">
      <Search size="1.25rem" />
      <Input
        type="text"
        role="searchbox"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button type="button" aria-label="Clear search" onClick={() => onChange('')}>
          <X size="1.125rem" />
        </button>
      )}
    </div>
  )
}
