import FeaturedWorks from "./components/featuredpost";
import Footer from "./components/footer";
import Hero from "./components/hero";
import Navbar from "./components/Navbar";
import RecentPost from "./components/recentpost";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <RecentPost />
      <FeaturedWorks />
      <Footer />
    </div>
  );
}
