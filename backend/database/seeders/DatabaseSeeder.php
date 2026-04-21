<?php

namespace Database\Seeders;

use App\Models\Lecon;
use App\Models\Membre;
use App\Models\Tournoi;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder {
    public function run(): void {
        // Admin
        $admin = User::create([
            'name'     => 'Admin',
            'email'    => 'admin@echecs.ma',
            'password' => Hash::make('admin123'),
            'role'     => 'admin',
        ]);

        // Joueurs
        $joueurs = [
            ['name' => 'Youssef Alami',  'email' => 'youssef@echecs.ma', 'elo' => 1850, 'niveau' => 'Expert',         'ville' => 'Casablanca'],
            ['name' => 'Sara Benali',    'email' => 'sara@echecs.ma',    'elo' => 1620, 'niveau' => 'Avancé',         'ville' => 'Rabat'],
            ['name' => 'Karim Tazi',     'email' => 'karim@echecs.ma',   'elo' => 1480, 'niveau' => 'Intermédiaire',  'ville' => 'Fès'],
            ['name' => 'Nadia Chraibi',  'email' => 'nadia@echecs.ma',   'elo' => 1390, 'niveau' => 'Intermédiaire',  'ville' => 'Marrakech'],
            ['name' => 'Omar Fassi',     'email' => 'omar@echecs.ma',    'elo' => 1250, 'niveau' => 'Débutant',       'ville' => 'Tanger'],
            ['name' => 'Leila Mansouri', 'email' => 'leila@echecs.ma',   'elo' => 1710, 'niveau' => 'Expert',         'ville' => 'Casablanca'],
        ];

        $membres = [];
        foreach ($joueurs as $j) {
            $user = User::create([
                'name'     => $j['name'],
                'email'    => $j['email'],
                'password' => Hash::make('123456'),
                'role'     => 'joueur',
            ]);
            $membres[] = Membre::create([
                'user_id' => $user->id,
                'elo'     => $j['elo'],
                'niveau'  => $j['niveau'],
                'ville'   => $j['ville'],
            ]);
        }

        // Tournois
        $t1 = Tournoi::create([
            'nom'              => 'Championnat National 2025',
            'date_debut'       => '2025-05-10',
            'date_fin'         => '2025-05-15',
            'lieu'             => 'Casablanca',
            'description'      => 'Tournoi annuel national ouvert à tous les membres.',
            'statut'           => 'À venir',
            'max_participants' => 32,
        ]);

        $t2 = Tournoi::create([
            'nom'              => 'Coupe du Ramadan',
            'date_debut'       => '2025-03-01',
            'date_fin'         => '2025-03-05',
            'lieu'             => 'Rabat',
            'description'      => 'Tournoi spécial Ramadan avec système suisse.',
            'statut'           => 'Terminé',
            'max_participants' => 16,
        ]);

        // Participations
        $t2->membres()->attach([$membres[0]->id, $membres[1]->id, $membres[2]->id]);

        // Matchs pour le tournoi terminé (avec calcul ELO)
        $match1 = \App\Models\MatchEchecs::create([
            'tournoi_id'      => $t2->id,
            'joueur_blanc_id' => $membres[0]->id,
            'joueur_noir_id'  => $membres[1]->id,
            'resultat'        => '1-0',
            'ronde'           => 1,
            'date_match'      => '2025-03-02',
        ]);
        $match1->appliquerElo();

        $match2 = \App\Models\MatchEchecs::create([
            'tournoi_id'      => $t2->id,
            'joueur_blanc_id' => $membres[2]->id,
            'joueur_noir_id'  => $membres[0]->id,
            'resultat'        => '½-½',
            'ronde'           => 2,
            'date_match'      => '2025-03-03',
        ]);
        $match2->appliquerElo();

        // Leçons
        Lecon::create([
            'titre'     => 'Les bases des ouvertures',
            'niveau'    => 'Débutant',
            'categorie' => 'Ouverture',
            'auteur_id' => $admin->id,
            'contenu'   => "Les ouvertures aux échecs sont cruciales pour contrôler le centre.\n\n**Principes fondamentaux :**\n1. Contrôlez le centre avec vos pions\n2. Développez vos cavaliers et fous\n3. Roquez tôt pour mettre votre roi en sécurité",
        ]);

        Lecon::create([
            'titre'     => 'Tactiques : La fourchette',
            'niveau'    => 'Intermédiaire',
            'categorie' => 'Tactique',
            'auteur_id' => $admin->id,
            'contenu'   => "La fourchette est une tactique où une pièce attaque simultanément deux pièces adverses.\n\n**Types de fourchettes :**\n- Fourchette de cavalier\n- Fourchette de pion\n- Fourchette de dame",
        ]);
    }
}
