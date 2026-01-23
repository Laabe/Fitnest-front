import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "FAQ - Fitnest.ma",
  description: "Questions fréquemment posées sur le service de livraison de repas Fitnest.ma",
}

export default function FAQPage() {
  const faqs = [
    {
      question: "Comment fonctionne la livraison de repas ?",
      answer:
        "Nous préparons des repas frais et sains et les livrons à votre porte selon le calendrier que vous avez choisi. Vous pouvez personnaliser votre meal plan en fonction de vos préférences alimentaires et de vos objectifs fitness.",
    },
    {
      question: "Dans quelles zones livrez-vous ?",
      answer:
        "Nous livrons actuellement dans tout le Maroc, y compris les grandes villes comme Casablanca, Rabat, Marrakech et Fès. Les délais de livraison peuvent varier selon l'emplacement.",
    },
    {
      question: "Puis-je personnaliser mes repas ?",
      answer:
        "Oui ! Vous pouvez choisir parmi différents meal plans, y compris perte de poids, prise de masse, keto et nutrition équilibrée. Vous pouvez également spécifier vos restrictions et préférences alimentaires.",
    },
    {
      question: "Les repas sont-ils frais ?",
      answer:
        "Tous les repas sont préparés frais quotidiennement avec des ingrédients de haute qualité. Nous utilisons un emballage approprié pour maintenir la fraîcheur pendant la livraison.",
    },
    {
      question: "Puis-je suspendre ou annuler mon abonnement ?",
      answer:
        "Oui, vous pouvez suspendre ou annuler votre abonnement à tout moment via votre tableau de bord. Les modifications prennent effet à partir du prochain cycle de livraison.",
    },
    {
      question: "Quels modes de paiement acceptez-vous ?",
      answer:
        "Actuellement, nous acceptons le paiement en espèces à la livraison. Nous travaillons à l'ajout d'options de paiement par carte de crédit et mobile prochainement.",
    },
    {
      question: "Que faire si je ne suis pas satisfait de mon repas ?",
      answer:
        "La satisfaction client est notre priorité. Si vous n'êtes pas satisfait d'un repas, veuillez contacter notre équipe de support et nous arrangerons cela.",
    },
    {
      question: "Comment puis-je suivre ma commande ?",
      answer:
        "Vous pouvez suivre vos commandes via votre tableau de bord. Vous recevrez également des notifications par email concernant les mises à jour du statut de votre commande.",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">Questions Fréquemment Posées</h1>
        <p className="text-gray-600 text-center mb-12">
          Trouvez des réponses aux questions courantes sur notre service de livraison de repas
        </p>

        <div className="space-y-8">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{faq.question}</h3>
              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <h2 className="text-2xl font-semibold mb-4">Vous avez encore des questions ?</h2>
          <p className="text-gray-600 mb-6">Vous ne trouvez pas ce que vous cherchez ? Notre équipe de support est là pour vous aider.</p>
          <a
            href="/contact"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
          >
            Contacter le Support
          </a>
        </div>
      </div>
    </div>
  )
}
