
import React,{useContext,useState} from "react";
import { Phone } from 'lucide-react'
import { SocketContext } from "../Context";
const Notifications = () => {
  const { call, callAccepted ,answerCall} = useContext(SocketContext);
  

  return (
    <>
      {call.isReceivingCall && !callAccepted && (
        <div className="mt-6 p-4 rounded-lg border border-blue-200 bg-blue-50">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-sm text-gray-900">
              <span className="font-medium text-blue-900">{call.name}</span> is calling...
            </p>
            <button
              onClick={answerCall}
              className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium text-sm transition-colors duration-200"
            >
              Answer
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Notifications;