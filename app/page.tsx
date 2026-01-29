import {
  Navbar,
  Hero,
  Categories,
  Packages,
  TastingForm,
  Testimonials,
  Location,
  Footer,
  WhatsAppButton,
} from "./components";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Categories />
      <Packages />
      <TastingForm />
      <Testimonials />
      <Location />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
