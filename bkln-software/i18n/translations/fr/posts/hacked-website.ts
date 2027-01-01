import type { PostText } from '../../../content'

export const post: PostText = {
  title: 'Votre site web a-t-il été piraté ? Comment le savoir et que faire le premier jour',
  excerpt: 'Un site infecté fonctionne souvent comme d’habitude, et son propriétaire est le dernier à l’apprendre. Cinq signes à vérifier aujourd’hui sans savoir programmer, et que faire, dans l’ordre, si vous trouvez quelque chose.',
  content: `## Si cela vous arrive en ce moment

1. **N’effacez rien.** Ce que vous effacez emporte les indices sur la façon dont ils sont entrés.
2. **Appelez votre hébergeur**, l’entreprise chez qui votre site est stocké, et demandez-lui de le fermer de son côté.
3. **N’entrez pas dans le tableau de bord** pour l’instant. Certains de ces programmes se mettent au travail chaque fois que quelqu’un l’ouvre.

Allez ensuite à [Que faire le premier jour, dans l’ordre](#que-faire-le-premier-jour-dans-l-ordre), plus bas. Le reste peut attendre.

## Le propriétaire est souvent le dernier à l’apprendre

Presque personne n’entre dans un site pour le casser. Un site qui fonctionne et qui a bonne réputation sur Google vaut bien plus qu’un site en panne : il sert à vendre de faux médicaments, à piéger vos visiteurs ou à voler leurs mots de passe. C’est pourquoi celui qui entre fait tout pour passer inaperçu. Beaucoup de ces programmes se cachent quand c’est un administrateur qui regarde, et ne se montrent qu’aux inconnus.

Deux exemples de 2026 :

- En mars, l’entreprise de sécurité Rapid7 a compté [plus de 250 sites ordinaires](https://www.rapid7.com/blog/post/tr-malicious-websites-wordpress-compromise-advances-global-stealer-operation/) qui montraient à leurs visiteurs un faux « prouvez que vous êtes humain ». Il leur demandait d’appuyer sur quelques touches, et ces touches installaient un programme qui vole les mots de passe.
- En octobre, Monarx a trouvé sur [plus de mille serveurs](https://www.monarx.com/press-news/master-guardian-pharma-spam-network-hiding-as-a-security-plugin) des plugins qui disaient protéger le site et faisaient le contraire : ils publiaient des pages de fausses pharmacies et les cachaient au propriétaire.

Personne n’a choisi ces entreprises. Ce sont des programmes qui parcourent internet en essayant des portes, et ils entrent là où ils en trouvent une ouverte.

## Cinq signes à vérifier aujourd’hui

Commencez par l’extérieur, sans entrer dans le tableau de bord.

1. **Google connaît des pages que vous n’avez pas écrites.** Tapez \`site:\` dans le moteur de recherche suivi, sans espace, de l’adresse de votre site : \`site:votreentreprise.com\`. Si vous voyez des médicaments, des casinos ou des textes dans une autre langue, quelqu’un publie en votre nom.
2. **Un client vous raconte quelque chose d’étrange.** Un avis qui lui demande d’appuyer sur des touches, une page qui s’ouvre toute seule, un antivirus qui proteste. Croyez-le, même si vous ne le voyez pas. Une vraie vérification ne vous demande jamais d’appuyer sur la touche Windows.
3. **Google ou votre hébergeur vous a prévenu.** Ce peut être un écran rouge avant votre site, un e-mail de l’hébergeur ou un message dans [Search Console](https://search.google.com/search-console?hl=fr), l’outil gratuit de Google pour les propriétaires de sites, sous « Problèmes de sécurité ».
4. **Vos e-mails arrivent dans les spams, ou on vous retourne des messages que vous n’avez pas envoyés.** Quelqu’un envoie peut-être des e-mails depuis votre site. Il se peut aussi qu’on imite seulement votre adresse : demandez à votre hébergeur de vérifier.
5. **Il y a des administrateurs ou des plugins que personne ne reconnaît.** Celui-ci se vérifie de l’intérieur : gardez-le pour la fin, et seulement si les quatre autres n’ont rien donné. Méfiez-vous aussi de ceux qui portent un nom de sécurité.

Pour regarder sans ouvrir le site, il existe deux outils gratuits : [Sucuri SiteCheck](https://sitecheck.sucuri.net/) et le [rapport de navigation sécurisée de Google](https://transparencyreport.google.com/safe-browsing/search?hl=fr). S’ils trouvent quelque chose, croyez-les. S’ils ne trouvent rien, ce n’est pas une garantie, car ils ne voient que ce qui se voit de l’extérieur.

## Que faire le premier jour, dans l’ordre

L’ordre compte plus que la vitesse.

1. **Fermer.** Votre hébergeur peut afficher un avis de maintenance à la place du site. Ainsi, personne d’autre ne court de risque pendant que vous le réparez.
2. **Garder une copie.** Avant de toucher à quoi que ce soit, copiez le site entier tel qu’il est, avec une étiquette qui dit qu’il est infecté, et demandez les journaux d’accès. Demandez-les aujourd’hui : beaucoup d’hébergeurs les effacent au bout de quelques jours.
3. **Prévenir.** Votre équipe, pour que personne n’entre de son côté. Et vos clients, s’ils ont pu voir quelque chose : ce qui s’est passé, qui est concerné et ce que chacun doit faire. Sans désigner de coupable, et sans promettre ce que vous ne pouvez pas vérifier.
4. **Tout nettoyer en même temps.** Beaucoup de ces programmes ont plusieurs pièces qui se réinstallent les unes les autres. Si vous n’enlevez que celle que vous voyez, elle revient. Si vous avez une copie d’avant l’intrusion, restaurez celle-là et mettez-la à jour avant d’ouvrir.
5. **Changer les mots de passe**, après le nettoyage et depuis un ordinateur que vous savez sain. D’abord celui de la messagerie, car c’est elle qui permet de récupérer tous les autres.
6. **Ouvrir et surveiller.** Pendant une semaine, regardez chaque jour les administrateurs, les plugins et ce que Google montre de vous.

Si vous ne l’avez jamais fait, les étapes 2 et 4 sont pour quelqu’un qui sait. Créez-lui un compte à part et supprimez-le quand il a terminé. Le vôtre ne se prête pas.

En Guinée équatoriale, entrer sans autorisation dans un système informatique est un délit (article 25 de la loi 7/2024). Si vous décidez de porter plainte, la copie et les journaux de l’étape 2 seront vos preuves.

## Trois erreurs qui aggravent les choses

- **Effacer le site entier.** C’est irréversible, et vous ne saurez jamais par où ils sont entrés.
- **Changer seulement le mot de passe.** Si le programme est encore dedans, le nouveau ne le gêne pas.
- **Ne rien dire.** Quelqu’un qui a visité votre site a peut-être un ordinateur infecté sans le savoir.

## Pour que cela ne se reproduise pas

On entre presque toujours dans un petit site par un mot de passe volé, un plugin qui n’est pas à jour, un formulaire mal fait ou une ancienne adresse dont personne ne se souvient. Des habitudes peu coûteuses ferment ces portes :

- **Un compte par personne**, avec la vérification en deux étapes, et plus aucun compte pour ceux qui sont partis.
- **Des mises à jour automatiques** et seulement les plugins que vous utilisez. Jamais de copies « gratuites » de plugins payants.
- **Une copie hors du serveur**, et vérifier au moins une fois qu’on peut la restaurer.
- **Dix minutes par mois** pour refaire le tour des cinq signes.

## Test rapide

1. Savez-vous combien de personnes peuvent entrer dans le tableau de bord de votre site ?
2. Savez-vous quand il a été mis à jour pour la dernière fois ?
3. Avez-vous une copie gardée hors du serveur ?
4. Savez-vous qui vous appelleriez ce soir s’il se passait quelque chose ?

Si vous avez répondu non à deux questions ou plus, mieux vaut le faire vérifier avant d’en avoir besoin.

## Comment nous le faisons chez BKLN

Nous vérifions des sites, y compris ceux que nous n’avons pas faits, et nous vous expliquons ce que nous trouvons sans jargon, avec l’urgent en premier. Si le vôtre est déjà infecté, nous le nettoyons et nous vérifions les portes par lesquelles ils ont pu entrer. Tout est dans [Cybersécurité pour les entreprises](/servicios/ciberseguridad-para-negocios).

Et si vous préférez apprendre à le faire vous-même, notre livre [Cybersécurité depuis zéro](/cursos/ciberseguridad-desde-cero) est gratuit. Il est en espagnol. Quatre de ses douze modules portent sur votre site, avec un exercice pour en nettoyer un infecté sans aucun risque.`,
  author: {
    name: 'BKLN Software',
    avatar: '',
    bio: 'L’équipe de développement de BKLN Software & Systems.',
  },
  tags: ['Cybersécurité', 'Sécurité web', 'WordPress', 'Petites entreprises', 'Guinée équatoriale'],
}
