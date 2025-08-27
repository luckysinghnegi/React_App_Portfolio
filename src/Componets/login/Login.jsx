import React from 'react'
import { useContext } from 'react';
import Context from '../../context/Context'; // ✅ Correct Context import
function Login() {
    const { user } = useContext(Context);
    return (
        <>
            <div>Login : {user ? user.avatar_url : "not found"}</div>
            <div style={{ textAlign: 'center', padding: '20px' }}>
                <img
                    src={user ? user.avatar_url : "not found"}
                    alt={user ? user.name : "not founds"}
                    style={{ borderRadius: '50%', width: '150px' }}
                />
                <h1>{user ? user.name : "not found"}</h1>
                <p>{user ? user.bio : 'not found'}</p>
                <p><strong>Followers:</strong> {user ? user.followers : "not found"}</p>
                <p><strong>Following:</strong> {user ? user.following : "not found"}</p>
            </div>
        </>
    )
}

export default Login