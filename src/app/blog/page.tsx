import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LeadForm } from "@/components/sections/LeadForm";
import { Calendar, User, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Safari Stories & Blog | African Bush Camps",
  description:
    "Read stories from the African bush - wildlife encounters, conservation updates, and travel inspiration.",
};

const blogPosts = [
  {
    id: "1",
    title: "The Magic of Emerald Season",
    excerpt:
      "Discover why Africa's green season offers some of the most dramatic and rewarding safari experiences.",
    author: "Sarah Mitchell",
    date: "January 15, 2025",
    category: "Travel Tips",
    featured: true,
  },
  {
    id: "2",
    title: "A Day in the Life of a Safari Guide",
    excerpt:
      "Join us as we follow one of our expert guides through a typical day in the African bush.",
    author: "Beks Ndlovu",
    date: "January 10, 2025",
    category: "Behind the Scenes",
    featured: false,
  },
  {
    id: "3",
    title: "Wild Dog Conservation Success",
    excerpt:
      "How African Bush Camps is contributing to the recovery of endangered African wild dogs.",
    author: "Conservation Team",
    date: "January 5, 2025",
    category: "Conservation",
    featured: false,
  },
  {
    id: "4",
    title: "Top Photography Tips for Safari",
    excerpt:
      "Expert advice on capturing stunning wildlife images during your African adventure.",
    author: "James Wilson",
    date: "December 28, 2024",
    category: "Photography",
    featured: false,
  },
  {
    id: "5",
    title: "Community Spotlight: Khwai Village",
    excerpt:
      "Meet the community partners who help make our conservation efforts possible.",
    author: "Community Team",
    date: "December 20, 2024",
    category: "Community",
    featured: false,
  },
  {
    id: "6",
    title: "Best Safari Destinations for Families",
    excerpt:
      "Planning a family safari? Here are our top recommendations for unforgettable experiences.",
    author: "Travel Team",
    date: "December 15, 2024",
    category: "Travel Tips",
    featured: false,
  },
];

const categories = [
  "All",
  "Travel Tips",
  "Conservation",
  "Photography",
  "Behind the Scenes",
  "Community",
];

export default function BlogPage() {
  const featuredPost = blogPosts.find((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-primary">
          <div className="container-custom">
            <div className="max-w-3xl">
              <p className="text-accent uppercase tracking-widest text-sm mb-4">
                Safari Stories
              </p>
              <h1 className="font-serif text-cream text-4xl md:text-5xl lg:text-6xl mb-6">
                Our Blog
              </h1>
              <p className="text-cream/70 text-lg">
                Stories from the African bush - wildlife encounters, conservation
                updates, and travel inspiration.
              </p>
            </div>
          </div>
        </section>

        {/* Category Filters */}
        <section className="py-8 bg-cream border-b border-soft-grey">
          <div className="container-custom">
            <div className="flex flex-wrap gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                    category === "All"
                      ? "bg-primary text-cream"
                      : "border border-primary text-primary hover:bg-primary hover:text-cream"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Post */}
        {featuredPost && (
          <section className="section-padding bg-soft-grey">
            <div className="container-custom">
              <div className="bg-white rounded-xl overflow-hidden shadow-lg">
                <div className="grid lg:grid-cols-2">
                  <div className="aspect-video lg:aspect-auto bg-gradient-to-br from-primary to-primary-light" />
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <span className="inline-block px-4 py-1 bg-accent text-primary text-sm font-medium rounded-full mb-4 w-fit">
                      Featured
                    </span>
                    <span className="text-sm text-muted-foreground mb-2">
                      {featuredPost.category}
                    </span>
                    <h2 className="font-serif text-primary text-3xl mb-4">
                      {featuredPost.title}
                    </h2>
                    <p className="text-muted-foreground mb-6">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span>{featuredPost.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{featuredPost.date}</span>
                      </div>
                    </div>
                    <Link
                      href="#"
                      className="inline-flex items-center gap-2 text-accent font-medium"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Blog Grid */}
        <section className="section-padding bg-cream">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-xl overflow-hidden shadow-lg group"
                >
                  <div className="aspect-video bg-gradient-to-br from-primary to-primary-light" />
                  <div className="p-6">
                    <span className="text-sm text-accent mb-2 block">
                      {post.category}
                    </span>
                    <h3 className="font-serif text-primary text-xl mb-3 group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{post.author}</span>
                      <span>{post.date}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <button className="px-8 py-3 rounded-full border border-primary text-primary font-medium hover:bg-primary hover:text-cream transition-colors">
                Load More Articles
              </button>
            </div>
          </div>
        </section>

        <LeadForm />
      </main>
      <Footer />
    </>
  );
}
