import React from 'react';
import { Link } from 'react-router-dom';

const SimpleLanding: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 py-4">
        <div className="container flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Stream Chat</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/login" className="text-gray-600 hover:text-gray-900 font-medium">Login</Link>
            <Link to="/register" className="px-6 py-2 rounded-lg font-medium text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 transition-all">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="container">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 text-center lg:text-left">
              <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Connect Instantly with
                <span className="block bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                  Stream Chat
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Fast, secure, and real-time messaging experience. Connect with friends, family, and colleagues instantly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/register" className="px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 transition-all shadow-xl">
                  Start Chatting
                </Link>
                <button className="px-8 py-4 rounded-xl font-semibold text-gray-900 bg-white border border-gray-200 hover:bg-gray-50 shadow-lg transition-all">
                  Live Demo
                </button>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                <div className="bg-gray-50 border-b border-gray-200 p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                      <span className="text-white font-semibold">JD</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">John Doe</div>
                      <div className="text-sm text-emerald-500">Online</div>
                    </div>
                  </div>
                </div>
                <div className="p-4 space-y-4 h-80 overflow-hidden">
                  <div className="flex items-end space-x-2">
                    <div className="w-8 h-8 rounded-full bg-blue-500"></div>
                    <div className="max-w-xs rounded-2xl rounded-bl-none p-3 bg-gray-100">
                      <p className="text-sm text-gray-900">Hey! How are you today?</p>
                    </div>
                  </div>
                  <div className="flex items-end justify-end space-x-2">
                    <div className="max-w-xs rounded-2xl rounded-br-none p-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
                      <p className="text-sm">I'm doing great! Working on the new project</p>
                    </div>
                  </div>
                  <div className="flex items-end space-x-2">
                    <div className="w-8 h-8 rounded-full bg-blue-500"></div>
                    <div className="max-w-xs rounded-2xl rounded-bl-none p-3 bg-gray-100">
                      <p className="text-sm text-gray-900">That sounds exciting!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600">Everything you need for premium messaging</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Real-time Messaging', desc: 'Send and receive messages instantly' },
              { title: 'Secure Conversations', desc: 'End-to-end encryption for privacy' },
              { title: 'Media Sharing', desc: 'Share photos, videos, and documents' },
              { title: 'Group Chats', desc: 'Connect with up to 1000 participants' },
              { title: 'Online Status', desc: 'See who is online in real-time' },
              { title: 'Cross-Platform', desc: 'Available on web, iOS, and Android' }
            ].map((feature, index) => (
              <div key={index} className="p-8 rounded-2xl bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-all">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-6">
                  <span className="text-white text-2xl">✓</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-500 to-teal-600">
        <div className="container text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Start Your Conversation Now</h2>
          <p className="text-xl text-emerald-100 mb-8">Join millions of users who trust StreamChat</p>
          <Link to="/register" className="px-8 py-4 rounded-xl font-semibold text-white bg-white text-emerald-600 hover:bg-emerald-50 transition-all shadow-xl">
            Get Started Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 border-t border-gray-800">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">S</span>
                </div>
                <span className="text-white font-bold">Stream Chat</span>
              </div>
              <p className="text-gray-400 text-sm">Premium real-time messaging</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Features</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Pricing</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">About</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Blog</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Privacy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Terms</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 text-sm">&copy; 2024 Stream Chat. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SimpleLanding;
