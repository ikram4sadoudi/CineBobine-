// fichier qui definit les modeles de donnees utilises dans toute lapp

// interface Media qui represente un film ou une serie venant de lAPI TMDB
// les champs avec ? sont optionnels
export interface Media {

  id: number;         // identifiant unique du film ou serie
  title?: string;     // titre utilise pour les films
  name?: string;      // nom utilise pour les series
  poster_path: string; // chemin de limage du poster
  overview: string;   // description ou synopsis
  media_type?: 'movie' | 'tv' | 'person'; // type du contenu
}

// interface WatchItem qui etend Media en ajoutant un statut de visionnage
// on utilise extends pour heriter de tous les champs de Media
export interface WatchItem extends Media {
  
  // le statut peut avoir seulement trois valeurs possibles
  status: 'vu' | 'en_cours' | 'non_vu';
}