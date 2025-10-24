import { useEffect } from 'react';
import { getAccessToken } from '../lib/spotify';

export const Callback = () => {
  useEffect(() => {
    const handleCallback = async () => {
      const params = new URLSearchParams(window.location.search);
      const code = params.get('code');

      if (code) {
        try {
          const accessToken = await getAccessToken(code);
          window.localStorage.setItem('spotify_access_token', accessToken);
          window.location.href = '/';
        } catch (error) {
          console.error('Error getting access token:', error);
        }
      }
    };

    handleCallback();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-slate-900 to-pink-900 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-yellow-400 mb-4"></div>
        <p className="text-white text-xl">Connecting to Spotify...</p>
      </div>
    </div>
  );
};
