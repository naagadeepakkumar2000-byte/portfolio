import React from 'react'
import './Myskill.css'

function Myskill({ Name, Percent }) {
  return (
    <div className='outer'>
      
      <span className="skill-name">{Name}</span>

      <div className="bar-row">
        <div className='progressbar'>
          <div
            className='progessfilling'
            style={{ width: `${Percent}%` }}
          ></div>
        </div>

        <span className="percent">{Percent}%</span>
      </div>

    </div>
  )
}

export default Myskill
