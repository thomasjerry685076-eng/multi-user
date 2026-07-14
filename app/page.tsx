'use client'
import React, {useState, useEffect} from 'react';


const Git = () => {

    const [users, setUsers] = useState ([]);

    const getAllUsers = async () => {
        try {
            const response = await fetch('https://api.github.com/users');
            const data = await response.json();
            setUsers(data);
            console.log('Fetched users:', data);
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    }

    useEffect(() => {
        getAllUsers();
    }, []);

  return (
    <div className='flex flex-col items-center justify-center bg-blue-500 min-h-screen text-white p-4'>
        <h1 className='text-2xl font-bold mb-4'>Github User Page</h1>
        <div className='flex flex-wrap gap-4 justify-center bg-blue-800 p-4 rounded-lg'>
            {
                users.length > 0 ? (

                    users.map((user, index) =>(
                        <ul className='flex flex-col items-center justify-center w-50 gap-2' key={index}>
                            <li>Name {user.login}</li>
                            <img src={user.avatar_url} alt={user.login} className='w-20 h-20 rounded-full' />
                        </ul>
                    ))

                ): (
                    <p>No users found.</p>
                )
            }
        </div>
    </div>
  );
}

export default Git;