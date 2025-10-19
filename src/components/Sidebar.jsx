import React,{useContext,useState} from "react";
import { Copy, CheckCircle, Phone,PhoneOff } from 'lucide-react'

import {SocketContext} from "../Context"


const Sidebar = ({ children }) => {
  const { me, callAccepted, name, setName, callEnded, leaveCall, callUser } = useContext(SocketContext);
  const [idToCall, setIdToCall] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = (id) => {
    setCopied(true);
    navigator.clipboard.writeText(id);
    setTimeout(() => setCopied(false), 2000);

  };

  return (
    <div className="w-full max-w-2xl">
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Account Info Section */}
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-gray-900">Account Info</h2>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Your ID</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={me}
                    readOnly
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-600 bg-gray-50 text-sm"
                  />
                  <button
                    onClick={()=>handleCopy(me)}
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm flex items-center gap-2 transition-colors duration-200"
                  >
                    {copied ? (
                      <>
                        <CheckCircle size={16} />
                        <span className="hidden sm:inline">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} />
                        <span className="hidden sm:inline">Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Make a Call Section */}
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-gray-900">Make a Call</h2>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">Recipient ID</label>
                <input
                  type="text"
                  value={idToCall}
                  onChange={(e) => setIdToCall(e.target.value)}
                  placeholder="Paste recipient ID"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>
              {callAccepted && !callEnded ? (
                <button
                  onClick={leaveCall}
                  className="w-full px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors duration-200"
                >
                  <PhoneOff size={16} />
                  End Call
                </button>
              ) : (
                <button
                  onClick={() => callUser(idToCall)}
                  className="w-full px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors duration-200"
                >
                  <Phone size={16} />
                  Call
                </button>
              )}
            </div>
          </div>

          {/* Notifications */}
          {children}
        </div>
      </div>
    </div>
  );
};
export default Sidebar;