import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function BlogPage() {
  // Sample blog posts data
  const blogPosts = [
    {
      id: 1,
      slug: "healthy-meal-prep",
      title: "10 Conseils de Préparation de Repas Sains pour Professionnels Occupés",
      excerpt: "Apprenez à préparer efficacement des repas nutritifs pour toute la semaine, même avec un emploi du temps chargé.",
      category: "Préparation de Repas",
      readTime: "5 min de lecture",
      date: "2 mai 2023",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      id: 2,
      slug: "nutrition-myths",
      title: "5 Mythes Courants sur la Nutrition Démystifiés",
      excerpt: "Distinguer le vrai du faux : des experts en nutrition s'expriment sur les affirmations et idées reçues populaires.",
      category: "Nutrition",
      readTime: "7 min de lecture",
      date: "18 avril 2023",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      id: 3,
      slug: "weight-loss-plateau",
      title: "Surmonter un Palier de Perte de Poids",
      excerpt: "Stratégies efficaces pour dépasser une stagnation et poursuivre votre parcours de perte de poids.",
      category: "Fitness",
      readTime: "8 min de lecture",
      date: "5 avril 2023",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      id: 4,
      slug: "protein-importance",
      title: "Pourquoi les Protéines Sont Essentielles pour la Construction Musculaire",
      excerpt: "Comprendre le rôle des protéines dans le développement et la récupération musculaire, et comment optimiser votre apport.",
      category: "Nutrition",
      readTime: "6 min de lecture",
      date: "22 mars 2023",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      id: 5,
      slug: "mindful-eating",
      title: "L'Art de l'Alimentation Consciente : Améliorer Votre Relation avec la Nourriture",
      excerpt: "Comment pratiquer la pleine conscience pendant les repas peut transformer vos habitudes alimentaires et votre bien-être général.",
      category: "Bien-être",
      readTime: "9 min de lecture",
      date: "10 mars 2023",
      image: "/placeholder.svg?height=400&width=600",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Blog Fitnest.ma</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Conseils d'experts sur la nutrition, le fitness et la vie saine pour vous aider à atteindre vos objectifs de bien-être.
        </p>
      </div>

      {/* Featured Post */}
      <div className="mb-16">
        <div className="bg-white rounded-lg overflow-hidden shadow-lg grid grid-cols-1 md:grid-cols-2">
          <div className="relative h-64 md:h-auto order-2 md:order-1">
            <Image
              src={blogPosts[0].image || "/placeholder.svg"}
              alt={blogPosts[0].title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="p-6 md:p-8 flex flex-col justify-center order-1 md:order-2">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold px-2 py-1 bg-fitnest-green/10 text-fitnest-green rounded-full">
                {blogPosts[0].category}
              </span>
              <span className="text-xs text-gray-500">{blogPosts[0].readTime}</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold mb-3">{blogPosts[0].title}</h2>
            <p className="text-gray-600 mb-6 text-sm md:text-base">{blogPosts[0].excerpt}</p>
            <div className="mt-auto">
              <Link href={`/blog/${blogPosts[0].slug}`}>
                <Button className="bg-fitnest-green hover:bg-fitnest-green/90 text-white w-full md:w-auto">
                  Lire l'Article
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* All Posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.slice(1).map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:shadow-lg"
          >
            <div className="relative h-48">
              <Image
                src={post.image || "/placeholder.svg"}
                alt={post.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold px-2 py-1 bg-fitnest-green/10 text-fitnest-green rounded-full">
                  {post.category}
                </span>
                <span className="text-xs text-gray-500">{post.readTime}</span>
              </div>
              <h3 className="text-xl font-bold mb-2">{post.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{post.date}</span>
                <Link href={`/blog/${post.slug}`}>
                  <Button
                    variant="outline"
                    className="border-fitnest-green text-fitnest-green hover:bg-fitnest-green hover:text-white"
                  >
                    Lire Plus
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
