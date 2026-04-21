import React from 'react'
import { nanoid } from 'nanoid'
import { KeyValuePair } from '../../types'

export function Field({ label, required, children }: { label:string; required?:boolean; children:React.ReactNode }) {
  return (
    <div className="field">
      <label className="field-label">{label}{required && <span className="req">*</span>}</label>
      {children}
    </div>
  )
}

export function Input({ label, required, ...p }: { label:string; required?:boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return <Field label={label} required={required}><input className="form-input" {...p} /></Field>
}

export function Textarea({ label, ...p }: { label:string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <Field label={label}><textarea className="form-input form-textarea" rows={3} {...p} /></Field>
}

export function Select({ label, options, ...p }: { label:string; options:{value:string;label:string}[] } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <Field label={label}>
      <select className="form-input form-select" {...p}>
        <option value="">Select...</option>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </Field>
  )
}

export function Toggle({ label, checked, onChange }: { label:string; checked:boolean; onChange:(v:boolean)=>void }) {
  return (
    <div className="field field-row">
      <label className="field-label">{label}</label>
      <button type="button" role="switch" aria-checked={checked}
        className={`toggle ${checked ? 'toggle-on' : ''}`} onClick={() => onChange(!checked)}>
        <span className="toggle-thumb" />
      </button>
    </div>
  )
}

export function KVEditor({ label, pairs, onChange }: { label:string; pairs:KeyValuePair[]; onChange:(p:KeyValuePair[])=>void }) {
  const add    = () => onChange([...pairs, { id:nanoid(), key:'', value:'' }])
  const remove = (id:string) => onChange(pairs.filter(p => p.id !== id))
  const update = (id:string, f:'key'|'value', v:string) => onChange(pairs.map(p => p.id===id?{...p,[f]:v}:p))
  return (
    <div className="field">
      <div className="field-row" style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <label className="field-label">{label}</label>
        <button type="button" className="add-btn" onClick={add}>+ Add</button>
      </div>
      {pairs.map(pair => (
        <div key={pair.id} className="kv-row">
          <input className="form-input kv-input" placeholder="Key"   value={pair.key}   onChange={e => update(pair.id,'key',  e.target.value)} />
          <input className="form-input kv-input" placeholder="Value" value={pair.value} onChange={e => update(pair.id,'value',e.target.value)} />
          <button type="button" className="remove-btn" onClick={() => remove(pair.id)}>×</button>
        </div>
      ))}
    </div>
  )
}
