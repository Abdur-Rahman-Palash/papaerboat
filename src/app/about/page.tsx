import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <section className="bg-gradient-to-b from-blue-50 to-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                About PaperBoat Academy
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Empowering students to build beautiful futures through quality education
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                <p className="text-lg text-gray-600 mb-6">
                  At PaperBoat Academy, we believe every child deserves access to quality education that 
                  prepares them for a successful future. Our mission is to make learning mathematics and other 
                  core subjects accessible, engaging, and effective for students everywhere.
                </p>
                <p className="text-lg text-gray-600">
                  We combine traditional teaching methods with modern technology to create an educational 
                  experience that adapts to each student's learning style and pace.
                </p>
              </div>
              <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg p-8 text-center">
                <div className="text-6xl mb-4">🚢</div>
                <p className="text-xl text-gray-700 font-semibold">
                  Setting sail toward educational excellence
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Why Choose PaperBoat Academy?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl mb-4">🎯</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Focused Learning
                </h3>
                <p className="text-gray-600">
                  Our curriculum is designed to build strong foundations while keeping students engaged 
                  and motivated to learn.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl mb-4">💡</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Expert Content
                </h3>
                <p className="text-gray-600">
                  All our lessons are created by experienced educators who understand how students learn best.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl mb-4">📈</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Proven Results
                </h3>
                <p className="text-gray-600">
                  Thousands of students have improved their grades and confidence through our platform.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Numbers</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">10,000+</div>
                  <p className="text-gray-600">Active Students</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
                  <p className="text-gray-600">Video Lessons</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">95%</div>
                  <p className="text-gray-600">Satisfaction Rate</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
                  <p className="text-gray-600">Expert Educators</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CTASection 
          title="Join Our Learning Community"
          subtitle="Start your child's journey to academic excellence today"
          buttonText="Get Started Now"
        />
      </main>
      
      <Footer />
    </div>
  )
}
