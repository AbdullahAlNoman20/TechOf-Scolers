import {Sparkles} from 'lucide-react'
// NB: every AINote marks a place where a real Scholar AI call replaces the local stub later.
export default function AINote({note,children}){return <div className="pop my-3 rounded-2xl border-2 border-dashed border-teal p-3"><span className="mr-2 inline-flex items-center gap-1 rounded-lg bg-teal px-2 py-0.5 text-xs text-white"><Sparkles size={12}/>AI · NB</span><small className="text-brand">NB: {note}</small>{children&&<div className="mt-2 text-sm">{children}</div>}</div>}
