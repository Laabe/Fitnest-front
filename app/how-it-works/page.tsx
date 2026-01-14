import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HowItWorksPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-center mb-8">Comment Fonctionne Fitnest</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <div className="bg-green-100 text-green-800 rounded-full w-8 h-8 flex items-center justify-center mr-2">
                1
              </div>
              Choisissez Votre Meal Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Sélectionnez parmi notre variété de meal plans conçus pour répondre à vos objectifs de santé et de fitness spécifiques.
            </CardDescription>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <div className="bg-green-100 text-green-800 rounded-full w-8 h-8 flex items-center justify-center mr-2">
                2
              </div>
              Personnalisez Vos Repas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Personnalisez votre menu hebdomadaire en fonction de vos préférences alimentaires, restrictions et goûts.
            </CardDescription>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <div className="bg-green-100 text-green-800 rounded-full w-8 h-8 flex items-center justify-center mr-2">
                3
              </div>
              Recevez des Livraisons Fraîches
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Nous préparons et livrons vos repas frais à votre porte selon votre calendrier sélectionné.
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      {/* Brand Values Section */}
      <div className="bg-gray-50 p-8 rounded-lg mb-12">
        <h2 className="text-2xl font-bold mb-6">Notre Approche pour une Vie Saine</h2>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="flex items-start">
            <span className="text-2xl mr-3">💚</span>
            <div>
              <h3 className="font-semibold text-lg mb-2">La Santé Avant Tout</h3>
              <p className="text-gray-700">
                Chaque repas est préparé en pensant à votre santé. Nous utilisons des ingrédients frais de haute qualité et une nutrition équilibrée pour alimenter votre corps correctement.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <span className="text-2xl mr-3">🔥</span>
            <div>
              <h3 className="font-semibold text-lg mb-2">Mode de Vie</h3>
              <p className="text-gray-700">
                Nous soutenons l'ensemble de votre parcours bien-être, pas seulement vos repas. Notre approche intègre la nutrition avec le mouvement et la pleine conscience.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex items-start">
            <span className="text-2xl mr-3">🌱</span>
            <div>
              <h3 className="font-semibold text-lg mb-2">Simplicité et Praticité</h3>
              <p className="text-gray-700">
                Nous nous occupons de la planification des repas, des courses et de la cuisine afin que vous puissiez vous concentrer sur vos objectifs sans tracas.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <span className="text-2xl mr-3">🌍</span>
            <div>
              <h3 className="font-semibold text-lg mb-2">Durabilité</h3>
              <p className="text-gray-700">
                Nous utilisons des emballages respectueux de l'environnement et nous approvisionnons localement autant que possible pour réduire notre empreinte écologique.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-md mb-12">
        <h2 className="text-2xl font-bold mb-4">Notre Engagement envers la Qualité</h2>
        <p className="mb-4">
          Chez Fitnest.ma, nous nous engageons à fournir des repas de la plus haute qualité préparés avec des ingrédients frais d'origine locale. Nos chefs professionnels préparent chaque repas avec soin, garantissant à la fois valeur nutritionnelle et goût délicieux.
        </p>
        <p>
          Tous les repas sont préparés dans notre cuisine ultramoderne, en suivant des protocoles stricts de sécurité alimentaire. Nous utilisons des emballages respectueux de l'environnement pour minimiser notre empreinte écologique.
        </p>
      </div>

      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Prêt à Commencer Votre Parcours Santé ?</h2>
        <p className="max-w-2xl mx-auto mb-6 text-gray-700">
          Rejoignez-nous dans notre mission de rendre une alimentation saine simple, agréable et faisant partie de la vie quotidienne. Faites le premier pas vers un mode de vie plus sain aujourd'hui.
        </p>
        <a
          href="/meal-plans"
          className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          Découvrez Nos Meal Plans
        </a>
      </div>
    </div>
  )
}
