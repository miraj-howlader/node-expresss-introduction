import React from 'react'

const UserPage =async () => {
    const res = await fetch('http://localhost:5000/users')
    const users = await res.json()
    console.log(users)
  return (
    <div>
        <h1>Users {users.length}</h1>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            {
                users.map(user=>(
                    <div key={user.id} className='border p-4'>
                        <h2>{user.name}</h2>
                        <p>{user.email}</p>
                        <p>{user.role}</p>
                        <p>{user.age}</p>
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default UserPage