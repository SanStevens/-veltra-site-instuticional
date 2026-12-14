import React,{useState} from 'react';
import {motion} from 'motion/react';
import {Search,CheckCircle2,Plus,ArrowRight,CalendarDays,FileText,Activity,Users,FlaskConical,Package,Settings,Wallet,ClipboardList,ShieldCheck,MessageSquare,BarChart3} from 'lucide-react';
export const icons=[Activity,Users,CalendarDays,ClipboardList,FileText,FileText,FlaskConical,FlaskConical,Users,Package,Settings,ShieldCheck,Wallet,FileText,BarChart3,MessageSquare,Settings,ShieldCheck];
const configs:Record<string,[string,string,string[],string]> = {
'Agenda':['Horário','Consulta',['08:00 · Paciente A','09:30 · Paciente B','11:00 · Paciente C'],'Confirmar'],
'Recepção e cadastro':['Cadastro','Paciente',['Paciente A · Novo cadastro','Paciente B · Retorno','Paciente C · Atualização'],'Encaminhar'],
'Triagem':['Avaliação','Paciente',['Paciente A · Avaliação inicial','Paciente B · Registro pendente','Paciente C · Retorno'],'Concluir avaliação'],
'Prontuário':['Registro','Evolução',['Paciente A · Consulta inicial','Paciente B · Retorno','Paciente C · Histórico'],'Salvar revisão'],
'Documentos médicos':['Documento','Tipo',['DOC-001 · Atestado','DOC-002 · Receita','DOC-003 · Solicitação'],'Revisar documento'],
'Laboratório e imagem':['Pedido','Exame',['EX-001 · Laboratório','EX-002 · Imagem','EX-003 · Coleta'],'Atualizar pedido'],
'Resultados':['Laudo','Exame',['EX-001 · Resultado disponível','EX-002 · Em análise','EX-003 · Revisão'],'Revisar resultado'],
'Equipe e profissionais':['Escala','Profissional',['Equipe A · Manhã','Equipe B · Tarde','Equipe C · Recepção'],'Confirmar escala'],
'Farmácia e estoque':['Inventário','Item',['Item A · 24 unidades','Item B · 12 unidades','Item C · 8 unidades'],'Conferir item'],
'Administração':['Inventário','Setor',['Recepção · Equipamentos','Consultório · Cadastro','Laboratório · Inventário'],'Conferir'],
'Financeiro':['Conciliação','Registro',['LAN-001 · Lançamento','LAN-002 · Conferência','LAN-003 · Conciliação'],'Conferir registro'],
'Convênios e autorizações':['Guias','Solicitação',['GUI-001 · Consulta','GUI-002 · Exame','GUI-003 · Retorno'],'Revisar guia'],
'Fiscal':['Documentos','Registro',['REC-001 · Recibo','REC-002 · Conferência','REC-003 · Rascunho'],'Revisar'],
'Comunicação':['Relacionamento','Mensagem',['Paciente A · Lembrete','Paciente B · Confirmação','Paciente C · Retorno'],'Marcar revisado'],
'Configuração e controle':['Preferências','Configuração',['Recepção · Permissões','Atendimento · Permissões','Gestão · Permissões'],'Confirmar revisão'],
'Segurança e integrações':['Auditoria','Evento',['EV-001 · Acesso','EV-002 · Atualização','EV-003 · Sincronização'],'Revisar evento']
};
export function ModulePanel({name}:{name:string}){
const [q,Q]=useState(''),[done,D]=useState<string[]>([]),[extra,E]=useState<string[]>([]);
const [title,label,rows,action]=configs[name]||['Registros','Item',['Registro A','Registro B','Registro C'],'Revisar'];
const all=[...rows,...extra],filtered=all.filter(x=>x.toLowerCase().includes(q.toLowerCase()));
return <div className="live-module"><div className="flex flex-wrap items-center justify-between gap-3"><div><small>GESTÃO / {title.toUpperCase()}</small><h3>{title}</h3></div><button className="secondary" onClick={()=>E([...extra,label+' · Novo exemplo '+(extra.length+1)])}><Plus size={15}/> Novo exemplo</button></div><div className="live-stats grid grid-cols-3 gap-2">{[['Registros',all.length],['Pendentes',all.length-done.length],['Revisados',done.length]].map(([n,v])=><div key={n}><small>{n}</small><strong>{v}</strong></div>)}</div><label className="live-search"><Search size={16}/><input aria-label="Filtrar registros" placeholder="Filtrar registros" value={q} onChange={e=>Q(e.target.value)}/></label><div className="live-table">{filtered.map(row=><motion.div layout className="live-row" key={row}><span><b>{row}</b><small>{done.includes(row)?'Revisado':'Pendente'}</small></span><button className="secondary" disabled={done.includes(row)} onClick={()=>D([...done,row])}>{done.includes(row)?<CheckCircle2 size={16}/>:action}</button></motion.div>)}{!filtered.length&&<p>Nenhum registro encontrado.</p>}</div></div>
}
export function FeaturePreview({name,index,onOpen}:{name:string,index:number,onOpen:()=>void}){
const Icon=icons[index%icons.length];const [active,A]=useState(false);
return <div className="feature-preview"><div className="flex items-center justify-between gap-2"><Icon size={20}/><span className="preview-status">{active?'Atualizado':'Demonstração'}</span></div>{name==='Filas e chamadas'?<div className="preview-ticket">A-{active?'025':'024'}</div>:name==='Relatórios e BI'?<svg viewBox="0 0 200 64" aria-label="Tendência ilustrativa"><path d="M0 55H200 M0 30H200" stroke="currentColor" opacity=".15"/><motion.path d={active?'M0 52L40 35L80 40L120 16L160 25L200 4':'M0 56L40 42L80 48L120 23L160 30L200 14'} stroke="currentColor" strokeWidth="3" fill="none"/></svg>:<div className="preview-record"><span>{configs[name]?.[2][0]||'Registro demonstrativo'}</span><span className="preview-status">{active?'Revisado':'Pendente'}</span></div>}<div className="flex flex-wrap gap-2"><button className="preview-action" onClick={()=>A(!active)}>{active?'Reiniciar':name==='Filas e chamadas'?'Chamar próximo':'Testar ação'}</button><button className="preview-action" onClick={onOpen}>Abrir módulo <ArrowRight size={13}/></button></div></div>
}
