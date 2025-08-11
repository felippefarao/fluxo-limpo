import { useState } from 'react'
import Tesseract from 'tesseract.js'
import Papa from 'papaparse'

export default function Home() {
  const [items, setItems] = useState([])
  const [processing, setProcessing] = useState(false)
  const [log, setLog] = useState('')

  async function handleFile(e){
    const file = e.target.files[0]
    if(!file) return
    setLog('Processing file: ' + file.name)
    const ext = file.name.split('.').pop().toLowerCase()
    if(ext === 'csv'){
      // parse CSV via PapaParse
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          // map rows to items
          const rows = results.data.map((r,i)=>{
            return {
              id: 'csv-'+i,
              date: r['date']||r['Data']||r['data']||'',
              description: r['description']||r['Descricao']||r['histórico']||r['Histórico']||JSON.stringify(r),
              value: r['amount']||r['Valor']||r['valor']||'',
              bank: r['bank']||''
            }
          })
          setItems(prev=>[...rows, ...prev])
          setLog('CSV parsed, '+rows.length+' rows detected')
        },
        error: (err)=> setLog('CSV error: '+err.message)
      })
      return
    }
    if(['png','jpg','jpeg','webp'].includes(ext)){
      // OCR with Tesseract.js
      setProcessing(true)
      setLog('Running OCR... (this may take a few seconds)')
      try{
        const { data: { text } } = await Tesseract.recognize(file, 'por', { logger: m => console.log(m) })
        // simple extraction: split lines and show as single item
        const lines = text.split('\n').map(l=>l.trim()).filter(Boolean)
        const oitems = lines.slice(0,5).map((l,i)=>({ id: 'ocr-'+i, date:'', description: l, value:'', bank:'' }))
        setItems(prev=>[...oitems, ...prev])
        setLog('OCR complete. Extracted '+lines.length+' lines (showing first 5).')
      }catch(err){
        setLog('OCR failed: '+err.message)
      }finally{
        setProcessing(false)
      }
      return
    }
    // For PDFs or other files, we currently add as raw text placeholder
    setLog('File type not fully supported in this scaffold. Consider uploading CSV or image for OCR.')
  }

  function addManual(){
    const id = 'm-'+Date.now()
    setItems(prev=>[{id, date:'', description:'', value:'', bank:'', category:'', tag:'', type:''}, ...prev])
  }

  function updateItem(id, field, val){
    setItems(prev=>prev.map(it=> it.id===id? {...it, [field]: val}: it))
  }

  return (
    <div className='container'>
      <h1>Fluxo Limpo — MVP (local)</h1>
      <div className='card'>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div>
            <strong>Upload</strong>
            <div className='small'>Envie CSV (extratos) ou imagens (OCR)</div>
          </div>
          <div>
            <input type='file' onChange={handleFile} />
            <button style={{marginLeft:8}} onClick={addManual}>+ Nova movimentação</button>
          </div>
        </div>
        <div className='preview small'>{log}</div>
      </div>

      <div style={{height:16}}/>

      <div className='card'>
        <h3>Movimentações detectadas</h3>
        {items.length===0 && <div className='small'>Nenhuma movimentação detectada — faça upload de CSV ou imagem.</div>}
        {items.map(item=>(
          <div key={item.id} style={{borderBottom:'1px solid #f1f5fb', padding:'12px 0'}}>
            <div style={{display:'flex', gap:12}}>
              <div style={{width:120}}>
                <input value={item.date||''} placeholder='Data' onChange={(e)=>updateItem(item.id,'date',e.target.value)} />
              </div>
              <div style={{flex:1}}>
                <input value={item.description||''} placeholder='Descrição' onChange={(e)=>updateItem(item.id,'description',e.target.value)} />
              </div>
              <div style={{width:140}}>
                <input value={item.value||''} placeholder='Valor' onChange={(e)=>updateItem(item.id,'value',e.target.value)} />
              </div>
              <div style={{width:160}}>
                <select value={item.category||''} onChange={(e)=>updateItem(item.id,'category',e.target.value)}>
                  <option value=''>Categoria</option>
                  <option value='Despesas Fixas'>Despesas Fixas</option>
                  <option value='Alimentação'>Alimentação</option>
                  <option value='Transporte'>Transporte</option>
                  <option value='Assinaturas'>Assinaturas</option>
                  <option value='Lazer'>Lazer</option>
                  <option value='Renda'>Renda</option>
                </select>
              </div>
              <div style={{width:140}}>
                <input value={item.tag||''} placeholder='Tag' onChange={(e)=>updateItem(item.id,'tag',e.target.value)} />
              </div>
              <div style={{width:140}}>
                <select value={item.type||''} onChange={(e)=>updateItem(item.id,'type',e.target.value)}>
                  <option value=''>Tipo</option>
                  <option value='Entrada'>Entrada</option>
                  <option value='Saida'>Saída</option>
                  <option value='Transferencia'>Transferência</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
