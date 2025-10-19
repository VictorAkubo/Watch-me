import React,{useContext} from 'react'
import VideoPlayer from './components/VideoPlayer';
import Sidebar from './components/Sidebar';
import Notifications from './components/Notifications';
import ActiveCallScreen from './components/ActiveCallScreen'
import { SocketContext } from './Context';
import "./styles.css"
const App = () => {
  const { callAccepted, callEnded } = useContext(SocketContext);
  const isInCall = callAccepted && !callEnded;

  return (
    <>
      {isInCall ? (
        <ActiveCallScreen />
      ) : (
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <header className="border-b border-gray-200 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
               Watch~ME
              </h1>
              <p className="text-gray-500 text-sm mt-1">Connect with colleagues seamlessly</p>
            </div>
          </header>

          <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 sm:py-12">
            <VideoPlayer />
            <Sidebar>
              <Notifications />
            </Sidebar>
          </main>
        </div>
      )}
    </>
  );
}

export default App