import React from 'react';


export default function FieldInput({ f, value, onChange }) {
if (f.type === 'textarea') {
return (
<div className="card">
<label>{f.label}{f.required ? ' *' : ''}</label>
<textarea value={value || ''} onChange={e => onChange(e.target.value)} rows={4} />
</div>
);
}
if (f.type === 'number') {
return (
<div className="card">
<label>{f.label}{f.required ? ' *' : ''}</label>
<input type="number" value={value ?? ''} onChange={e => onChange(Number(e.target.value))} />
</div>
);
}
return (
<div className="card">
<label>{f.label}{f.required ? ' *' : ''}</label>
<input type="text" value={value || ''} onChange={e => onChange(e.target.value)} />
</div>
);
}