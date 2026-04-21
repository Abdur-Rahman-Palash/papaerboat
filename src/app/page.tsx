import HeroBanner from '@/components/HeroBanner'
import CourseCategories from '@/components/CourseCategories'
import WhyChooseUs from '@/components/WhyChooseUs'
import ParentsSection from '@/components/ParentsSection'
import LearningFeatures from '@/components/LearningFeatures'
import PricingBox from '@/components/PricingBox'
import Testimonial from '@/components/Testimonial'
import CTASection from '@/components/CTASection'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Typography from '@/components/ui/Typography'

export default function Home() {
  const courses = [
    {
      title: 'Elementary Math',
      description: 'Build strong foundations with interactive lessons',
      icon: '🔢',
      href: '/elementary-math',
      lessons: 120,
      problems: 500
    },
    {
      title: 'Middle School Math',
      description: 'Advance to pre-algebra and geometry concepts',
      icon: '📐',
      href: '/middle-school',
      lessons: 150,
      problems: 750
    },
    {
      title: 'Science',
      description: 'Explore physics, chemistry, and biology',
      icon: '🔬',
      href: '/science',
      lessons: 80,
      problems: 400
    },
    {
      title: 'History',
      description: 'Journey through time with engaging stories',
      icon: '📚',
      href: '/history',
      lessons: 60,
      problems: 200
    },
    {
      title: 'Stories',
      description: 'Develop reading comprehension and vocabulary',
      icon: '📖',
      href: '/stories',
      lessons: 100,
      problems: 300
    },
    {
      title: 'High School Math',
      description: 'Master algebra, calculus, and advanced topics',
      icon: '🧮',
      href: '/high-school',
      lessons: 200,
      problems: 1000
    }
  ]

  const features = [
    {
      icon: '🏠',
      title: 'Entire Curriculum in your living room',
      description: 'Access comprehensive K-12 mathematics curriculum from the comfort of your home. No commuting, no scheduling hassles.'
    },
    {
      icon: '🔄',
      title: 'Recap lessons before topic',
      description: 'Quick review modules help reinforce concepts before moving to new topics, ensuring solid understanding.'
    },
    {
      icon: '🎥',
      title: 'Audio-video explanations',
      description: 'Engaging video lessons with clear explanations make complex mathematical concepts easy to understand.'
    }
  ]

  const testimonials = [
    {
      quote: 'PaperBoat Academy has transformed how my daughter approaches mathematics. The video lessons are clear, engaging, and she actually looks forward to her math sessions now.',
      author: 'Sarah Johnson',
      role: 'Parent of 5th grader'
    },
    {
      quote: 'As a teacher, I appreciate how comprehensive the curriculum is. My students use it as supplementary material and their understanding has improved significantly.',
      author: 'Michael Chen',
      role: 'Middle School Teacher'
    },
    {
      quote: 'The $10/month price point is unbeatable for the quality of content we receive. It\'s better than expensive tutoring services we tried before.',
      author: 'Emily Rodriguez',
      role: 'Parent of 8th grader'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <HeroBanner />
        
        {/* Course Categories Section */}
        <CourseCategories />

        {/* Why Choose Us Section */}
        <WhyChooseUs />

        {/* Parents Section */}
        <ParentsSection />

        {/* Pricing Hook Section */}
        <Section background="gray">
          <Container>
            <div className="text-center mb-12">
              <Typography variant="h2" className="mb-4">
                Quality Education at an Unbeatable Price
              </Typography>
              <Typography variant="body" className="text-xl">
                Get access to the entire K12 mathematics curriculum
              </Typography>
            </div>
            <PricingBox />
          </Container>
        </Section>

        {/* Learning Features Section */}
        <LearningFeatures />

        {/* Course Details Grid */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
              Course Breakdown
            </h2>
            
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Elementary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-gray-900">Basic Arithmetic</h4>
                  <p className="text-sm text-gray-600">45 lessons • 200 problems</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-gray-900">Introduction to Fractions</h4>
                  <p className="text-sm text-gray-600">30 lessons • 150 problems</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-gray-900">Geometry Basics</h4>
                  <p className="text-sm text-gray-600">25 lessons • 100 problems</p>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Middle School</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-gray-900">Pre-Algebra</h4>
                  <p className="text-sm text-gray-600">60 lessons • 300 problems</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-gray-900">Algebra I</h4>
                  <p className="text-sm text-gray-600">50 lessons • 250 problems</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-gray-900">Geometry</h4>
                  <p className="text-sm text-gray-600">40 lessons • 200 problems</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">High School</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-gray-900">Algebra II</h4>
                  <p className="text-sm text-gray-600">70 lessons • 350 problems</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-gray-900">Pre-Calculus</h4>
                  <p className="text-sm text-gray-600">65 lessons • 325 problems</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-gray-900">Calculus</h4>
                  <p className="text-sm text-gray-600">65 lessons • 325 problems</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Video Preview Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Watch a Sample Video
              </h2>
              <p className="text-xl text-gray-600">
                Experience our teaching style firsthand
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-gray-100 rounded-lg p-4 aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">▶️</div>
                  <p className="text-gray-700 font-semibold">Introduction to Fractions</p>
                  <p className="text-sm text-gray-600">5:23</p>
                </div>
              </div>
              <div className="bg-gray-100 rounded-lg p-4 aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">▶️</div>
                  <p className="text-gray-700 font-semibold">Solving Linear Equations</p>
                  <p className="text-sm text-gray-600">8:15</p>
                </div>
              </div>
              <div className="bg-gray-100 rounded-lg p-4 aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">▶️</div>
                  <p className="text-gray-700 font-semibold">Derivatives Basics</p>
                  <p className="text-sm text-gray-600">12:47</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
              What Parents and Teachers Say
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <Testimonial key={index} {...testimonial} />
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <CTASection 
          title="Ready to Start Your Journey?"
          subtitle="Join thousands of students mastering mathematics with PaperBoat Academy"
          buttonText="Start your 4 weeks free trial"
        />
      </main>
      
      <Footer />
    </div>
  )
}
