import React,{useContext,useState} from "react"
import { SocketContext } from "../Context";
import { Phone, PhoneOff, Mic, MicOff, Video, VideoOff } from 'lucide-react'
const ActiveCallScreen = () => {
  const { call, myVideo, userVideo, leaveCall, name } = useContext(SocketContext);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isRemoteMainVideo, setIsRemoteMainVideo] = useState(true);

  return (
    <div className="fixed inset-0 bg-black flex flex-col">
      {/* Main Video - Full Screen */}
      <div className="flex-1 relative w-full h-full cursor-pointer" onClick={() => setIsRemoteMainVideo(!isRemoteMainVideo)}>
        {isRemoteMainVideo ? (
          <>
            <video
              playsInline
              ref={userVideo}
              autoPlay
              className="w-full h-full object-cover"
            />
            <div className="absolute top-0 left-0 right-0 p-4 sm:p-6 text-white">
              <h2 className="text-xl sm:text-2xl font-semibold">{call.name || 'Caller'}</h2>
              <p className="text-sm text-gray-300">Connected</p>
            </div>
          </>
        ) : (
          <>
            <video
              playsInline
              muted
              ref={myVideo}
              autoPlay
              className="w-full h-full object-cover"
            />
            <div className="absolute top-0 left-0 right-0 p-4 sm:p-6 text-white">
              <h2 className="text-xl sm:text-2xl font-semibold">{name || 'You'}</h2>
              <p className="text-sm text-gray-300">Your video</p>
            </div>
          </>
        )}

        {/* Small Video - Picture in Picture */}
        <div className="absolute bottom-20 right-4 sm:right-6 w-24 h-32 sm:w-32 sm:h-48 rounded-lg overflow-hidden shadow-lg bg-black cursor-pointer hover:shadow-2xl transition-shadow" onClick={(e) => {
          e.stopPropagation();
          setIsRemoteMainVideo(!isRemoteMainVideo);
        }}>
          {isRemoteMainVideo ? (
            <video
              playsInline
              muted
              ref={myVideo}
              autoPlay
              className="w-full h-full object-cover"
            />
          ) : (
            <video
              playsInline
              ref={userVideo}
              autoPlay
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Control Buttons - Bottom */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent pt-8 pb-6 sm:pb-8 px-4 sm:px-6">
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            {/* Mute Button */}
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`p-3 sm:p-4 rounded-full transition-colors duration-200 ${
                isMuted
                  ? 'bg-red-600 hover:bg-red-700'
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {isMuted ? (
                <MicOff size={20} className="text-white" />
              ) : (
                <Mic size={20} className="text-white" />
              )}
            </button>

            {/* Video Toggle Button */}
            <button
              onClick={() => setIsVideoOff(!isVideoOff)}
              className={`p-3 sm:p-4 rounded-full transition-colors duration-200 ${
                isVideoOff
                  ? 'bg-red-600 hover:bg-red-700'
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {isVideoOff ? (
                <VideoOff size={20} className="text-white" />
              ) : (
                <Video size={20} className="text-white" />
              )}
            </button>

            {/* End Call Button */}
            <button
              onClick={leaveCall}
              className="p-3 sm:p-4 rounded-full bg-red-600 hover:bg-red-700 transition-colors duration-200"
            >
              <PhoneOff size={20} className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActiveCallScreen;