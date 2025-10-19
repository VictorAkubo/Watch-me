import React,{useContext,useState} from "react";
import {SocketContext} from "../Context"
const VideoPlayer = () => {
  const { name, callAccepted, myVideo, userVideo, callEnded, stream, call } = useContext(SocketContext);

  if (callAccepted && !callEnded) return null;

  return (
    <div className="w-full max-w-6xl mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {stream && (
          <div className="rounded-lg overflow-hidden bg-white border border-gray-200 shadow-sm">
            <div className="bg-gray-100 p-3 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-900">{name || 'You'}</h3>
              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-50 text-green-700">
                Active
              </span>
            </div>
            <video
              playsInline
              muted
              ref={myVideo}
              autoPlay
              className="w-full bg-black aspect-video object-cover"
            />
          </div>
        )}
        {callAccepted && !callEnded && (
          <div className="rounded-lg overflow-hidden bg-white border border-gray-200 shadow-sm">
            <div className="bg-gray-100 p-3 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-900">{call.name || 'Caller'}</h3>
              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-50 text-green-700">
                Connected
              </span>
            </div>
            <video
              playsInline
              ref={userVideo}
              autoPlay
              className="w-full bg-black aspect-video object-cover"
            />
          </div>
        )}
      </div>
    </div>
  );
};
export default VideoPlayer;