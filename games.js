// Zentrale Spieldaten. Cover liegen im Ordner images/.
const GAMES = [
  {
    "id": "01",
    "name": "Baldur's Gate 3",
    "genre": "Rollenspiel",
    "year": 2023,
    "description": "Dungeons & Dragons als Videospiel: Entscheidungen, Würfelglück und 202 Stunden Wahnsinn.",
    "hours": 202,
    "progress": 91,
    "date": "26.12.2025",
    "rarity": 0.8,
    "difficulty": 7,
    "trophies": [
      2,
      4,
      47
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/baldurs-gate-3/",
        "source": "Metacritic",
        "score": 96
      },
      {
        "url": "https://opencritic.com/game/9136/b/reviews?sort=score-low&page=6",
        "source": "OpenCritic",
        "score": 96
      },
      {
        "url": "https://www.ign.com/articles/baldurs-gate-3-review",
        "source": "IGN",
        "score": 10
      }
    ],
    "cover": "images/01.jpg",
    "souls": false
  },
  {
    "id": "02",
    "name": "Elden Ring",
    "genre": "Soulslike / Open World",
    "year": 2022,
    "description": "Die Zwischenlande: FromSoftwares offenes Meisterwerk.",
    "hours": 89,
    "progress": 100,
    "date": "01.07.2022",
    "rarity": 10.9,
    "difficulty": 7,
    "trophies": [
      3,
      14,
      24
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/elden-ring/",
        "source": "Metacritic",
        "score": 96
      },
      {
        "url": "https://opencritic.com/game/12090/elden-ring/charts",
        "source": "OpenCritic",
        "score": 95
      },
      {
        "url": "https://www.ign.com/articles/elden-ring-review",
        "source": "IGN",
        "score": 10
      }
    ],
    "cover": "images/02.jpg",
    "souls": true
  },
  {
    "id": "03",
    "name": "Hades II",
    "genre": "Roguelike",
    "year": 2025,
    "description": "Als Melinoë gegen Chronos – jeder Tod bringt dich der Rache näher.",
    "hours": 72,
    "progress": 100,
    "date": "27.04.2026",
    "rarity": 9.4,
    "difficulty": 7,
    "trophies": [
      2,
      11,
      36
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/hades-ii/critic-reviews/?platform=playstation-5",
        "source": "Metacritic",
        "score": 94
      },
      {
        "url": "https://opencritic.com/game/16683/hades-ii/charts",
        "source": "OpenCritic",
        "score": 94
      },
      {
        "url": "https://kraken.ignimgs.com/games/hades-ii",
        "source": "IGN",
        "score": 10
      }
    ],
    "cover": "images/03.jpg",
    "souls": false
  },
  {
    "id": "04",
    "name": "God of War Ragnarök",
    "genre": "Action-Adventure",
    "year": 2022,
    "description": "Kratos und Atreus stellen sich Ragnarök und Odin.",
    "hours": 67,
    "progress": 84,
    "date": "01.12.2022",
    "rarity": 7.7,
    "difficulty": 6,
    "trophies": [
      4,
      15,
      16
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/god-of-war-ragnarok/?platform=playstation-5",
        "source": "Metacritic",
        "score": 94
      },
      {
        "url": "https://opencritic.com/game/12919/god-of-war-ragnar-k/charts",
        "source": "OpenCritic",
        "score": 92
      },
      {
        "url": "https://kraken-stg.ignimgs.com/games/god-of-war-ragnarok",
        "source": "IGN",
        "score": 10
      }
    ],
    "cover": "images/04.jpg",
    "souls": false
  },
  {
    "id": "05",
    "name": "The Witcher 3: Wild Hunt",
    "genre": "Open-World-RPG",
    "year": 2015,
    "description": "Geralt sucht Ciri – für viele das beste Rollenspiel aller Zeiten.",
    "hours": 113,
    "progress": 100,
    "date": "10.06.2025",
    "rarity": 1.1,
    "difficulty": 6,
    "trophies": [
      2,
      8,
      68
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/the-witcher-3-wild-hunt-complete-edition/critic-reviews/?platform=playstation-5",
        "source": "Metacritic",
        "score": 94
      },
      {
        "url": "https://opencritic.com/game/463/the-witcher-3-wild-hunt/charts",
        "source": "OpenCritic",
        "score": 93
      },
      {
        "url": "http://www.ign.com/articles/2015/05/12/the-witcher-3-the-wild-hunt-review",
        "source": "IGN",
        "score": 9.3
      }
    ],
    "cover": "images/05.jpg",
    "souls": false
  },
  {
    "id": "06",
    "name": "Astro Bot",
    "genre": "3D-Plattformer",
    "year": 2024,
    "description": "PlayStations Liebesbrief an sich selbst – charmant, kreativ, perfekt.",
    "hours": 21,
    "progress": 100,
    "date": "08.01.2026",
    "rarity": 12.2,
    "difficulty": 4,
    "trophies": [
      2,
      19,
      41
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/astro-bot/critic-reviews/?platform=playstation-5",
        "source": "Metacritic",
        "score": 94
      },
      {
        "url": "https://opencritic.com/game/17118/astro-bot/charts",
        "source": "OpenCritic",
        "score": 94
      },
      {
        "url": "https://www.gamespot.com/articles/astro-bot-is-the-best-reviewed-game-of-the-year-so-far/1100-6526323/",
        "source": "IGN",
        "score": 9
      }
    ],
    "cover": "images/06.jpg",
    "souls": false
  },
  {
    "id": "07",
    "name": "Hades",
    "genre": "Roguelike",
    "year": 2020,
    "description": "Zagreus flieht aus der Unterwelt – Supergiants Meisterwerk.",
    "hours": 67,
    "progress": 100,
    "date": "31.01.2026",
    "rarity": 6.1,
    "difficulty": 7,
    "trophies": [
      2,
      7,
      40
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/hades/critic-reviews/?platform=playstation-5",
        "source": "Metacritic",
        "score": 93
      },
      {
        "url": "https://opencritic.com/game/10181/hades/reviews?page=8&order=asc",
        "source": "OpenCritic",
        "score": 94
      },
      {
        "url": "https://www.ign.com/articles/hades-review",
        "source": "IGN",
        "score": 9
      }
    ],
    "cover": "images/07.jpg",
    "souls": false
  },
  {
    "id": "08",
    "name": "Minecraft: PlayStation 5 Edition",
    "genre": "Sandbox",
    "year": 2024,
    "description": "Blöcke, Bauen, Überleben – die PS5-Version des größten Spiels der Welt.",
    "hours": 101,
    "progress": 95,
    "date": "13.08.2026",
    "rarity": 0.8,
    "difficulty": 4,
    "trophies": [
      13,
      35,
      82
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/minecraft/critic-reviews/?platform=playstation-4",
        "source": "Metacritic",
        "score": 89
      },
      {
        "url": "https://opencritic.com/game/194/minecraft/reviews?sort=score-high",
        "source": "OpenCritic",
        "score": 90
      },
      {
        "url": "http://www.ign.com/articles/2014/09/06/minecraft-ps4-and-xbox-one-review",
        "source": "IGN",
        "score": 9.7
      }
    ],
    "cover": "images/08.jpg",
    "souls": false
  },
  {
    "id": "09",
    "name": "Sekiro: Shadows Die Twice",
    "genre": "Soulslike",
    "year": 2019,
    "description": "FromSoftwares Parier-Meisterwerk: Zögern ist Niederlage.",
    "hours": 61,
    "progress": 100,
    "date": "24.02.2025",
    "rarity": 10.7,
    "difficulty": 8,
    "trophies": [
      4,
      11,
      18
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/sekiro-shadows-die-twice/",
        "source": "Metacritic",
        "score": 90
      },
      {
        "url": "https://opencritic.com/game/6630/sekiro-shadows-die-twice/charts",
        "source": "OpenCritic",
        "score": 90
      },
      {
        "url": "https://kraken.ignimgs.com/games/sekiro-shadows-die-twice",
        "source": "IGN",
        "score": 9.5
      }
    ],
    "cover": "images/09.jpg",
    "souls": true
  },
  {
    "id": "10",
    "name": "Clair Obscur: Expedition 33",
    "genre": "Rollenspiel",
    "year": 2025,
    "description": "Rundenbasierte Kämpfe mit Echtzeit-Paraden in einer malerischen Welt.",
    "hours": 68,
    "progress": 100,
    "date": "14.05.2025",
    "rarity": 9.3,
    "difficulty": 6,
    "trophies": [
      2,
      5,
      48
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/clair-obscur-expedition-33/critic-reviews/",
        "source": "Metacritic",
        "score": 92
      },
      {
        "url": "https://opencritic.com/game/18026/18026",
        "source": "OpenCritic",
        "score": 92
      },
      {
        "url": "https://www.ign.com/articles/clair-obscur-expedition-33-review",
        "source": "IGN",
        "score": 9
      }
    ],
    "cover": "images/10.jpg",
    "souls": false
  },
  {
    "id": "11",
    "name": "Bloodborne",
    "genre": "Soulslike",
    "year": 2015,
    "description": "Yharnam, die Nacht der Jagd und kosmisches Grauen.",
    "hours": 48,
    "progress": 100,
    "date": "28.11.2024",
    "rarity": 6.9,
    "difficulty": 8,
    "trophies": [
      7,
      8,
      24
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/bloodborne/?platform=playstation-4",
        "source": "Metacritic",
        "score": 92
      },
      {
        "url": "https://opencritic.com/game/76/-/reviews",
        "source": "OpenCritic",
        "score": 91
      },
      {
        "url": "https://kraken.ignimgs.com/games/bloodborne",
        "source": "IGN",
        "score": 9.1
      }
    ],
    "cover": "images/11.jpg",
    "souls": true
  },
  {
    "id": "12",
    "name": "Demon's Souls",
    "genre": "Soulslike",
    "year": 2020,
    "description": "Das Remake des Ur-Soulslikes – Boletaria in PS5-Pracht.",
    "hours": 127,
    "progress": 100,
    "date": "28.12.2021",
    "rarity": 3.2,
    "difficulty": 7,
    "trophies": [
      5,
      9,
      22
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/demons-souls/",
        "source": "Metacritic",
        "score": 92
      },
      {
        "url": "https://opencritic.com/game/10255/demons-souls-2020-/charts",
        "source": "OpenCritic",
        "score": 92
      },
      {
        "url": "https://openweb-ign.cdn.zephr.com/games/demons-souls/articles",
        "source": "IGN",
        "score": 9
      }
    ],
    "cover": "images/12.jpg",
    "souls": true
  },
  {
    "id": "13",
    "name": "Resident Evil 2",
    "genre": "Survival-Horror",
    "year": 2019,
    "description": "Raccoon City, Leon und Claire und der unaufhaltsame Mr. X.",
    "hours": 55,
    "progress": 100,
    "date": "18.02.2026",
    "rarity": 3.5,
    "difficulty": 6,
    "trophies": [
      4,
      10,
      30
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/resident-evil-2/",
        "source": "Metacritic",
        "score": 91
      },
      {
        "url": "https://opencritic.com/game/6848/resident-evil-2/charts",
        "source": "OpenCritic",
        "score": 92
      },
      {
        "url": "https://openweb-ign.cdn.zephr.com/articles/2019/01/22/resident-evil-2-review",
        "source": "IGN",
        "score": 9
      }
    ],
    "cover": "images/13.jpg",
    "souls": false
  },
  {
    "id": "14",
    "name": "Split Fiction",
    "genre": "Koop-Abenteuer",
    "year": 2025,
    "description": "Zwei Autorinnen, gefangen zwischen Science-Fiction und Fantasy – von den It-Takes-Two-Machern.",
    "hours": 9,
    "progress": 100,
    "date": "24.02.2026",
    "rarity": 2.9,
    "difficulty": 3,
    "trophies": [
      8,
      5,
      7
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/split-fiction/",
        "source": "Metacritic",
        "score": 91
      },
      {
        "url": "https://opencritic.com/game/18192/split-fiction/charts",
        "source": "OpenCritic",
        "score": 91
      },
      {
        "url": "https://openweb-ign.cdn.zephr.com/articles/split-fiction-review",
        "source": "IGN",
        "score": 9
      }
    ],
    "cover": "images/14.jpg",
    "souls": false
  },
  {
    "id": "15",
    "name": "Big Walk",
    "genre": "Koop-Abenteuer",
    "year": 2026,
    "description": "Entspanntes Erkunden und Rätseln zu zweit in einer offenen, bunten Welt.",
    "hours": 16,
    "progress": 100,
    "date": "18.10.2026",
    "rarity": 3.7,
    "difficulty": 3,
    "trophies": [
      10,
      2,
      0
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/big-walk/critic-reviews/?platform=playstation-5",
        "source": "Metacritic",
        "score": 91
      },
      {
        "url": "https://opencritic.com/game/20855/big-walk",
        "source": "OpenCritic",
        "score": 89
      },
      {
        "url": "https://kraken.ignimgs.com/games/big-walk/reviews",
        "source": "IGN",
        "score": 9
      }
    ],
    "cover": "images/15.jpg",
    "souls": false
  },
  {
    "id": "16",
    "name": "It Takes Two",
    "genre": "Koop-Abenteuer",
    "year": 2021,
    "description": "Ein Ehepaar als Puppen in einer riesigen Spielzeugwelt – nur zu zweit spielbar, jede Welt mit neuen Ideen.",
    "hours": 9,
    "progress": 100,
    "date": "22.10.2026",
    "rarity": 1.7,
    "difficulty": 3,
    "trophies": [
      10,
      0,
      10
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/it-takes-two/",
        "source": "Metacritic",
        "score": 88
      },
      {
        "url": "https://opencritic.com/game/10974/-",
        "source": "OpenCritic",
        "score": 88
      },
      {
        "url": "https://www.ign.com/articles/it-takes-two-review",
        "source": "IGN",
        "score": 9
      }
    ],
    "cover": "images/16.jpg",
    "souls": false
  },
  {
    "id": "17",
    "name": "Rocket League",
    "genre": "Sport / Rennspiel",
    "year": 2015,
    "description": "Fußball mit Raketenautos. Klingt absurd, spielt sich genial.",
    "hours": 23,
    "progress": 87,
    "date": "13.09.2025",
    "rarity": 2.5,
    "difficulty": 7,
    "trophies": [
      10,
      20,
      50
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/rocket-league/",
        "source": "Metacritic",
        "score": 85
      },
      {
        "url": "https://opencritic.com/game/1055/-",
        "source": "OpenCritic",
        "score": 87
      },
      {
        "url": "https://openweb-ign.cdn.zephr.com/articles/2017/12/06/rocket-league-review",
        "source": "IGN",
        "score": 9.3
      }
    ],
    "cover": "images/17.jpg",
    "souls": false
  },
  {
    "id": "18",
    "name": "Phantom Blade Zero",
    "genre": "Action-RPG / Soulslike",
    "year": 2026,
    "description": "Rasanter Schwertkampf im düsteren Wuxia-Stil – parieren, ausweichen, gnadenlos zuschlagen.",
    "hours": 57,
    "progress": 100,
    "date": "08.11.2026",
    "rarity": 19.9,
    "difficulty": 7,
    "trophies": [
      3,
      14,
      18
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/phantom-blade-zero/critic-reviews/?platform=playstation-5",
        "source": "Metacritic",
        "score": 85
      },
      {
        "url": "https://opencritic.com/game/19914/phantom-blade-zero",
        "source": "OpenCritic",
        "score": 88
      },
      {
        "url": "https://kraken.ignimgs.com/games/phantom-blade-zero/gameplay",
        "source": "IGN",
        "score": 9
      }
    ],
    "cover": "images/18.jpg",
    "souls": true
  },
  {
    "id": "19",
    "name": "Nioh 2",
    "genre": "Soulslike",
    "year": 2020,
    "description": "Samurai gegen Yokai: knallhartes Kampfsystem mit Stance-Wechsel.",
    "hours": 91,
    "progress": 64,
    "date": "29.09.2025",
    "rarity": 3.7,
    "difficulty": 8,
    "trophies": [
      2,
      5,
      48
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/nioh-2/critic-reviews/?platform=playstation-4",
        "source": "Metacritic",
        "score": 85
      },
      {
        "url": "https://opencritic.com/game/8782/nioh-2/charts",
        "source": "OpenCritic",
        "score": 85
      },
      {
        "url": "https://www.ign.com/articles/nioh-2-review",
        "source": "IGN",
        "score": 9
      }
    ],
    "cover": "images/19.jpg",
    "souls": true
  },
  {
    "id": "20",
    "name": "The Blood of Dawnwalker",
    "genre": "Action-RPG",
    "year": 2026,
    "description": "Vampir-RPG der Witcher-Veteranen: tagsüber Mensch, nachts Jäger.",
    "hours": 51,
    "progress": 100,
    "date": "10.10.2026",
    "rarity": 2,
    "difficulty": 6,
    "trophies": [
      3,
      5,
      38
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/the-blood-of-dawnwalker/critic-reviews/",
        "source": "Metacritic",
        "score": 83
      },
      {
        "url": "https://opencritic.com/game/20499/the-blood-of-dawnwalker/charts",
        "source": "OpenCritic",
        "score": 84
      },
      {
        "url": "https://kraken.ignimgs.com/games/the-blood-of-dawnwalker/reviews",
        "source": "IGN",
        "score": 9
      }
    ],
    "cover": "images/20.jpg",
    "souls": false
  },
  {
    "id": "21",
    "name": "Ghost of Tsushima",
    "genre": "Open-World-Action",
    "year": 2020,
    "description": "Jin Sakai zwischen Samurai-Ehre und Geist-Methoden gegen die Mongolen.",
    "hours": 56,
    "progress": 81,
    "date": "09.03.2025",
    "rarity": 6.9,
    "difficulty": 5,
    "trophies": [
      3,
      10,
      51
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/ghost-of-tsushima/",
        "source": "Metacritic",
        "score": 83
      },
      {
        "url": "https://opencritic.com/game/9592/ghost-of-tsushima/charts",
        "source": "OpenCritic",
        "score": 84
      },
      {
        "url": "https://www.ign.com/articles/ghost-of-tsushima-review",
        "source": "IGN",
        "score": 9
      }
    ],
    "cover": "images/21.jpg",
    "souls": false
  },
  {
    "id": "22",
    "name": "Ghost of Yōtei",
    "genre": "Open-World-Action",
    "year": 2025,
    "description": "Atsus Rachefeldzug rund um den Berg Yōtei, 300 Jahre nach Tsushima.",
    "hours": 56,
    "progress": 63,
    "date": "02.11.2025",
    "rarity": 13.2,
    "difficulty": 5,
    "trophies": [
      2,
      7,
      44
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/ghost-of-yotei/",
        "source": "Metacritic",
        "score": 86
      },
      {
        "url": "https://opencritic.com/game/18449/ghost-of-yotei/reviews?page=6&sort=popularity",
        "source": "OpenCritic",
        "score": 87
      },
      {
        "url": "https://www.ign.com/articles/ghost-of-yotei-review",
        "source": "IGN",
        "score": 8
      }
    ],
    "cover": "images/22.jpg",
    "souls": false
  },
  {
    "id": "23",
    "name": "Pragmata",
    "genre": "Action-Adventure",
    "year": 2026,
    "description": "Capcoms Sci-Fi-Abenteuer mit einem Astronauten und einem Androiden-Mädchen auf dem Mond.",
    "hours": 39,
    "progress": 100,
    "date": "16.05.2026",
    "rarity": 5,
    "difficulty": 5,
    "trophies": [
      5,
      9,
      21
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/pragmata/critic-reviews/",
        "source": "Metacritic",
        "score": 85
      },
      {
        "url": "https://opencritic.com/game/19920/pragmata/reviews",
        "source": "OpenCritic",
        "score": 87
      },
      {
        "url": "https://kraken.ignimgs.com/games/pragmata",
        "source": "IGN",
        "score": 8
      }
    ],
    "cover": "images/23.jpg",
    "souls": false
  },
  {
    "id": "24",
    "name": "Star Wars Jedi: Fallen Order",
    "genre": "Action-Adventure",
    "year": 2019,
    "description": "Cal Kestis überlebt Order 66 und wird zum Jedi.",
    "hours": 33,
    "progress": 100,
    "date": "28.03.2025",
    "rarity": 3.6,
    "difficulty": 5,
    "trophies": [
      3,
      11,
      25
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/star-wars-jedi-fallen-order/",
        "source": "Metacritic",
        "score": 79
      },
      {
        "url": "https://opencritic.com/game/7407/-/reviews?page=3",
        "source": "OpenCritic",
        "score": 82
      },
      {
        "url": "https://www.gamespot.com/articles/star-wars-jedi-fallen-order-review-roundup/1100-6471481/",
        "source": "IGN",
        "score": 9
      }
    ],
    "cover": "images/24.jpg",
    "souls": false
  },
  {
    "id": "25",
    "name": "Horizon Zero Dawn Remastered",
    "genre": "Open-World-Action",
    "year": 2024,
    "description": "Aloy gegen Maschinen-Dinosaurier in der postapokalyptischen Wildnis.",
    "hours": 49,
    "progress": 96,
    "date": "18.12.2024",
    "rarity": 4.1,
    "difficulty": 5,
    "trophies": [
      2,
      10,
      64
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/horizon-zero-dawn-remastered/",
        "source": "Metacritic",
        "score": 85
      },
      {
        "url": "https://opencritic.com/game/17569/horizon-zero-dawn-remastered/charts",
        "source": "OpenCritic",
        "score": 84
      },
      {
        "url": "https://opencritic.com/game/17569/horizon-zero-dawn-remastered/reviews",
        "source": "IGN",
        "score": 8
      }
    ],
    "cover": "images/25.jpg",
    "souls": false
  },
  {
    "id": "26",
    "name": "Mortal Shell II",
    "genre": "Soulslike",
    "year": 2026,
    "description": "Dunkles Soulslike, in dem du in die Hüllen gefallener Krieger schlüpfst.",
    "hours": 56,
    "progress": 100,
    "date": "03.09.2026",
    "rarity": 8.2,
    "difficulty": 7,
    "trophies": [
      1,
      10,
      41
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/mortal-shell-ii/critic-reviews/?platform=playstation-5",
        "source": "Metacritic",
        "score": 84
      },
      {
        "url": "https://opencritic.com/game/20988/mortal-shell-ii/charts",
        "source": "OpenCritic",
        "score": 83
      },
      {
        "url": "https://kraken.ignimgs.com/games/mortal-shell-ii/reviews",
        "source": "IGN",
        "score": 8
      }
    ],
    "cover": "images/26.jpg",
    "souls": true
  },
  {
    "id": "27",
    "name": "Stray",
    "genre": "Adventure",
    "year": 2022,
    "description": "Du bist eine Katze in einer Roboter-Cyberpunk-Stadt. Mehr muss man nicht sagen.",
    "hours": 11,
    "progress": 100,
    "date": "20.11.2025",
    "rarity": 2.5,
    "difficulty": 3,
    "trophies": [
      7,
      9,
      8
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/stray/?platform=playstation-5",
        "source": "Metacritic",
        "score": 83
      },
      {
        "url": "https://opencritic.com/game/13386/stray/charts",
        "source": "OpenCritic",
        "score": 83
      },
      {
        "url": "https://www.ign.com/articles/stray-review",
        "source": "IGN",
        "score": 8
      }
    ],
    "cover": "images/27.jpg",
    "souls": false
  },
  {
    "id": "28",
    "name": "Saros",
    "genre": "Roguelike-Shooter",
    "year": 2026,
    "description": "Von den Returnal-Machern: Bullet-Hell auf einem fremden Planeten, Tod inklusive.",
    "hours": 34,
    "progress": 86,
    "date": "02.08.2026",
    "rarity": 7,
    "difficulty": 7,
    "trophies": [
      2,
      17,
      34
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/saros/",
        "source": "Metacritic",
        "score": 87
      },
      {
        "url": "https://opencritic.com/game/19375/saros",
        "source": "OpenCritic",
        "score": 87
      },
      {
        "url": "https://kraken.ignimgs.com/games/saros/reviews",
        "source": "IGN",
        "score": 7
      }
    ],
    "cover": "images/28.jpg",
    "souls": false
  },
  {
    "id": "29",
    "name": "The Elder Scrolls IV: Oblivion Remastered",
    "genre": "Rollenspiel",
    "year": 2025,
    "description": "Cyrodiil in neuem Glanz – das legendäre Oblivion, modernisiert.",
    "hours": 47,
    "progress": 100,
    "date": "15.10.2025",
    "rarity": 6.6,
    "difficulty": 5,
    "trophies": [
      1,
      14,
      45
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/the-elder-scrolls-iv-oblivion-remastered/critic-reviews/?platform=playstation-5",
        "source": "Metacritic",
        "score": 82
      },
      {
        "url": "https://opencritic.com/game/18437/18437",
        "source": "OpenCritic",
        "score": 81
      },
      {
        "url": "https://www.ign.com/articles/the-elder-scrolls-iv-oblivion-remastered-review",
        "source": "IGN",
        "score": 8
      }
    ],
    "cover": "images/29.jpg",
    "souls": false
  },
  {
    "id": "30",
    "name": "Assassin's Creed Shadows",
    "genre": "Open-World-Action",
    "year": 2025,
    "description": "Feudales Japan: Shinobi Naoe und Samurai Yasuke im Doppelpack.",
    "hours": 61,
    "progress": 78,
    "date": "07.04.2026",
    "rarity": 4.2,
    "difficulty": 4,
    "trophies": [
      1,
      11,
      45
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/assassins-creed-shadows/critic-reviews/?platform=playstation-5",
        "source": "Metacritic",
        "score": 81
      },
      {
        "url": "https://opencritic.com/game/16792/assassins-creed-shadows/charts",
        "source": "OpenCritic",
        "score": 81
      },
      {
        "url": "https://openweb-ign.cdn.zephr.com/articles/assassins-creed-shadows-review",
        "source": "IGN",
        "score": 8
      }
    ],
    "cover": "images/30.jpg",
    "souls": false
  },
  {
    "id": "31",
    "name": "Lies of P",
    "genre": "Soulslike",
    "year": 2023,
    "description": "Pinocchio als Soulslike in der Belle-Époque-Stadt Krat.",
    "hours": 66,
    "progress": 100,
    "date": "24.05.2025",
    "rarity": 6,
    "difficulty": 7,
    "trophies": [
      3,
      15,
      35
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/lies-of-p/",
        "source": "Metacritic",
        "score": 80
      },
      {
        "url": "https://opencritic.com/game/15437/lies-of-p/charts",
        "source": "OpenCritic",
        "score": 82
      },
      {
        "url": "https://www.ign.com/articles/lies-of-p-review",
        "source": "IGN",
        "score": 8
      }
    ],
    "cover": "images/31.jpg",
    "souls": true
  },
  {
    "id": "32",
    "name": "Ghostrunner",
    "genre": "Action-Plattformer",
    "year": 2020,
    "description": "Cyberpunk-Ninja mit einem Treffer Tod – für dich und für die Gegner.",
    "hours": 19,
    "progress": 84,
    "date": "15.11.2025",
    "rarity": 1,
    "difficulty": 7,
    "trophies": [
      4,
      17,
      12
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/ghostrunner/critic-reviews/?platform=playstation-5",
        "source": "Metacritic",
        "score": 80
      },
      {
        "url": "https://opencritic.com/game/10172/ghostrunner/reviews?order=asc&page=4",
        "source": "OpenCritic",
        "score": 81
      },
      {
        "url": "http://www.ign.com/articles/ghostrunner-review?watch",
        "source": "IGN",
        "score": 8
      }
    ],
    "cover": "images/32.jpg",
    "souls": false
  },
  {
    "id": "33",
    "name": "Cyberpunk 2077",
    "genre": "Open-World-RPG",
    "year": 2020,
    "description": "Night City: V, Johnny Silverhand und ein Leben auf der Überholspur.",
    "hours": 104,
    "progress": 100,
    "date": "03.11.2024",
    "rarity": 2.3,
    "difficulty": 5,
    "trophies": [
      1,
      17,
      39
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/cyberpunk-2077/critic-reviews/?platform=playstation-5",
        "source": "Metacritic",
        "score": 75
      },
      {
        "url": "https://opencritic.com/game/8525/cyberpunk-2077/charts",
        "source": "OpenCritic",
        "score": 76
      },
      {
        "url": "https://www.ign.com/articles/cyberpunk-2077-review",
        "source": "IGN",
        "score": 9
      }
    ],
    "cover": "images/33.jpg",
    "souls": false
  },
  {
    "id": "34",
    "name": "A Way Out",
    "genre": "Koop-Abenteuer",
    "year": 2018,
    "description": "Zwei Häftlinge brechen aus – Hazelights erstes reines Koop-Spiel.",
    "hours": 6,
    "progress": 100,
    "date": "02.11.2025",
    "rarity": 3.3,
    "difficulty": 3,
    "trophies": [
      10,
      4,
      0
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/a-way-out/?ftag=MCD-06-10aaa1c",
        "source": "Metacritic",
        "score": 78
      },
      {
        "url": "https://opencritic.com/game/5413/a-way-out/charts",
        "source": "OpenCritic",
        "score": 79
      },
      {
        "url": "https://www.ign.com/articles/2018/03/22/a-way-out-review",
        "source": "IGN",
        "score": 8.3
      }
    ],
    "cover": "images/34.jpg",
    "souls": false
  },
  {
    "id": "35",
    "name": "The First Berserker: Khazan",
    "genre": "Soulslike",
    "year": 2025,
    "description": "Khazans Rache im Dungeon-Fighter-Universum – hart und stylisch.",
    "hours": 68,
    "progress": 100,
    "date": "23.04.2025",
    "rarity": 11,
    "difficulty": 8,
    "trophies": [
      1,
      8,
      48
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/the-first-berserker-khazan/critic-reviews/?platform=playstation-5",
        "source": "Metacritic",
        "score": 78
      },
      {
        "url": "https://opencritic.com/game/17884/the-first-berserker-khazan/reviews?page=5",
        "source": "OpenCritic",
        "score": 81
      },
      {
        "url": "https://kraken-stg.ignimgs.com/games/the-first-berserker-khazan",
        "source": "IGN",
        "score": 8
      }
    ],
    "cover": "images/35.jpg",
    "souls": true
  },
  {
    "id": "36",
    "name": "Black Myth: Wukong",
    "genre": "Action-RPG",
    "year": 2024,
    "description": "Der Affenkönig Sun Wukong kämpft sich durch die chinesische Mythologie.",
    "hours": 80,
    "progress": 100,
    "date": "31.08.2024",
    "rarity": 6,
    "difficulty": 7,
    "trophies": [
      4,
      9,
      22
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/black-myth-wukong/critic-reviews/?platform=playstation-5",
        "source": "Metacritic",
        "score": 76
      },
      {
        "url": "https://opencritic.com/game/17160/black-myth-wukong/charts",
        "source": "OpenCritic",
        "score": 82
      },
      {
        "url": "https://kraken-rc.ignimgs.com/articles/black-myth-wukong-review-pc",
        "source": "IGN",
        "score": 8
      }
    ],
    "cover": "images/36.jpg",
    "souls": false
  },
  {
    "id": "37",
    "name": "Dragon Ball: Sparking! Zero",
    "genre": "Kampfspiel",
    "year": 2024,
    "description": "Budokai Tenkaichi ist zurück: über 180 Kämpfer, Arenen fliegen auseinander.",
    "hours": 34,
    "progress": 100,
    "date": "11.11.2025",
    "rarity": 2.1,
    "difficulty": 6,
    "trophies": [
      2,
      11,
      36
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/dragon-ball-sparking-zero/",
        "source": "Metacritic",
        "score": 81
      },
      {
        "url": "https://opencritic.com/game/17414/dragon-ball-sparking-zero/charts",
        "source": "OpenCritic",
        "score": 82
      },
      {
        "url": "https://www.ign.com/articles/dragon-ball-sparking-zero-review",
        "source": "IGN",
        "score": 7
      }
    ],
    "cover": "images/37.jpg",
    "souls": false
  },
  {
    "id": "38",
    "name": "Wuchang: Fallen Feathers",
    "genre": "Soulslike",
    "year": 2025,
    "description": "Dunkles Soulslike im Ming-China, heimgesucht von einer Feder-Seuche.",
    "hours": 44,
    "progress": 100,
    "date": "16.08.2025",
    "rarity": 3.9,
    "difficulty": 7,
    "trophies": [
      4,
      11,
      24
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/wuchang-fallen-feathers/",
        "source": "Metacritic",
        "score": 74
      },
      {
        "url": "https://opencritic.com/game/18943/wuchang-fallen-feathers/charts",
        "source": "OpenCritic",
        "score": 76
      },
      {
        "url": "https://www.ign.com/articles/wuchang-fallen-feathers-review",
        "source": "IGN",
        "score": 8
      }
    ],
    "cover": "images/38.jpg",
    "souls": true
  },
  {
    "id": "39",
    "name": "Elden Ring Nightreign",
    "genre": "Koop-Soulslike",
    "year": 2025,
    "description": "Elden Ring als Koop-Roguelike: drei Spieler, drei Nächte, ein Boss.",
    "hours": 96,
    "progress": 100,
    "date": "24.06.2025",
    "rarity": 18,
    "difficulty": 8,
    "trophies": [
      3,
      16,
      17
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/elden-ring-nightreign/",
        "source": "Metacritic",
        "score": 77
      },
      {
        "url": "https://opencritic.com/game/18502/elden-ring-nightreign/charts",
        "source": "OpenCritic",
        "score": 80
      },
      {
        "url": "https://www.ign.com/articles/elden-ring-nightreign-review",
        "source": "IGN",
        "score": 7
      }
    ],
    "cover": "images/39.jpg",
    "souls": true
  },
  {
    "id": "40",
    "name": "Beast of Reincarnation",
    "genre": "Action-RPG",
    "year": 2026,
    "description": "Postapokalyptisches Japan, ein Mädchen und ihr Wolf gegen die Korruption.",
    "hours": 43,
    "progress": 100,
    "date": "12.08.2026",
    "rarity": 6.5,
    "difficulty": 6,
    "trophies": [
      2,
      11,
      32
    ],
    "scores": [
      {
        "url": "https://www.metacritic.com/game/beast-of-reincarnation/",
        "source": "Metacritic",
        "score": 71
      },
      {
        "url": "https://opencritic.com/game/20099/beast-of-reincarnation/reviews",
        "source": "OpenCritic",
        "score": 72
      },
      {
        "url": "https://kraken.ignimgs.com/games/beast-of-reincarnation",
        "source": "IGN",
        "score": 6
      }
    ],
    "cover": "images/40.jpg",
    "souls": false
  }
];
if (typeof module !== 'undefined') module.exports = GAMES;
