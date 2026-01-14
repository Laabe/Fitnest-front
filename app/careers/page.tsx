import type { Metadata } from "next"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Carrières | Fitnest",
  description:
    "Rejoignez l'équipe Fitnest et aidez-nous à révolutionner l'alimentation saine au Maroc. Découvrez nos offres d'emploi et opportunités de carrière actuelles.",
}

export default function CareersPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      <section className="mb-16">
        <h1 className="text-4xl font-bold mb-6 text-center">Rejoignez Notre Équipe</h1>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg mb-6">
            Chez Fitnest, notre mission est de révolutionner l'alimentation saine au Maroc. Nous recherchons des personnes passionnées et talentueuses pour rejoindre notre équipe en pleine croissance.
          </p>
        </div>
      </section>

      <section className="mb-16 bg-gray-50 py-12 rounded-lg">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Pourquoi Travailler Avec Nous</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 rounded-lg overflow-hidden">
              <Image src="/placeholder.svg?key=6lowv" alt="Fitnest team" fill className="object-cover" />
            </div>
            <div>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="bg-green-600 text-white p-1 rounded-full mr-3 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Travail Significatif</h3>
                    <p>Faites partie d'une mission visant à améliorer la santé et le bien-être à travers le Maroc grâce à une meilleure nutrition.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-600 text-white p-1 rounded-full mr-3 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Opportunités de Croissance</h3>
                    <p>
                      En tant que startup en croissance, nous offrons de nombreuses opportunités de développement professionnel et d'avancement de carrière.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-600 text-white p-1 rounded-full mr-3 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Culture Collaborative</h3>
                    <p>
                      Travaillez dans un environnement bienveillant où vos idées sont valorisées et vos contributions font la différence.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-600 text-white p-1 rounded-full mr-3 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Avantages Compétitifs</h3>
                    <p>Profitez de salaires compétitifs, d'avantages santé et de réductions sur les repas pour les employés.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Postes Actuels</h2>
        <div className="max-w-5xl mx-auto grid gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2">Nutritionniste</h3>
            <p className="text-green-600 mb-4">Temps Plein | Casablanca</p>
            <p className="mb-4">
              Nous recherchons un nutritionniste qualifié pour rejoindre notre équipe et aider à développer des plans de repas équilibrés et sains pour nos clients.
            </p>
            <div className="mb-4">
              <h4 className="font-semibold mb-2">Exigences :</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>Licence en nutrition, diététique ou domaine connexe</li>
                <li>Minimum 2 ans d'expérience en planification de repas</li>
                <li>Connaissance des divers besoins et restrictions alimentaires</li>
                <li>Excellentes compétences en communication</li>
                <li>Maîtrise de l'arabe et du français, l'anglais est un plus</li>
              </ul>
            </div>
            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition duration-300">
              Postuler Maintenant
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2">Chef</h3>
            <p className="text-green-600 mb-4">Temps Plein | Casablanca</p>
            <p className="mb-4">
              Nous recherchons un chef talentueux avec une expérience dans la préparation de repas sains et nutritifs à grande échelle.
            </p>
            <div className="mb-4">
              <h4 className="font-semibold mb-2">Exigences :</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>Diplôme culinaire ou expérience équivalente</li>
                <li>Minimum 3 ans d'expérience dans une cuisine professionnelle</li>
                <li>Connaissance de diverses cuisines et exigences alimentaires</li>
                <li>Expérience en préparation de repas et cuisson en lots</li>
                <li>Solides compétences organisationnelles et gestion du temps</li>
              </ul>
            </div>
            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition duration-300">
              Postuler Maintenant
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2">Chauffeur Livreur</h3>
            <p className="text-green-600 mb-4">Temps Plein & Temps Partiel | Casablanca, Rabat</p>
            <p className="mb-4">
              Rejoignez notre équipe logistique pour garantir que nos clients reçoivent leurs repas frais et à temps.
            </p>
            <div className="mb-4">
              <h4 className="font-semibold mb-2">Exigences :</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>Permis de conduire valide</li>
                <li>Véhicule fiable</li>
                <li>Connaissance des rues et itinéraires locaux</li>
                <li>Orientation service client</li>
                <li>Capacité à travailler avec des horaires flexibles</li>
              </ul>
            </div>
            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition duration-300">
              Postuler Maintenant
            </button>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold mb-8 text-center">Vous Ne Trouvez Pas de Poste Adapté ?</h2>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg mb-6">
            Nous sommes toujours à la recherche de personnes talentueuses pour rejoindre notre équipe. Si vous ne voyez pas de poste correspondant à vos compétences mais pensez pouvoir contribuer à notre mission, nous aimerions avoir de vos nouvelles.
          </p>
          <a
            href="/contact"
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
          >
            Envoyez-nous Votre CV
          </a>
        </div>
      </section>
    </main>
  )
}
