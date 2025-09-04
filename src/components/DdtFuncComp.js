import React from 'react'

export default function DdtFuncComp(ddtProps) {
  return (
    <div className='alert alert-danger'>
        <h2>Function Component Demo</h2>
        <h3>Welcome to, {ddtProps.name} - {ddtProps.age}</h3>
    </div>
  )
}