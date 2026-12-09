import type { PostText } from '../../../content'

export const post: PostText = {
  title: 'Supabase en production : ce que personne ne vous dit',
  excerpt: 'Nous utilisons Supabase dans plusieurs projets en service. Voici ce que nous avons appris : un RLS bien fait, Realtime sans fuites de mémoire, plusieurs modes de connexion pour une seule session et les vraies limites de l’offre gratuite.',
  content: `## Pourquoi nous utilisons Supabase

Chez BKLN, nous utilisons Supabase sur plusieurs projets différents : le système de gestion d’un cabinet d’avocats, BrookAI (notre assistant IA), Pasa (notre billetterie avec QR), BKLN Marketplace et les formulaires de ce site. Ce n’est pas un choix au hasard : c’est l’outil qui équilibre le mieux productivité, contrôle et coût pour le type de projets que nous construisons.

Mais Supabase a des subtilités que la documentation ne couvre pas toujours. Voici ce que nous avons appris.

## Row Level Security : faites-le bien dès le départ

Le RLS est la fonctionnalité qui déroute le plus les équipes venant de Firebase. Dans Firebase, le contrôle d’accès se trouve dans des règles de sécurité séparées du schéma. Dans Supabase, il vit directement dans PostgreSQL.

En développement, la tentation est de désactiver le RLS pour aller plus vite. **Ne le faites pas.** Il est bien plus difficile de l’ajouter après coup que de le concevoir dès le départ.

Le modèle que nous utilisons dans tous nos projets :

\`\`\`sql
-- Activer le RLS sur toutes les tables utilisateur
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Les utilisateurs ne voient que leurs propres messages
CREATE POLICY "utilisateurs_voient_leurs_messages"
ON messages FOR SELECT
TO authenticated
USING (
  (SELECT auth.uid()) = sender_id OR
  (SELECT auth.uid()) = receiver_id
);

-- Seul l'expéditeur peut insérer
CREATE POLICY "utilisateurs_inserent_leurs_messages"
ON messages FOR INSERT
TO authenticated
WITH CHECK ((SELECT auth.uid()) = sender_id);
\`\`\`

Deux détails font toute la différence. \`TO authenticated\` évite même d’évaluer la politique pour les visiteurs non connectés. Et écrire \`(SELECT auth.uid())\` au lieu de \`auth.uid()\` tout court permet à PostgreSQL de calculer l’utilisateur une seule fois par requête, et non une fois par ligne : sur de grandes tables, l’écart de vitesse est énorme. Le conseiller de performance du tableau de bord Supabase vous prévient si vous l’oubliez.

L’erreur la plus courante : oublier que le RLS s’applique aussi aux abonnements Realtime. Si vous avez une politique SELECT restrictive, votre canal Realtime ne recevra que les changements que cette politique autorise. C’est bien pour la sécurité, mais cela peut prêter à confusion si on ne le sait pas.

## Realtime sans fuites de mémoire

Supabase Realtime est puissant mais demande de gérer les abonnements à la main. Si vous ouvrez des canaux sans les fermer, vous accumulez des connexions qui consomment des ressources côté client et côté serveur.

En JavaScript pur (sans hooks React pour faire le nettoyage automatiquement), voici le modèle que nous suivons :

\`\`\`javascript
let activeChannel = null

function sAbonnerAConversation(conversationId) {
  // Nettoyer le canal précédent s'il existe
  if (activeChannel) {
    supabase.removeChannel(activeChannel)
    activeChannel = null
  }

  activeChannel = supabase
    .channel(\`conv:\${conversationId}\`)
    .on('postgres_changes', {
      event: 'INSERT',
      schema: 'public',
      table: 'messages',
      filter: \`conversation_id=eq.\${conversationId}\`
    }, gererNouveauMessage)
    .subscribe()
}

// En quittant la vue
function nettoyer() {
  if (activeChannel) {
    supabase.removeChannel(activeChannel)
    activeChannel = null
  }
}
\`\`\`

La règle : pour chaque \`channel()\` que vous ouvrez, il vous faut un \`removeChannel()\` quand vous n’en avez plus besoin.

## Plusieurs modes de connexion, une seule session

Supabase Auth prend en charge e-mail et mot de passe, lien magique, OAuth (Google, GitHub, etc.) et code par SMS. L’astuce, c’est qu’ils partagent tous la même session : vous n’avez pas à gérer plusieurs systèmes d’authentification.

Ce que vous devez gérer, en revanche : le parcours d’accueil après la première connexion. Avec OAuth, l’utilisateur arrive avec un e-mail mais sans les données de profil dont vous avez besoin. Le modèle que nous utilisons est un trigger PostgreSQL :

\`\`\`sql
CREATE OR REPLACE FUNCTION public.creer_profil_utilisateur()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profils (id, email, cree_le)
  VALUES (NEW.id, NEW.email, NOW())
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

CREATE TRIGGER a_la_creation_utilisateur
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.creer_profil_utilisateur();
\`\`\`

Ainsi, quelle que soit la méthode de connexion, l’utilisateur a son profil dès le premier instant.

Attention à \`SET search_path = ''\`. Une fonction \`SECURITY DEFINER\` s’exécute avec les droits de celui qui l’a créée, pas avec ceux de l’utilisateur. Si vous ne fixez pas le chemin de recherche, quelqu’un pourrait la tromper en créant une table du même nom dans un autre schéma. Avec un chemin vide, chaque table s’écrit avec son schéma (\`public.profils\`) et aucune confusion n’est possible. Le conseiller de sécurité de Supabase signale les fonctions qui ne le font pas.

## Les vraies limites de l’offre gratuite

L’offre gratuite de Supabase est généreuse pour le développement et les petits projets, mais elle a des limites qu’il vaut mieux connaître avant de lancer. Voici celles de décembre 2026 :

- **500 Mo de base de données par projet.** Suffisant pour commencer ; trop juste si vous stockez des fichiers ou des journaux dans la base.
- **5 Go de transfert par mois**, base de données et fichiers confondus, pour toute l’organisation. C’est la limite la plus facile à atteindre si vous servez des images depuis Supabase Storage.
- **50 000 utilisateurs actifs par mois.** Rarement un problème au début.
- **Deux projets actifs au maximum.**
- **Les projets sont mis en pause après une semaine d’inactivité.** Ça, c’est vraiment gênant en développement.

Pour des projets en production avec un vrai trafic, l’offre Pro (à partir de 25 $ par mois) est le bon choix : les projets ne sont plus mis en pause et le transfert passe à 250 Go. Mais pour une première version, l’offre gratuite va bien plus loin qu’il n’y paraît. Supabase modifie ses limites de temps en temps : vérifiez sa [page de tarifs](https://supabase.com/pricing) avant de décider.

## Notre bilan après plusieurs projets

Supabase est la meilleure option que nous connaissions pour les projets où l’on veut une vraie base PostgreSQL (avec toutes ses capacités : fonctions, triggers, index, recherche plein texte) sans gérer d’infrastructure.

La courbe d’apprentissage du RLS est réelle, mais elle en vaut la peine. Une fois compris, il vous donne sur qui accède à quoi un niveau de contrôle que Firebase n’offre tout simplement pas.

L’utiliserions-nous pour un projet de plusieurs millions d’utilisateurs ? Cela dépendrait du cas. Pour les projets que nous construisons (applications métier, plateformes de niche, systèmes de gestion), c’est exactement l’outil qu’il nous faut.`,
  author: {
    name: 'BKLN Software',
    avatar: '',
    bio: 'L’équipe de développement de BKLN Software & Systems.',
  },
  tags: ['Supabase', 'PostgreSQL', 'RLS', 'Realtime', 'Auth'],
}
