import Link from 'next/link'
import { Calendar, Smartphone, Share2 } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold">Availability Calendar</span>
            </div>
            <Link
              href="/login"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            Share Your Availability
            <span className="block text-blue-600">Effortlessly</span>
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            Mark your busy days, share your calendar publicly, and let others know when you're available. 
            Simple, secure, and completely free.
          </p>
          <div className="mt-10">
            <Link
              href="/login"
              className="px-8 py-3 bg-blue-600 text-white text-lg font-medium rounded-md hover:bg-blue-700"
            >
              Start Your Calendar
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Smartphone className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Phone Login</h3>
            <p className="text-gray-600">
              Secure authentication with one-time password sent directly to your phone. 
              No passwords to remember.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Calendar className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Easy Calendar</h3>
            <p className="text-gray-600">
              Click to mark days as unavailable, add reasons, and manage your schedule 
              with an intuitive calendar interface.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Share2 className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Public Sharing</h3>
            <p className="text-gray-600">
              Get a unique URL to share your availability calendar with anyone. 
              No login required for viewers.
            </p>
          </div>
        </div>

        {/* How it Works */}
        <div className="mt-24 bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Sign Up', desc: 'Enter your phone number to receive OTP' },
              { step: '2', title: 'Mark Dates', desc: 'Click on calendar dates to mark unavailable days' },
              { step: '3', title: 'Add Reasons', desc: 'Optionally add reasons for unavailability' },
              { step: '4', title: 'Share', desc: 'Copy your unique link and share with anyone' }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Share Your Availability?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands who simplify their scheduling with our free tool.
          </p>
          <Link
            href="/login"
            className="inline-block px-10 py-4 bg-blue-600 text-white text-lg font-bold rounded-lg hover:bg-blue-700 shadow-lg"
          >
            Create Your Calendar Now
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>© {new Date().getFullYear()} Availability Calendar. Free forever.</p>
          <p className="mt-2 text-gray-400 text-sm">
            Built with Next.js, Supabase, and Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  )
}