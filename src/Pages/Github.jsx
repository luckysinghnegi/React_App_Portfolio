// Placeholder removed per request. The Pages/Github page has been cleared.
import React, { useEffect, useState } from 'react'


export default function Github() {

  const [user, setUser] = useState({})
  const username = "luckysinghnegi"

  // Fatching the Github profile for showcasing the repos and followers
  useEffect(() => {
    const fetchProfile = async () => {
      // GitHub API endpoint for a single user
      try {

        const url = `https://api.github.com/users/${username}`;
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data)
        setUser(data);
      } catch (error) {
        console.log(error)
      }
    }

    fetchProfile()
  }, [])

  const redirectToProfile = () => {
    window.open('https://github.com/luckysinghnegi', '_blank')
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-5">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
        <img src={user.avatar_url} alt="GitHub Avatar" className="w-32 h-32 rounded-full mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{user.name || username}</h2>
        <div className="space-y-2 mb-6">
          <p className="text-gray-700">Followers: {user.followers}</p>
          <p className="text-gray-700">Following: {user.following}</p>
          <p className="text-gray-700">Public Repos: {user.public_repos}</p>
        </div>
        <button onClick={redirectToProfile} className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
          Visit GitHub Profile
        </button>
      </div>
    </div>
  )
}
