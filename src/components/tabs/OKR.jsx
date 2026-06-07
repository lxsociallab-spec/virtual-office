import OKRList from '../okr/OKRList'
import '../../styles/components/tabs/okr.css'

function OKR() {
  return (
    <div className="okr-tab">
      <div className="okr-header">
        <h2>June OKR</h2>
        <p>Obiettivi e risultati chiave per questo mese</p>
      </div>
      <OKRList />
    </div>
  )
}

export default OKR
