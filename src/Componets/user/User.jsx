import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
    const { id } = useParams();
    const {User} = u
  return (
    <div>User:{id}</div>
  )
}

export default User