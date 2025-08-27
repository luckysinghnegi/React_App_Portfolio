import React, { useEffect, useState, useContext } from 'react';
import Context from '../../context/Context'; // ✅ Correct Context import

function Github() {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const { setUser } = useContext(Context); // ✅ Getting from Context

    useEffect(() => {
        fetch('https://api.github.com/users/luckysinghnegi')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }
                return response.json();
            })
            .then((data) => {
                setData(data);
                setUser(data); // ✅ Set to context
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
                setError(error.message);
            });
    }, [setUser]); // ✅ add dependency

    return (
        <>
            {error && <div>Error: {error}</div>}
            {data ? (
                <div style={{ textAlign: 'center', padding: '20px' }}>
                    <img 
                        src={data.avatar_url} 
                        alt={data.name} 
                        style={{ borderRadius: '50%', width: '150px' }} 
                    />
                    <h1>{data.name}</h1>
                    <p>{data.bio}</p>
                    <p><strong>Followers:</strong> {data.followers}</p>
                    <p><strong>Following:</strong> {data.following}</p>
                </div>
            ) : (
                <div>Loading...</div>
            )}
        </>
    );
}

export default Github;
