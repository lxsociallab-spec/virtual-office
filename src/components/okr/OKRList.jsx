import OKRCard from './OKRCard'
import '../../../styles/components/okr/okr-list.css'

function OKRList() {
  const okrs = [
    { id: 1, goal: 'Aumentare conversion rate al 3.5%', progress: 65, owner: 'Tiago', deadline: '30 Giugno', priority: 'high' },
    { id: 2, goal: 'Lanciare 5 nuove campagne', progress: 80, owner: 'Mariana', deadline: '25 Giugno', priority: 'high' },
    { id: 3, goal: 'Scrivere 20 copy di prodotto', progress: 45, owner: 'Liliana', deadline: '28 Giugno', priority: 'medium' },
    { id: 4, goal: 'Raggiungere €100K revenue/mese', progress: 58, owner: 'Nuno', deadline: '30 Giugno', priority: 'high' }
  ]

  return (
    <div className="okr-list">
      {okrs.map(okr => (
        <OKRCard key={okr.id} okr={okr} />
      ))}
    </div>
  )
}

export default OKRList
