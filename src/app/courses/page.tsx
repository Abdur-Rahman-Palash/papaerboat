import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CourseCard from '@/components/CourseCard'
import CTASection from '@/components/CTASection'

export default function CoursesPage() {
  const courses = [
    {
      title: 'Elementary Math',
      description: 'Build strong foundations with interactive lessons covering basic arithmetic, fractions, and geometry',
      icon: '🔢',
      href: '/courses/elementary-math',
      lessons: 120,
      problems: 500
    },
    {
      title: 'Middle School Math',
      description: 'Advance to pre-algebra and geometry concepts with comprehensive problem-solving approaches',
      icon: '📐',
      href: '/courses/middle-school',
      lessons: 150,
      problems: 750
    },
    {
      title: 'Science',
      description: 'Explore physics, chemistry, and biology through engaging video experiments and explanations',
      icon: '🔬',
      href: '/courses/science',
      lessons: 80,
      problems: 400
    },
    {
      title: 'History',
      description: 'Journey through time with engaging stories and historical context for better understanding',
      icon: '📚',
      href: '/courses/history',
      lessons: 60,
      problems: 200
    },
    {
      title: 'Stories',
      description: 'Develop reading comprehension and vocabulary through carefully selected stories and texts',
      icon: '📖',
      href: '/courses/stories',
      lessons: 100,
      problems: 300
    },
    {
      title: 'High School Math',
      description: 'Master algebra, calculus, and advanced topics with university-level preparation',
      icon: '🧮',
      href: '/courses/high-school',
      lessons: 200,
      problems: 1000
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <section className="bg-gradient-to-b from-blue-50 to-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our Course Catalog
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive K-12 curriculum designed to build strong foundations and advanced understanding
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map((course, index) => (
                <CourseCard key={index} {...course} />
              ))}
            </div>
          </div>
        </section>

        <CTASection 
          title="Ready to Start Learning?"
          subtitle="Choose a course and begin your educational journey today"
          buttonText="Start your free trial"
          variant="secondary"
        />
      </main>
      
      <Footer />
    </div>
  )
}
