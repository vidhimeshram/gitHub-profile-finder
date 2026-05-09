import { useState } from 'react';
import axios from 'axios';
import './gitHubSearch.css';

const GitHubSearch = () => {
  const [username, setUsername] = useState('');
  const [profile, setProfile] = useState(null);
  const [error,setError] = useState(null);

  const handleSubmit =  async (e) => {
    e.preventDefault();
    try{
      const response = await axios.get(`https://api.github.com/users/${username}`);
      setProfile(response.data);
      setError(null);
    }
    catch(error){
      setProfile(null);
      setError('user not found');
    }
    // console.log(username);
  };

  return (
    <div className="main-container">
      <h1 className="main-heading">
        GitHub Profile Detector
      </h1>

      <form onSubmit={handleSubmit} className='searchForm'>
        <input
          type="text"
          placeholder='Enter GitHub Username'
          value={username}
          className='searchInput'
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type='submit' className='search-btn'>Search</button>
      </form>

      {error && <p className='error-msg'>{error}</p>}
      {profile &&(
        <div className="profile-container">
          <div className="profile-content">
            <div className="profile-img">
             <img src={profile.avatar_url} alt="avatar" className='profile-avatar' />
            </div>
            <div className="profile-details">
              <div className="profile-desc">
                <h2 className="profile-name">
                  {profile.name}
                </h2>
                <p className="profile-created">
                   Joined: {new Date(profile.created_at).toLocaleDateString()}
                </p>
              </div>
              <a href={profile.html_url} target='_blank' className='profile-userName'>@{profile.login}</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GitHubSearch;
