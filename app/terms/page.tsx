import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Conditions d'Utilisation | Fitnest",
  description:
    "Lisez les conditions d'utilisation des services Fitnest, incluant la livraison de repas, les abonnements et l'utilisation du site web.",
}

export default function TermsPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-6 text-center">Conditions d'Utilisation</h1>

      <div className="max-w-4xl mx-auto prose prose-lg">
        <p className="text-gray-500 mb-8 text-center">Dernière mise à jour : 6 mai 2023</p>

        <section className="mb-8">
          <h2>1. Introduction</h2>
          <p>
            Bienvenue sur Fitnest. Ces Conditions d'Utilisation régissent votre utilisation de notre site web, application mobile et services. En accédant ou en utilisant Fitnest, vous acceptez d'être lié par ces Conditions. Si vous n'êtes pas d'accord avec une partie de ces conditions, vous ne pouvez pas accéder à nos services.
          </p>
        </section>

        <section className="mb-8">
          <h2>2. Définitions</h2>
          <p>
            <strong>"Service"</strong> désigne le service de préparation et de livraison de repas fourni par Fitnest.
          </p>
          <p>
            <strong>"Utilisateur"</strong> désigne la personne qui accède ou utilise le Service, que ce soit en tant qu'utilisateur enregistré ou invité.
          </p>
          <p>
            <strong>"Abonnement"</strong> désigne le service de meal plan récurrent proposé par Fitnest.
          </p>
        </section>

        <section className="mb-8">
          <h2>3. Inscription de Compte</h2>
          <p>
            Pour utiliser certaines fonctionnalités de notre Service, il se peut que vous deviez créer un compte. Vous acceptez de fournir des informations exactes, actuelles et complètes lors du processus d'inscription et de mettre à jour ces informations pour qu'elles restent exactes, actuelles et complètes.
          </p>
          <p>
            Vous êtes responsable de la protection du mot de passe que vous utilisez pour accéder au Service et de toute activité ou action effectuée avec votre mot de passe. Nous vous encourageons à utiliser un mot de passe fort (combinant lettres majuscules et minuscules, chiffres et symboles) pour votre compte.
          </p>
        </section>

        <section className="mb-8">
          <h2>4. Abonnements et Commandes</h2>
          <p>En vous abonnant à nos meal plans, vous acceptez les conditions suivantes :</p>
          <ul>
            <li>
              Les frais d'abonnement seront facturés automatiquement selon le plan que vous sélectionnez (hebdomadaire, bihebdomadaire ou mensuel).
            </li>
            <li>
              Vous pouvez modifier ou annuler votre abonnement à tout moment via les paramètres de votre compte ou en contactant notre service client au moins 48 heures avant votre prochaine livraison prévue.
            </li>
            <li>
              Les modifications de votre abonnement, y compris l'adresse de livraison, les préférences de repas ou le calendrier de livraison, doivent être effectuées au moins 48 heures avant votre livraison prévue.
            </li>
            <li>Nous nous réservons le droit d'ajuster les prix de nos abonnements avec un préavis raisonnable aux abonnés.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>5. Livraison</h2>
          <p>
            Fitnest livrera les repas à l'adresse fournie par l'Utilisateur lors du processus de commande. En utilisant notre Service, vous acceptez ce qui suit :
          </p>
          <ul>
            <li>Vous fournirez des informations de livraison exactes, y compris l'adresse et les coordonnées.</li>
            <li>
              Vous ou une personne autorisée par vous serez disponible pour recevoir la livraison pendant la plage horaire de livraison spécifiée.
            </li>
            <li>
              Si personne n'est disponible pour recevoir la livraison, nous laisserons le colis à la porte s'il est sécuritaire de le faire, ou suivrons vos instructions de livraison si elles sont fournies.
            </li>
            <li>Fitnest n'est pas responsable du vol, des dommages ou de la détérioration après que la livraison ait été effectuée.</li>
            <li>
              Les heures de livraison sont des estimations et peuvent varier en fonction du trafic, des conditions météorologiques ou d'autres circonstances imprévues.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>6. Sécurité Alimentaire et Allergies</h2>
          <p>
            Bien que nous prenions toutes les précautions raisonnables pour assurer la sécurité et la qualité de nos repas, nous ne pouvons pas garantir que nos repas sont exempts d'allergènes. Les utilisateurs souffrant d'allergies sévères doivent être conscients que nos repas sont préparés dans une cuisine qui traite des allergènes courants, y compris mais sans s'y limiter, les noix, le gluten, les produits laitiers, les œufs, le soja et les fruits de mer.
          </p>
          <p>En utilisant notre Service, vous reconnaissez que :</p>
          <ul>
            <li>Vous êtes responsable de vérifier la liste des ingrédients de chaque repas.</li>
            <li>
              Vous réfrigérerez les repas rapidement après la livraison et les consommerez avant la date de péremption indiquée sur l'emballage.
            </li>
            <li>
              Fitnest n'est pas responsable de toute réaction indésirable ou problème de santé résultant de la consommation de nos repas.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>7. Paiement et Remboursements</h2>
          <p>
            En utilisant notre Service, vous acceptez de payer tous les frais aux prix indiqués pour vos repas et livraison sélectionnés. Le paiement doit être effectué en utilisant l'un de nos modes de paiement acceptés. Si nous ne pouvons pas débiter votre mode de paiement, nous nous réservons le droit d'annuler votre commande ou abonnement.
          </p>
          <p>Politique de Remboursement :</p>
          <ul>
            <li>
              Si vous n'êtes pas satisfait de votre repas pour quelque raison que ce soit, veuillez contacter notre service client dans les 24 heures suivant la livraison.
            </li>
            <li>Des remboursements ou crédits peuvent être accordés à notre discrétion en fonction de la nature de la réclamation.</li>
            <li>
              Aucun remboursement ne sera accordé pour les repas qui ont été consommés ou pour les réclamations reçues plus de 24 heures après la livraison.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>8. Propriété Intellectuelle</h2>
          <p>
            Le Service et son contenu, ses fonctionnalités et ses fonctionnalités originaux sont et resteront la propriété exclusive de Fitnest et de ses concédants de licence. Le Service est protégé par les lois sur le droit d'auteur, les marques de commerce et autres lois du Maroc et des pays étrangers.
          </p>
          <p>
            Nos marques de commerce et notre présentation commerciale ne peuvent pas être utilisées en relation avec un produit ou service sans le consentement écrit préalable de Fitnest.
          </p>
        </section>

        <section className="mb-8">
          <h2>9. Limitation de Responsabilité</h2>
          <p>
            En aucun cas Fitnest, ni ses administrateurs, employés, partenaires, agents, fournisseurs ou affiliés, ne seront responsables de tout dommage indirect, accessoire, spécial, consécutif ou punitif, y compris sans limitation, la perte de profits, de données, d'utilisation, de clientèle ou d'autres pertes intangibles, résultant de :
          </p>
          <ul>
            <li>Votre accès ou utilisation ou incapacité d'accéder ou d'utiliser le Service ;</li>
            <li>Toute conduite ou contenu de tiers sur le Service ;</li>
            <li>Tout contenu obtenu du Service ; et</li>
            <li>L'accès, l'utilisation ou la modification non autorisés de vos transmissions ou contenus.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>10. Modifications des Conditions</h2>
          <p>
            Nous nous réservons le droit, à notre seule discrétion, de modifier ou de remplacer ces Conditions à tout moment. Si une révision est importante, nous essaierons de fournir un préavis d'au moins 30 jours avant que les nouvelles conditions ne prennent effet. Ce qui constitue un changement important sera déterminé à notre seule discrétion.
          </p>
          <p>
            En continuant d'accéder ou d'utiliser notre Service après que ces révisions deviennent effectives, vous acceptez d'être lié par les conditions révisées. Si vous n'acceptez pas les nouvelles conditions, veuillez cesser d'utiliser le Service.
          </p>
        </section>

        <section className="mb-8">
          <h2>11. Nous Contacter</h2>
          <p>Si vous avez des questions concernant ces Conditions, veuillez nous contacter à :</p>
          <p>
            Email : contact@fitnest.ma
            <br />
            Téléphone : +212 522 123 456
            <br />
            Adresse : 123 Nutrition St, Casablanca, Maroc
          </p>
        </section>
      </div>
    </main>
  )
}
