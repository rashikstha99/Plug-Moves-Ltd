import { Navbar } from "./components/Navbar"


function App() {

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
      {/* <ScrollToTop /> */}
      <Navbar />

      {/* <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer /> */}
    </div>
  )
}

export default App
