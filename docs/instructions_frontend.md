# Contexte projet : Xwétô (app mobile + web de gestion locative)
 
Stack : Expo (React Native) + TypeScript STRICT, React Navigation v6, TanStack Query v5,
Zustand, React Hook Form + Zod, NativeWind v4 (Tailwind 3.4), Axios.
Backend : FastAPI (contrat OpenAPI, types générés dans src/shared/api/schema.d.ts).
 
## Règles d'architecture (obligatoires)
- Feature-First : src/features/<domaine>/{api,components,hooks,schemas,screens}.
- Une feature importe depuis src/shared/ (alias @/), JAMAIS depuis une autre feature.
- Alias @/* = ./src/*. Pas de chemins relatifs profonds.
- Composants UI réutilisables dans src/shared/components/ui (Button, Input, Card).
- Typage strict : pas de `any`. Props typées. Types API importés depuis @/shared/api/types
  (alias de components['schemas'][...] du fichier généré).
- Écrans exportés en export nommé (ex. export function LoginScreen), typés avec
  NativeStackScreenProps<AuthStackParamList, 'Login'>. Routes typées dans
  src/app/navigation/types.ts.
 
## État et données
- Données serveur -> TanStack Query (hooks dans features/<x>/hooks, appels dans features/<x>/api,
  query keys centralisées par feature). Syntaxe v5 : isPending, objet unique en argument.
- État local appareil (tokens, contexte actif, préférences UI) -> Zustand. Ne jamais copier
  des données serveur dans Zustand.
- Client HTTP : `api` de @/shared/api/client (Axios, intercepteurs et refresh de token déjà gérés).
  Ne pas recréer d'instance Axios.
- Session : useSessionStore (accessToken, refreshToken, status). La navigation bascule
  automatiquement selon status : ne pas utiliser navigate() pour login/logout.
- Formulaires : React Hook Form + Zod (schéma dans features/<x>/schemas).
 
## Règles métier à respecter
- Aucun rôle fixe "bailleur/locataire" sur le compte : le rôle est contextuel
  (rattachement à une entité). Ne jamais coder un rôle en dur sur l'utilisateur.
- Mode hors-ligne prioritaire : ne jamais déconnecter l'utilisateur sur une erreur réseau ;
  prévoir des états d'erreur/attente clairs.
- Les vérifications de sécurité sont côté backend ; l'UI ne fait que masquer/afficher.
 
## Style (NativeWind, PAS de StyleSheet ni de styles inline sauf exception)
- Utiliser className. Thème clair/sombre géré par variables CSS (global.css), donc pas de
  dark: sauf cas particulier.
- Couleurs (tailwind.config.js) :
  - Fonds : bg-app-bg (écran), bg-app-card (cartes), bg-app-tint (zones teintées #A1ECF4),
    bg-app-btn (bouton principal, #005A71 en clair)
  - Textes : text-content-main, text-content-muted, text-content-accent (#005A71),
    text-content-on-btn (texte sur bouton principal)
  - Bordures : border-line
  - Marque, couleurs fixes : brand-primary (#96E1E9), brand-accent (#AB5563),
    brand-dark (#111827), brand-deep (#005A71), brand-tint (#A1ECF4)
  - Effets : .liquid-card (clair), .glass-card (sombre), shadow-liquid-soft, shadow-glass-glow
  - Rayons : rounded-xl (16), rounded-2xl (24), rounded-3xl (32)
- Polices : chaque graisse est une police distincte. Titres : font-sora, font-sora-medium,
  font-sora-semibold, font-sora-bold. Corps : font-inter, font-inter-medium,
  font-inter-semibold, font-inter-bold.
  NE JAMAIS utiliser font-bold / font-semibold avec ces polices.
- ActivityIndicator, icônes : la couleur passe par la prop `color`, pas par className.
- Pas de localStorage direct : le stockage passe par les abstractions existantes
  (expo-secure-store via tokenStorage pour les tokens).