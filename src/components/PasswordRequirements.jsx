import { Check, Circle } from 'lucide-react'
import { PASSWORD_RULES } from '../utils/passwordRules'

function PasswordRequirements({ password }) {
  return (
    <ul className="mt-3 space-y-1.5 pl-1" aria-label="Password requirements">
      {PASSWORD_RULES.map((rule) => {
        const met = rule.test(password)
        return (
          <li
            key={rule.id}
            className={`flex items-center gap-2 text-sm ${
              met ? 'text-brand-600' : 'text-muted'
            }`}
          >
            {met ? <Check className="size-4" /> : <Circle className="size-4" />}
            <span className="sr-only">{met ? 'Met: ' : 'Not met: '}</span>
            <span>{rule.label}</span>
          </li>
        )
      })}
    </ul>
  )
}

export default PasswordRequirements