import React from 'react'
import Dashboard, { HOCDashboard } from './Dashboard'

export default function Protect() {
    const HOCDashboardComponent= HOCDashboard(Dashboard)
  return (
    <div>
      <HOCDashboardComponent/>
    </div>
  )
}
