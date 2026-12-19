import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
const stores=['Vaasa','Turku','Helsinki']
const data=stores.flatMap((city,i)=>months.map((month,m)=>{
  const orders=[89,115,98,137,156,132,195,173,149,189,211,239][m]+i*39+((m+3)*17*(i+1))%43
  return {city,month,orders,revenue:orders*(38+(i*7+m*9)%21)}
}))
const euro=n=>'€'+Math.round(n).toLocaleString('en-US')
function totals(rows){
 const sum=k=>rows.reduce((s,r)=>s+r[k],0)
 const revenue=sum('revenue'),orders=sum('orders')
 return [revenue,orders,revenue/orders]
}
function Chart({series}){
 const compact=window.innerWidth<650
 const width=compact?390:980, height=compact?235:220
 const max=Math.ceil(Math.max(...series.flat())/4000)*4000
 const x=i=>52+i*(width-83)/5,y=v=>height-36-v*(height-60)/max
 return <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Monthly revenue in euros by selected location. Values are in the table below.">
 <defs><linearGradient id="wash" x2="0" y2="1"><stop stopColor="#3767dc" stopOpacity=".17"/><stop offset="1" stopColor="#3767dc" stopOpacity="0"/></linearGradient></defs>
 {[0,1,2,3,4].map(i=><g key={i}><line x1="48" x2={width-14} y1={y(i*max/4)} y2={y(i*max/4)} stroke="#e5eaf2"/><text x="0" y={y(i*max/4)+5} fill="#60718c" fontSize="13">€{i*max/4000}k</text></g>)}
 {series.map((values,k)=>{
 const path=values.map((v,i)=>(i?'L':'M')+x(i)+' '+y(v)).join(' ')
 const color=k?'#0c9383':'#3160cd'
 return <g key={k}>{!k&&<path d={path+' V'+y(0)+' H52 Z'} fill="url(#wash)"/>}
 <path d={path} fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round"/>
 {values.map((v,i)=><g key={i}><circle cx={x(i)} cy={y(v)} r="5" fill={color} stroke="white" strokeWidth="2"><title>{months[i+6-k*6]} · {euro(v)}</title></circle>
 {!k&&<text x={x(i)} y={height-9} textAnchor="middle" fill="#60718c" fontSize="14">{months[i+6]}</text>}</g>)}</g>
 })}</svg>
}
function App(){
 const [store,set]=useState('All locations')
 const rows=data.filter(r=>store==='All locations'||r.city===store)
 const monthly=months.map(m=>totals(rows.filter(r=>r.month===m)))
 const [past,current]=[0,6].map(start=>totals(rows.filter(r=>Math.floor(months.indexOf(r.month)/6)===start/6)))
 function download(){
 const csv=['Month,Orders,Revenue EUR,Average order EUR',...monthly.map(([v,n,a],i)=>[months[i],n,v,a.toFixed(2)].join(','))].join('\r\n')
 const link=document.createElement('a')
 link.href='data:text/csv;charset=utf-8,'+encodeURIComponent(csv)
 link.download='Tide-2025-'+store+'.csv'; link.click()
 }
 return <><header><nav><strong><i>≋</i> Tide</strong><small>Retail analytics · Demo data</small></nav></header><main>
 <div className="row lead"><div><h1>Sales overview</h1><small>Jul – Dec 2025 · compared with Jan – Jun</small></div>
 <div className="filters"><select aria-label="Location" value={store} onChange={e=>set(e.target.value)}>{['All locations',...stores].map(s=><option key={s}>{s}</option>)}</select><button onClick={download}>↓ Export 2025 CSV</button></div></div>
 <div className="grid" aria-live="polite">{['Revenue','Orders','Average order'].map((name,i)=>{
 const change=(current[i]/past[i]-1)*100
 return <article key={name}><small>{name}</small><b>{i===1?current[i].toLocaleString('en-US'):euro(current[i])}</b><em className={change<0?'down':''}>{change>=0?'+':''}{change.toFixed(1)}%</em> <small>vs first half</small></article>})}</div>
 <article><div className="row"><h2>Revenue by month</h2><small><span className="key" style={{background:'#3160cd'}}/>Jul – Dec　<span className="key" style={{background:'#0c9383'}}/>Jan – Jun</small></div>
 <Chart series={[monthly.slice(6),monthly.slice(0,6)].map(half=>half.map(r=>r[0]))}/></article>
 <article><div className="row"><h2>Monthly breakdown</h2><small>{store} · 2025</small></div>
 <table><thead><tr>{['Month','Orders','Revenue','Avg. order'].map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>{monthly.map(([v,n,a],i)=><tr key={i}><td>{months[i]}</td><td>{n}</td><td>{euro(v)}</td><td>{euro(a)}</td></tr>).reverse()}</tbody></table></article></main></>
}
const root=createRoot(document.getElementById('root'))
function render(){root.render(<App/>)}
render(); window.addEventListener('resize',render)
