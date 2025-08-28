import React from 'react';
import { X, Mail, Shield, AlertCircle } from 'lucide-react';

export default function WorkflowModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const workflowSteps = [
    {
      icon: "⚡",
      name: "Enrow",
      status: "Email not found"
    },
    {
      icon: "🔍",
      name: "AnymailFinder",
      status: "Email not found"
    },
    {
      icon: "🎯",
      name: "Prospeo",
      status: "Email not found"
    },
    {
      icon: "☁️",
      name: "Secret email provider",
      status: "Email not found"
    },
    {
      icon: "🦊",
      name: "Hunter",
      status: "Email found",
      success: true
    },
    {
      icon: "🛡️",
      name: "BC BounceGuard",
      status: "Email qualified as catch_all",
      warning: true
    },
    {
      icon: "🛡️",
      name: "BC BounceGuard",
      status: "Catch all email verified as undeliverable",
      error: true
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 flex items-center justify-between border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Mail className="w-6 h-6 text-[#2d327e]" />
            </div>
            <h2 className="text-2xl font-medium">Contact enrichment workflow</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Email enrichment section */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5 text-[#2d327e]" />
              </div>
              <h3 className="text-lg font-medium">Email enrichment and qualification</h3>
            </div>

            <div className="flex items-center gap-2 mb-6 text-sm">
              <span className="font-medium">Total consumed credit:</span>
              <span className="flex items-center gap-1">
                <Shield className="w-4 h-4" />
                0
              </span>
            </div>

            {/* Timeline */}
            <div className="relative">
              {workflowSteps.map((step, index) => (
                <div key={index} className="flex gap-4 mb-8 relative">
                  {/* Vertical line */}
                  {index !== workflowSteps.length - 1 && (
                    <div className="absolute left-4 top-8 bottom-0 w-px bg-gray-200" />
                  )}
                  
                  {/* Circle */}
                  <div className="w-8 h-8 rounded-full border-2 border-gray-200 flex-shrink-0 flex items-center justify-center bg-white z-10">
                    <span className="text-lg">{step.icon}</span>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">{step.name}</span>
                      {step.warning && (
                        <AlertCircle className="w-4 h-4 text-yellow-500" />
                      )}
                    </div>
                    <span className={`text-sm ${
                      step.success ? 'text-green-600' :
                      step.warning ? 'text-yellow-600' :
                      step.error ? 'text-red-600' :
                      'text-gray-600'
                    }`}>
                      {step.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
