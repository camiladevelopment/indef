import { ChangeEvent, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { DemoBadge, Layout, Notice, Stepper } from '../components/Layout'

export function Documents() {
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const [files, setFiles] = useState<string[]>(['comunicacao-decisao-exemplo.pdf'])

  function addFiles(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []).map((file) => file.name)
    setFiles((current) => [...current, ...selected])
  }

  return (
    <Layout simple>
      <Stepper current={2} />
      <section className="flow-section">
        <div className="flow-card wide">
          <div className="question-top"><DemoBadge /><span>DOCUMENTOS OPCIONAIS</span></div>
          <h1>Adicione documentos do seu caso</h1>
          <p>Eles poderão ajudar a contextualizar a análise. Nesta demonstração, os arquivos não são enviados nem processados.</p>
          <button className="upload-zone" type="button" onClick={() => inputRef.current?.click()}>
            <input ref={inputRef} type="file" accept=".pdf,.jpg,.jpeg,.png" multiple onChange={addFiles} tabIndex={-1} />
            <div className="upload-icon"><Icon name="upload" size={26} /></div>
            <strong>Selecione arquivos</strong>
            <span>PDF, JPG ou PNG • máximo indicado de 10 MB</span>
          </button>
          {files.length > 0 && <div className="file-list">
            {files.map((file, index) => <div className="file-item" key={`${file}-${index}`}><Icon name="document" /><span><strong>{file}</strong><small>Arquivo de demonstração • não enviado</small></span><button aria-label={`Remover ${file}`} onClick={() => setFiles(files.filter((_, fileIndex) => fileIndex !== index))}>×</button></div>)}
          </div>}
          <Notice><strong>Privacidade:</strong> em produção, documentos deverão ser armazenados de forma privada e usados somente para a finalidade autorizada.</Notice>
          <div className="flow-actions">
            <button className="button button-ghost" onClick={() => navigate('/analise/perguntas')}>← Voltar</button>
            <button className="button" onClick={() => navigate('/analise/processando')}>Analisar simulação <Icon name="sparkle" /></button>
          </div>
        </div>
      </section>
    </Layout>
  )
}
