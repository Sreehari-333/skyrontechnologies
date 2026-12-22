import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import AnimatedRoutes from '../components/AnimatedRoutes'

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-charcoal">
      <Navbar />
      <main className="flex-1">
        <AnimatedRoutes />
      </main>
      <Footer />
    </div>
  )
}
