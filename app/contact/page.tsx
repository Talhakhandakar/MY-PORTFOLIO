import Footer from "../components/footer";
import Navbar from "../components/Navbar";

export default function ContactPage() {
  return (
    <div className="bg-[#FAFAFA] min-h-screen font-sans">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        {/* Header Section */}
        <div className="text-center mb-20">
          <p className="uppercase tracking-[0.4em] text-teal-600 text-xs font-bold mb-4">
            Get in Touch
          </p>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight">
            Contact Us
          </h1>
          <div className="w-20 h-1.5 bg-teal-500 mx-auto mt-8 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-5 gap-16">
          {/* Left Side - Inquiry Form (3/5 width) */}
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Send us a message
            </h2>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700">Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-gray-900 transition-all placeholder-gray-400"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-gray-900 transition-all placeholder-gray-400"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-gray-700">Subject</label>
                <input
                  id="subject"
                  type="text"
                  placeholder="How can we help?"
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-gray-900 transition-all placeholder-gray-400"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                <textarea
                  id="message"
                  placeholder="Tell us more about your project..."
                  rows={5}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-gray-900 transition-all placeholder-gray-400 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-teal-600 text-white font-bold py-4 rounded-xl text-lg hover:bg-teal-700 transform hover:-translate-y-0.5 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                Send Message
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </div>

          {/* Right Side - Contact Details (2/5 width) */}
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-gray-900">Contact details</h2>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-teal-50 text-teal-600 rounded-lg">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Email us</p>
                  <a href="mailto:talhakhandakar@gmail.com" className="text-lg font-medium text-gray-900 hover:text-teal-600 transition-colors">
                    talhakhandakar@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-teal-50 text-teal-600 rounded-lg">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Call us</p>
                  <p className="text-lg font-medium text-gray-900">+880 1875 094490</p>
                </div>
              </div>
            </div>

            <div className="space-y-8 pt-8 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Our Offices</h2>

              <div className="grid gap-10">
                <div className="space-y-2 group">
                  <h3 className="font-bold text-teal-600 uppercase text-xs tracking-widest group-hover:text-teal-500 transition-colors">Rajbari Office</h3>
                  <p className="text-gray-600 leading-relaxed font-medium">
                    Sreepur, Rajbari Sadar<br />
                    Rajbari, Bangladesh
                  </p>
                </div>

                <div className="space-y-2 group">
                  <h3 className="font-bold text-teal-600 uppercase text-xs tracking-widest group-hover:text-teal-500 transition-colors">Sylhet Office</h3>
                  <p className="text-gray-600 leading-relaxed font-medium">
                    Briyani Bazar, Sylhet<br />
                    Sylhet, 3100
                  </p>
                </div>

                <div className="space-y-2 group">
                  <h3 className="font-bold text-teal-600 uppercase text-xs tracking-widest group-hover:text-teal-500 transition-colors">Chattagram Office</h3>
                  <p className="text-gray-600 leading-relaxed font-medium">
                    Halishahar, Chattagram<br />
                    Chattagram, 4000
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

