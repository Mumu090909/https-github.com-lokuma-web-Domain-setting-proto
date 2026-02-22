import React, { useState } from 'react';
import { Globe, Edit2, CheckCircle2, AlertTriangle, Copy, RefreshCw, ArrowRight, Trash2 } from 'lucide-react';

export default function App() {
  const [domainState, setDomainState] = useState<'none' | 'pending' | 'active'>('none');
  const [customDomain, setCustomDomain] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalStep, setModalStep] = useState<1 | 2>(1);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setDomainState(prev => prev === 'pending' ? 'active' : 'pending');
    }, 1500);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-900 p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-semibold mb-8">Domain Settings</h1>

        {/* Top Card: Combined Status & Custom Domain */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          {domainState === 'none' ? (
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold tracking-wider text-gray-400 mb-2 uppercase">Status: Not Connected</div>
                <h2 className="text-xl font-semibold">Your site is currently published at:</h2>
                <p className="text-gray-600 font-mono mt-1">orhdel.lokuma.app</p>
              </div>
              <div className="flex flex-col items-end space-y-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <Globe className="w-6 h-6 text-gray-400" />
                </div>
                <button 
                  onClick={() => { setIsModalOpen(true); setModalStep(1); setCustomDomain(''); }} 
                  className="px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition"
                >
                  Add Custom Domain
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="mt-1">
                    {domainState === 'pending' ? (
                      <AlertTriangle className="w-5 h-5 text-red-500" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-blue-500" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center space-x-3">
                      <h3 className="text-lg font-semibold">{customDomain}</h3>
                      <div className="flex items-center text-gray-500 text-sm">
                        <ArrowRight className="w-4 h-4 mx-2" />
                        <span className="bg-gray-100 px-2 py-0.5 rounded text-xs font-mono mr-2">307</span>
                        <span className="font-mono">www.{customDomain}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 mt-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${domainState === 'pending' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                        {domainState === 'pending' ? 'Invalid Configuration' : 'Valid Configuration'}
                      </span>
                      <a href="#" className="text-sm text-gray-500 hover:text-gray-700 flex items-center">
                        Learn more <span className="ml-1">^</span>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                    className="px-4 py-1.5 border border-gray-200 rounded-md text-sm font-medium hover:bg-gray-50 flex items-center space-x-2 disabled:opacity-50 transition"
                  >
                    <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                    <span>{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
                  </button>
                  <button 
                    onClick={() => { setIsModalOpen(true); setModalStep(1); }}
                    className="px-4 py-1.5 border border-gray-200 rounded-md text-sm font-medium hover:bg-gray-50 transition"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => setDomainState('none')}
                    className="px-4 py-1.5 border border-gray-200 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 transition"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {domainState === 'pending' && (
                <div className="mt-8">
                  <div className="border-b border-gray-200">
                    <nav className="-mb-px flex space-x-6">
                      <a href="#" className="border-black text-black whitespace-nowrap pb-3 border-b-2 font-medium text-sm">
                        DNS Records
                      </a>
                      <a href="#" className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap pb-3 border-b-2 font-medium text-sm">
                        Lokuma DNS
                      </a>
                    </nav>
                  </div>
                  
                  <div className="mt-6">
                    <p className="text-sm text-gray-700 mb-4">
                      The DNS records at your provider must match the following records to verify and connect your domain to Lokuma.
                    </p>
                    
                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-white">
                          <tr>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Type</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Name</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Value</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          <tr>
                            <td className="px-4 py-4 text-sm font-mono text-gray-900">A</td>
                            <td className="px-4 py-4 text-sm font-mono text-gray-900">
                              <div className="flex items-center space-x-2">
                                <span>@</span>
                                <button onClick={() => handleCopy('@')} className="text-gray-400 hover:text-gray-600"><Copy className="w-4 h-4" /></button>
                              </div>
                            </td>
                            <td className="px-4 py-4 text-sm font-mono text-gray-900">
                              <div className="flex items-center space-x-2">
                                <span>216.198.79.1</span>
                                <button onClick={() => handleCopy('216.198.79.1')} className="text-gray-400 hover:text-gray-600"><Copy className="w-4 h-4" /></button>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    
                    <div className="mt-4 border border-gray-200 rounded-lg p-4 text-sm text-gray-600 bg-white">
                      As part of a planned IP range expansion, you may notice <a href="#" className="text-blue-600 hover:underline">new records</a> above. The old records will continue to work but we recommend you use the new ones.
                    </div>

                    <div className="mt-4 border border-gray-200 rounded-lg p-4 text-sm text-gray-600 bg-white">
                      It might take some time for the DNS records to apply. <a href="#" className="text-blue-600 hover:underline">Learn More</a>
                    </div>
                  </div>
                </div>
              )}

              {domainState === 'active' && (
                <div className="mt-8 border-t border-gray-200 pt-6">
                  <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="text-sm font-medium text-blue-900">Domain Successfully Connected</h4>
                      <p className="text-sm text-blue-700 mt-1">Your domain is now routing traffic to your Lokuma site. SSL certificates have been automatically provisioned.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Default Domain Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Default Domain</h2>
          <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">
            <span className="text-gray-400 mr-1">https://</span>
            <span className="font-medium text-gray-900 flex-1">orhdel.lokuma.app</span>
            <button className="text-gray-400 hover:text-gray-600">
              <Edit2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Site Branding Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Site Branding</h2>
          <div className="flex items-center bg-green-50 border border-green-100 rounded-lg px-4 py-4">
            <div className="bg-green-100 rounded-full p-1 mr-3">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-green-900">Lokuma branding removed</p>
              <p className="text-xs text-green-700 mt-0.5">Applied automatically with your plan</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Flow */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">
                {modalStep === 1 ? 'Add Custom Domain' : 'Configure DNS'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="p-6">
              {modalStep === 1 ? (
                <div className="space-y-4">
                  <p className="text-sm text-gray-600">Enter the domain you want to connect to your Lokuma site.</p>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Domain Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Globe className="h-4 w-4 text-gray-400" />
                      </div>
                      <input 
                        type="text" 
                        placeholder="example.com" 
                        value={customDomain}
                        onChange={(e) => setCustomDomain(e.target.value)}
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-black focus:border-black sm:text-sm"
                        autoFocus
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start space-x-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div className="text-sm text-amber-800">
                      <p className="font-medium mb-1">Action Required at your DNS Provider</p>
                      <p>Please remove any existing A or CNAME records for <strong>{customDomain}</strong> to avoid conflicts before proceeding.</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-700 mb-3 font-medium">Add the following A record:</p>
                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Value</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          <tr>
                            <td className="px-4 py-3 text-sm font-mono text-gray-900">A</td>
                            <td className="px-4 py-3 text-sm font-mono text-gray-900">@</td>
                            <td className="px-4 py-3 text-sm font-mono text-gray-900">216.198.79.1</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3 border-t border-gray-100">
              <button 
                onClick={() => {
                  if (modalStep === 2) setModalStep(1);
                  else setIsModalOpen(false);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                {modalStep === 2 ? 'Back' : 'Cancel'}
              </button>
              <button 
                onClick={() => {
                  if (modalStep === 1) {
                    if (customDomain.trim()) setModalStep(2);
                  } else {
                    setIsModalOpen(false);
                    setDomainState('pending');
                  }
                }}
                disabled={modalStep === 1 && !customDomain.trim()}
                className="px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 disabled:opacity-50 transition"
              >
                {modalStep === 1 ? 'Next' : 'I\'ve added the records'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
