import React, { memo } from 'react'
import User from './User'
import Revenue from './Revenue'
import Test from './Test'

const MUser=memo(User);
const MRevenu=memo(Revenue);
export default function DashboardIsolation({user,revenu}) {
  "use no memo";
  return (
    <div>
      <MUser user={user}/>
      <MRevenu revenu={revenu}/>
      <Test/>
    </div>
  )
}
