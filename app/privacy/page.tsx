import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Politique de Confidentialité | Fitnest",
  description: "Découvrez comment Fitnest collecte, utilise et protège vos informations personnelles.",
}

export default function PrivacyPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-6 text-center">Politique de Confidentialité</h1>

      <div className="max-w-4xl mx-auto prose prose-lg">
        <p className="text-gray-500 mb-8 text-center">Dernière mise à jour : 6 mai 2023</p>

        <section className="mb-8">
          <h2>1. Introduction</h2>
          <p>
            Chez Fitnest, nous respectons votre vie privée et nous nous engageons à protéger vos données personnelles. Cette Politique de Confidentialité explique comment nous collectons, utilisons, divulguons et protégeons vos informations lorsque vous visitez notre site web, utilisez notre application mobile ou utilisez nos services de livraison de repas.
          </p>
          <p>
            Veuillez lire attentivement cette Politique de Confidentialité. Si vous n'acceptez pas les termes de cette Politique de Confidentialité, veuillez ne pas accéder à nos services.
          </p>
        </section>

        <section className="mb-8">
          <h2>2. Informations que Nous Collectons</h2>
          <p>Nous collectons plusieurs types d'informations auprès des utilisateurs de nos services, notamment :</p>
          <h3>2.1 Informations Personnelles</h3>
          <p>
            Les informations personnelles sont des données qui peuvent être utilisées pour vous identifier directement ou indirectement. Nous pouvons collecter les informations personnelles suivantes :
          </p>
          <ul>
            <li>Informations de contact (telles que nom, adresse e-mail, numéro de téléphone et adresse de livraison)</li>
            <li>Identifiants de compte (tels que nom d'utilisateur et mot de passe)</li>
            <li>Informations de paiement (telles que détails de carte de crédit, adresse de facturation)</li>
            <li>Préférences et restrictions alimentaires</li>
            <li>Objectifs de santé et de fitness</li>
            <li>Historique de commandes et préférences</li>
          </ul>

          <h3>2.2 Informations Non Personnelles</h3>
          <p>Nous collectons également des informations non personnelles qui ne vous identifient pas directement, notamment :</p>
          <ul>
            <li>Informations sur l'appareil (telles que adresse IP, type de navigateur, type d'appareil)</li>
            <li>Données d'utilisation (telles que pages visitées, temps passé sur les pages, liens cliqués)</li>
            <li>Données de localisation (avec votre consentement)</li>
            <li>Cookies et technologies de suivi similaires</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>3. Comment Nous Collectons les Informations</h2>
          <p>Nous collectons des informations par diverses méthodes, notamment :</p>
          <ul>
            <li>Interactions directes (lorsque vous créez un compte, passez une commande ou nous contactez)</li>
            <li>Technologies automatisées (cookies, journaux de serveur et autres technologies de suivi)</li>
            <li>
              Sources tierces (processeurs de paiement, plateformes de médias sociaux si vous choisissez de lier vos comptes)
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>4. Comment Nous Utilisons Vos Informations</h2>
          <p>Nous utilisons les informations que nous collectons à diverses fins, notamment :</p>
          <ul>
            <li>Pour fournir et maintenir nos services</li>
            <li>Pour traiter et exécuter vos commandes</li>
            <li>Pour gérer votre compte et votre abonnement</li>
            <li>Pour personnaliser votre expérience et offrir des recommandations de repas sur mesure</li>
            <li>Pour communiquer avec vous au sujet de vos commandes, de votre compte ou des demandes de service client</li>
            <li>Pour vous envoyer des communications marketing (avec votre consentement)</li>
            <li>Pour améliorer notre site web, nos produits et nos services</li>
            <li>Pour protéger nos droits, notre propriété ou notre sécurité</li>
            <li>Pour nous conformer aux obligations légales</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>5. Divulgation de Vos Informations</h2>
          <p>Nous pouvons partager vos informations personnelles avec :</p>
          <ul>
            <li>Prestataires de services (tels que processeurs de paiement, partenaires de livraison et fournisseurs de services informatiques)</li>
            <li>Partenaires commerciaux (avec votre consentement)</li>
            <li>Autorités légales (lorsque requis par la loi ou pour protéger nos droits)</li>
            <li>En cas de fusion, acquisition ou vente d'actifs (auquel cas nous vous en informerons)</li>
          </ul>
          <p>Nous ne vendons pas vos informations personnelles à des tiers.</p>
        </section>

        <section className="mb-8">
          <h2>6. Sécurité des Données</h2>
          <p>
            Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos informations personnelles contre l'accès, la modification, la divulgation ou la destruction non autorisés. Cependant, aucune méthode de transmission sur Internet ou de stockage électronique n'est sécurisée à 100 %, et nous ne pouvons garantir une sécurité absolue.
          </p>
          <p>Nous vous encourageons à utiliser un mot de passe fort et à garder les informations de votre compte confidentielles.</p>
        </section>

        <section className="mb-8">
          <h2>7. Vos Droits</h2>
          <p>Selon votre localisation, vous pouvez avoir certains droits concernant vos informations personnelles, notamment :</p>
          <ul>
            <li>Le droit d'accéder à vos informations personnelles</li>
            <li>Le droit de corriger les informations inexactes ou incomplètes</li>
            <li>Le droit de supprimer vos informations personnelles</li>
            <li>Le droit de restreindre ou de s'opposer au traitement</li>
            <li>Le droit à la portabilité des données</li>
            <li>Le droit de retirer votre consentement</li>
          </ul>
          <p>Pour exercer ces droits, veuillez nous contacter en utilisant les informations fournies dans la section "Nous Contacter".</p>
        </section>

        <section className="mb-8">
          <h2>8. Cookies et Technologies de Suivi</h2>
          <p>
            Nous utilisons des cookies et des technologies de suivi similaires pour collecter des informations sur vos activités de navigation et pour mémoriser vos préférences. Vous pouvez configurer votre navigateur pour refuser tous les cookies ou pour indiquer quand un cookie est envoyé. Cependant, si vous n'acceptez pas les cookies, vous ne pourrez peut-être pas utiliser certaines parties de notre Service.
          </p>
        </section>

        <section className="mb-8">
          <h2>9. Confidentialité des Enfants</h2>
          <p>
            Notre Service n'est pas destiné aux personnes de moins de 18 ans. Nous ne collectons pas sciemment d'informations personnelles auprès d'enfants de moins de 18 ans. Si vous êtes un parent ou un tuteur et que vous savez que votre enfant nous a fourni des informations personnelles, veuillez nous contacter afin que nous puissions prendre les mesures nécessaires.
          </p>
        </section>

        <section className="mb-8">
          <h2>10. Modifications de Cette Politique de Confidentialité</h2>
          <p>
            Nous pouvons mettre à jour notre Politique de Confidentialité de temps en temps. Nous vous informerons de tout changement en publiant la nouvelle Politique de Confidentialité sur cette page et en mettant à jour la date de "Dernière mise à jour". Il vous est conseillé de consulter périodiquement cette Politique de Confidentialité pour tout changement.
          </p>
        </section>

        <section className="mb-8">
          <h2>11. Nous Contacter</h2>
          <p>Si vous avez des questions concernant cette Politique de Confidentialité, veuillez nous contacter à :</p>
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
