import React from 'react'
import { useContext } from 'react';
import Context from '../context/Context';

function Login() {
    const { user } = useContext(Context);
    
    return (
        <>
            <div className="min-h-screen bg-white py-20 px-5">
                <div className="text-center max-w-2xl mx-auto">
                    {user ? (
                        <>
                            <img
                                src={user.avatar_url}
                                alt={user.name}
                                className="w-40 h-40 rounded-full border-4 border-blue-500 mx-auto mb-8"
                            />
                            <h1 className="text-4xl font-bold text-gray-900 mb-3">
                                {user.name}
                            </h1>
                            <p className="text-xl text-gray-600 mb-8">
                                {user.bio}
                            </p>
                            <div className="grid grid-cols-2 gap-5 max-w-sm mx-auto">
                                <div className="bg-blue-50 rounded-lg p-5">
                                    <div className="text-3xl font-bold text-blue-500 mb-2">
                                        {user.followers}
                                    </div>
                                    <div className="text-gray-600 font-medium">
                                        Followers
                                    </div>
                                </div>
                                <div className="bg-blue-50 rounded-lg p-5">
                                    <div className="text-3xl font-bold text-blue-500 mb-2">
                                        {user.following}
                                    </div>
                                    <div className="text-gray-600 font-medium">
                                        Following
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="text-xl text-gray-600">
                            User information not found
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Login