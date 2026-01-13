// EFEFLIX - Film Veritabanı
const movies = {
    korku: [
        {
            id: 1,
            title: "Scream 7",
            image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcS5lixA-lwf1Dv-kAASQBuzI63xC0yeE2OXH1VlyCHMXg_ie73afJSmp76SzZOo",
            year: "2026",
            rating: "18+",
            duration: "1 sa 52 dk",
            match: "95% Eşleşme",
            description: "Yeni bir Ghostface katili ortaya çıktığında, Sidney Prescott ve ekibi tekrar harekete geçer. Korku türünün efsane serisi yeni nesille buluşuyor.",
            cast: "Neve Campbell, Courteney Cox, Isabel May, Jasmin Savoy Brown, Mason Gooding",
            genres: "Korku, Gerilim, Gizem",
            releaseYear: 2026
        },
        {
            id: 2,
            title: "Sessiz Gece Kanlı Gece",
            image: "https://www.hdfilmcehennemi.ws/images/list/cover/silent-night-deadly-night.webp",
            year: "2024",
            rating: "18+",
            duration: "1 sa 45 dk",
            match: "88% Eşleşme",
            description: "Noel gecesi sakin bir kasabada gizemli kayıplar başlar. Gerçeğin ardındaki şok edici sırlar ortaya çıkınca hiçbir şey eskisi gibi olmayacak.",
            cast: "Bilinmiyor",
            genres: "Korku, Gerilim",
            releaseYear: 2024
        },
        {
            id: 3,
            title: "Chucky'nin Laneti",
            image: "https://media.themoviedb.org/t/p/w500_and_h282_face/h9pt74NuKn0z5L3RPv3VbCzxGcS.jpg",
            year: "2023",
            rating: "18+",
            duration: "1 sa 38 dk",
            match: "82% Eşleşme",
            description: "Efsanevi katil bebek Chucky, yeni bir ailenin hayatına girer ve başlayan korku hiç bitmeyecek gibidir.",
            cast: "Brad Dourif (ses), Zackary Arthur",
            genres: "Korku, Gerilim",
            releaseYear: 2023
        },
        {
            id: 5,
            title: "Baskın",
            image: "https://www.hdfilmcehennemi.ws/images/list/cover/baskin.webp",
            year: "2015",
            rating: "18+",
            duration: "1 sa 37 dk",
            match: "85% Eşleşme",
            description: "Türk korku sinemasının kült filmi. Polis ekibi terk edilmiş bir binada dehşet verici bir ritüelin ortasında kalır.",
            cast: "Mehmet Cerrahoglu, Görkem Kasal, Ergun Kuyucu",
            genres: "Korku, Aksiyon, Gerilim",
            releaseYear: 2015
        }
    ],
    aksiyon: [
        {
            id: 10,
            title: "John Wick: Chapter 4",
            image: "https://www.hdfilmcehennemi.ws/images/list/cover/john-wick-chapter-4.webp",
            year: "2023",
            rating: "18+",
            duration: "2 sa 49 dk",
            match: "96% Eşleşme",
            description: "John Wick, High Table'ı yenmenin bir yolunu bulur. Ancak özgürlüğe giden yol zorlu düşmanlarla doludur.",
            cast: "Keanu Reeves, Donnie Yen, Bill Skarsgård, Laurence Fishburne",
            genres: "Aksiyon, Suç, Gerilim",
            releaseYear: 2023
        },
        {
            id: 11,
            title: "Yenilmezler: Son Oyun",
            image: "https://www.hdfilmcehennemi.ws/images/list/cover/5-yenilmezler-son-oyun-full-hd-film-izle.webp",
            year: "2019",
            rating: "13+",
            duration: "3 sa 1 dk",
            match: "98% Eşleşme",
            description: "Thanos'un yıkımının ardından kalan Yenilmezler, sevdiklerini geri getirmek için son bir kez bir araya gelir.",
            cast: "Robert Downey Jr., Chris Evans, Mark Ruffalo, Chris Hemsworth, Scarlett Johansson",
            genres: "Aksiyon, Macera, Bilim Kurgu",
            releaseYear: 2019
        },
        {
            id: 12,
            title: "Yenilmezler Sonsuzluk Savaşı Bölüm 1",
            image: "https://www.hdfilmcehennemi.ws/images/list/cover/yenilmezler-sonsuzluk-savasi-bolum-1-film-izle.webp",
            year: "2018",
            rating: "13+",
            duration: "2 sa 29 dk",
            match: "97% Eşleşme",
            description: "Güçlü kötü Thanos, tüm Sonsuzluk Taşlarını toplamaya başladığında, Yenilmezler son bir savaş için bir araya gelir.",
            cast: "Robert Downey Jr., Chris Hemsworth, Mark Ruffalo, Chris Evans, Scarlett Johansson, Josh Brolin",
            genres: "Aksiyon, Macera, Bilim Kurgu",
            releaseYear: 2018
        },
        {
            id: 13,
            title: "Batman: Kara Şövalye",
            image: "https://www.hdfilmcehennemi.ws/images/list/cover/batman-kara-sovalye-hd-film-izle.webp",
            year: "2008",
            rating: "13+",
            duration: "2 sa 32 dk",
            match: "99% Eşleşme",
            description: "Joker adlı kaotik bir suçlu Gotham'ı terörize ettiğinde, Batman en büyük psikolojik ve fiziksel testlerinden birini yaşar.",
            cast: "Christian Bale, Heath Ledger, Aaron Eckhart, Michael Caine, Maggie Gyllenhaal",
            genres: "Aksiyon, Suç, Drama",
            releaseYear: 2008
        },
        {
            id: 14,
            title: "The Matrix",
            image: "https://picsum.photos/300/450?random=14",
            year: "1999",
            rating: "16+",
            duration: "2 sa 16 dk",
            match: "98% Eşleşme",
            description: "Bir bilgisayar korsanı, gerçekliğin aslında bir simülasyon olduğunu öğrenir ve insanlığı kurtarmak için savaşa katılır.",
            cast: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss, Hugo Weaving",
            genres: "Aksiyon, Bilim Kurgu",
            releaseYear: 1999
        },
        {
            id: 15,
            title: "Örümcek Adam: Eve Dönüş Yok",
            image: "https://picsum.photos/300/450?random=15",
            year: "2021",
            rating: "13+",
            duration: "2 sa 28 dk",
            match: "96% Eşleşme",
            description: "Peter Parker'ın kimliği açığa çıkınca Doctor Strange'den yardım ister. Ancak büyü ters gider ve çoklu evren açılır.",
            cast: "Tom Holland, Zendaya, Benedict Cumberbatch, Jacob Batalon",
            genres: "Aksiyon, Macera, Bilim Kurgu",
            releaseYear: 2021
        },
        {
            id: 16,
            title: "Karayip Korsanları: Siyah İnci'nin Laneti",
            image: "https://picsum.photos/300/450?random=16",
            year: "2003",
            rating: "13+",
            duration: "2 sa 23 dk",
            match: "94% Eşleşme",
            description: "Kaptan Jack Sparrow ve kovboy Will Turner, lanetli bir hazineyi ve Black Pearl gemisini geri almak için maceraya atılır.",
            cast: "Johnny Depp, Geoffrey Rush, Orlando Bloom, Keira Knightley",
            genres: "Aksiyon, Macera, Fantastik",
            releaseYear: 2003
        },
        {
            id: 17,
            title: "Terminator 1: Yok Edici",
            image: "https://picsum.photos/300/450?random=17",
            year: "1984",
            rating: "16+",
            duration: "1 sa 47 dk",
            match: "92% Eşleşme",
            description: "Gelecekten gelen öldürücü bir robot, insanlığın liderinin annesini öldürmek için 1984'e gönderilir.",
            cast: "Arnold Schwarzenegger, Linda Hamilton, Michael Biehn",
            genres: "Aksiyon, Bilim Kurgu",
            releaseYear: 1984
        },
        {
            id: 18,
            title: "Deadpool 1",
            image: "https://picsum.photos/300/450?random=18",
            year: "2016",
            rating: "18+",
            duration: "1 sa 48 dk",
            match: "93% Eşleşme",
            description: "Wade Wilson, deneysel bir tedavinin ardından iyileşme gücü kazanır ve Deadpool olarak intikam peşine düşer.",
            cast: "Ryan Reynolds, Morena Baccarin, Ed Skrein, T.J. Miller",
            genres: "Aksiyon, Komedi, Macera",
            releaseYear: 2016
        },
        {
            id: 19,
            title: "Deadpool 2: Super Duper Cut",
            image: "https://picsum.photos/300/450?random=19",
            year: "2018",
            rating: "18+",
            duration: "2 sa 14 dk",
            match: "91% Eşleşme",
            description: "Deadpool, genç bir mutantı zaman yolcusu Cable'dan korumak için kendi süper kahraman takımını kurar.",
            cast: "Ryan Reynolds, Josh Brolin, Morena Baccarin, Julian Dennison, Zazie Beetz",
            genres: "Aksiyon, Komedi, Macera",
            releaseYear: 2018
        },
        {
            id: 20,
            title: "Kaptan Marvel",
            image: "https://picsum.photos/300/450?random=20",
            year: "2019",
            rating: "13+",
            duration: "2 sa 3 dk",
            match: "89% Eşleşme",
            description: "Carol Danvers, evrenin en güçlü kahramanlarından biri haline gelir ve Dünya'yı galaktik bir savaşın ortasında savunur.",
            cast: "Brie Larson, Samuel L. Jackson, Ben Mendelsohn, Jude Law",
            genres: "Aksiyon, Macera, Bilim Kurgu",
            releaseYear: 2019
        },
        {
            id: 21,
            title: "Yenilmezler",
            image: "https://picsum.photos/300/450?random=21",
            year: "2012",
            rating: "13+",
            duration: "2 sa 23 dk",
            match: "94% Eşleşme",
            description: "Dünyanın en güçlü kahramanları, gezegeni Loki ve uzaylı ordusundan kurtarmak için bir araya gelir.",
            cast: "Robert Downey Jr., Chris Evans, Mark Ruffalo, Chris Hemsworth, Scarlett Johansson",
            genres: "Aksiyon, Macera, Bilim Kurgu",
            releaseYear: 2012
        },
        {
            id: 22,
            title: "Galaksinin Koruyucuları",
            image: "https://picsum.photos/300/450?random=22",
            year: "2014",
            rating: "13+",
            duration: "2 sa 1 dk",
            match: "92% Eşleşme",
            description: "Uyumsuz bir grup kahraman, galaksiyi yok etmeye çalışan güçlü bir kötüyü durdurmak için bir araya gelir.",
            cast: "Chris Pratt, Zoe Saldana, Dave Bautista, Vin Diesel, Bradley Cooper",
            genres: "Aksiyon, Macera, Komedi",
            releaseYear: 2014
        },
        {
            id: 23,
            title: "Demir Adam",
            image: "https://picsum.photos/300/450?random=23",
            year: "2008",
            rating: "13+",
            duration: "2 sa 6 dk",
            match: "93% Eşleşme",
            description: "Silah tüccarı Tony Stark, ileri teknoloji zırh giyer ve dünyayı kurtarmaya çalışır.",
            cast: "Robert Downey Jr., Gwyneth Paltrow, Jeff Bridges, Terrence Howard",
            genres: "Aksiyon, Bilim Kurgu, Macera",
            releaseYear: 2008
        },
        {
            id: 24,
            title: "Hayalet Avcıları",
            image: "https://picsum.photos/300/450?random=24",
            year: "2016",
            rating: "13+",
            duration: "1 sa 57 dk",
            match: "78% Eşleşme",
            description: "Dört kadın bilim insanı, New York'u hayaletlerden kurtarmak için Ghostbusters takımını kurar.",
            cast: "Melissa McCarthy, Kristen Wiig, Kate McKinnon, Leslie Jones",
            genres: "Aksiyon, Komedi, Fantastik",
            releaseYear: 2016
        },
        {
            id: 25,
            title: "Ip Man: Efsane Doğuyor",
            image: "https://picsum.photos/300/450?random=25",
            year: "2010",
            rating: "13+",
            duration: "1 sa 46 dk",
            match: "90% Eşleşme",
            description: "Wing Chun ustası Ip Man'ın hayatı, Japon işgali sırasında değişir ve kendi halkını savunmak zorunda kalır.",
            cast: "Donnie Yen, Simon Yam, Lynn Hung",
            genres: "Aksiyon, Drama, Biyografi",
            releaseYear: 2010
        },
        {
            id: 26,
            title: "Karayip Korsanları: Ölü Adamın Sandığı",
            image: "https://picsum.photos/300/450?random=26",
            year: "2006",
            rating: "13+",
            duration: "2 sa 31 dk",
            match: "92% Eşleşme",
            description: "Jack Sparrow, Davy Jones'un sandığını bulmak zorundadır, yoksa ruhunu kaybedecektir.",
            cast: "Johnny Depp, Orlando Bloom, Keira Knightley, Bill Nighy",
            genres: "Aksiyon, Macera, Fantastik",
            releaseYear: 2006
        },
        {
            id: 27,
            title: "John Wick 2",
            image: "https://picsum.photos/300/450?random=27",
            year: "2017",
            rating: "18+",
            duration: "2 sa 2 dk",
            match: "94% Eşleşme",
            description: "John Wick, eski bir borcunu ödemek zorunda kalır ve uluslararası suikastçılar loncasına karşı savaşır.",
            cast: "Keanu Reeves, Riccardo Scamarcio, Ian McShane, Ruby Rose",
            genres: "Aksiyon, Suç, Gerilim",
            releaseYear: 2017
        },
        {
            id: 28,
            title: "Örümcek Adam: Yuvaya Dönüş",
            image: "https://picsum.photos/300/450?random=28",
            year: "2017",
            rating: "13+",
            duration: "2 sa 13 dk",
            match: "91% Eşleşme",
            description: "Genç Peter Parker, Tony Stark'ın mentorluğunda kendini kanıtlamaya çalışırken tehlikeli bir düşmanla karşılaşır.",
            cast: "Tom Holland, Michael Keaton, Robert Downey Jr., Marisa Tomei, Zendaya",
            genres: "Aksiyon, Macera, Bilim Kurgu",
            releaseYear: 2017
        },
        {
            id: 29,
            title: "X-Men 2",
            image: "https://picsum.photos/300/450?random=29",
            year: "2003",
            rating: "13+",
            duration: "2 sa 14 dk",
            match: "89% Eşleşme",
            description: "Mutantlar, kendilerini yok etmeye çalışan bir askeri liderle savaşmak için eski düşmanlarıyla birlik olur.",
            cast: "Patrick Stewart, Hugh Jackman, Ian McKellen, Halle Berry, Famke Janssen",
            genres: "Aksiyon, Bilim Kurgu, Macera",
            releaseYear: 2003
        },
        {
            id: 30,
            title: "Maymunlar Cehennemi: Başlangıç",
            image: "https://picsum.photos/300/450?random=30",
            year: "2011",
            rating: "13+",
            duration: "1 sa 45 dk",
            match: "88% Eşleşme",
            description: "Akıllı maymun Caesar'ın doğuşu ve maymunların ayaklanmasının başlangıcı anlatılır.",
            cast: "James Franco, Andy Serkis, Freida Pinto, John Lithgow",
            genres: "Aksiyon, Bilim Kurgu, Drama",
            releaseYear: 2011
        },
        {
            id: 31,
            title: "Maymunlar Cehennemi: Şafak Vakti",
            image: "https://picsum.photos/300/450?random=31",
            year: "2014",
            rating: "13+",
            duration: "2 sa 10 dk",
            match: "90% Eşleşme",
            description: "İnsanlığın yok olmasının eşiğindeyken, Caesar liderliğindeki maymunlarla insanlar arasında gergin bir barış kurulmaya çalışılır.",
            cast: "Andy Serkis, Jason Clarke, Gary Oldman, Keri Russell",
            genres: "Aksiyon, Bilim Kurgu, Drama",
            releaseYear: 2014
        },
        {
            id: 32,
            title: "Maymunlar Cehennemi: Savaş",
            image: "https://picsum.photos/300/450?random=32",
            year: "2017",
            rating: "13+",
            duration: "2 sa 20 dk",
            match: "91% Eşleşme",
            description: "Caesar, maymunların hayatta kalması için acımasız bir Albay'a karşı nihai savaşa hazırlanır.",
            cast: "Andy Serkis, Woody Harrelson, Steve Zahn, Karin Konoval",
            genres: "Aksiyon, Bilim Kurgu, Drama",
            releaseYear: 2017
        },
        {
            id: 33,
            title: "Hızlı ve Öfkeli",
            image: "https://picsum.photos/300/450?random=33",
            year: "2001",
            rating: "13+",
            duration: "1 sa 46 dk",
            match: "86% Eşleşme",
            description: "Gizli bir polis, Los Angeles sokak yarışçıları dünyasına sızar ve lider Dom Toretto ile arkadaş olur.",
            cast: "Vin Diesel, Paul Walker, Michelle Rodriguez, Jordana Brewster",
            genres: "Aksiyon, Suç, Gerilim",
            releaseYear: 2001
        },
        {
            id: 34,
            title: "Transformers: Başlangıç",
            image: "https://picsum.photos/300/450?random=34",
            year: "2024",
            rating: "13+",
            duration: "1 sa 44 dk",
            match: "87% Eşleşme",
            description: "Optimus Prime ve Megatron'un arkadaşlıktan düşmanlığa dönüşen ilişkisi ve Transformers'ın kökeni keşfedilir.",
            cast: "Chris Hemsworth (ses), Brian Tyree Henry (ses), Scarlett Johansson (ses)",
            genres: "Aksiyon, Animasyon, Bilim Kurgu",
            releaseYear: 2024
        },
        {
            id: 35,
            title: "Kirpi Sonic",
            image: "https://picsum.photos/300/450?random=35",
            year: "2020",
            rating: "7+",
            duration: "1 sa 39 dk",
            match: "84% Eşleşme",
            description: "Süper hızlı kirpi Sonic, dünyayı ele geçirmeye çalışan kötü Dr. Robotnik'e karşı savaşır.",
            cast: "Ben Schwartz (ses), James Marsden, Jim Carrey, Tika Sumpter",
            genres: "Aksiyon, Macera, Komedi",
            releaseYear: 2020
        },
        {
            id: 36,
            title: "Avatar: Ateş ve Kül",
            image: "https://picsum.photos/300/450?random=36",
            year: "2025",
            rating: "13+",
            duration: "3 sa 10 dk",
            match: "97% Eşleşme",
            description: "Jake ve Neytiri'nin ailesi, Pandora'da yeni bir tehdidle karşı karşıya kalır: Ash People. Epic macera devam ediyor.",
            cast: "Sam Worthington, Zoe Saldana, Sigourney Weaver, Stephen Lang",
            genres: "Aksiyon, Macera, Bilim Kurgu",
            releaseYear: 2025
        },
        {
            id: 37,
            title: "PSI Arjun",
            image: "https://picsum.photos/300/450?random=37",
            year: "2023",
            rating: "13+",
            duration: "2 sa 8 dk",
            match: "81% Eşleşme",
            description: "Hint aksiyon filmi. Genç bir polis memuru, şehirdeki organize suçla savaşır.",
            cast: "Bilinmiyor",
            genres: "Aksiyon, Drama",
            releaseYear: 2023
        },
        {
            id: 38,
            title: "Uri: The Surgical Strike",
            image: "https://picsum.photos/300/450?random=38",
            year: "2019",
            rating: "13+",
            duration: "2 sa 18 dk",
            match: "88% Eşleşme",
            description: "2016 Uri saldırısının ardından Hint Özel Kuvvetlerinin Pakistan'a düzenlediği gizli operasyon.",
            cast: "Vicky Kaushal, Paresh Rawal, Mohit Raina, Yami Gautam",
            genres: "Aksiyon, Drama, Savaş",
            releaseYear: 2019
        },
        {
            id: 39,
            title: "Bhavesh Joshi Superhero",
            image: "https://picsum.photos/300/450?random=39",
            year: "2018",
            rating: "13+",
            duration: "2 sa 33 dk",
            match: "79% Eşleşme",
            description: "Sıradan bir adam, toplumsal adaletsizliğe karşı savaşmak için maskeli bir vigilant'a dönüşür.",
            cast: "Harshvardhan Kapoor, Priyanshu Painyuli, Ashish Verma",
            genres: "Aksiyon, Drama",
            releaseYear: 2018
        },
        {
            id: 40,
            title: "Batman: Under the Red Hood",
            image: "https://picsum.photos/300/450?random=40",
            year: "2010",
            rating: "13+",
            duration: "1 sa 15 dk",
            match: "95% Eşleşme",
            description: "Gizemli Red Hood, Gotham'ın yeraltı dünyasını temizlemeye başlar. Batman, bu yeni düşmanın kimliğini öğrenince şoke olur.",
            cast: "Bruce Greenwood (ses), Jensen Ackles (ses), John DiMaggio (ses), Neil Patrick Harris (ses)",
            genres: "Aksiyon, Animasyon, Suç",
            releaseYear: 2010
        },
        {
            id: 41,
            title: "Being Eddie",
            image: "https://picsum.photos/300/450?random=41",
            year: "2024",
            rating: "13+",
            duration: "1 sa 32 dk",
            match: "76% Eşleşme",
            description: "Modern bir aksiyon-drama hikayesi.",
            cast: "Bilinmiyor",
            genres: "Aksiyon, Drama",
            releaseYear: 2024
        }
    ],
    komedi: [
        {
            id: 50,
            title: "Hababam Sınıfı",
            image: "https://picsum.photos/300/450?random=50",
            year: "1975",
            rating: "7+",
            duration: "1 sa 30 dk",
            match: "96% Eşleşme",
            description: "Türk sinemasının klasikleşmiş komedi filmi. Yaramaz öğrenciler ile öğretmenleri arasındaki komik olaylar.",
            cast: "Kemal Sunal, Münir Özkul, Tarık Akan, Halit Akçatepe, Adile Naşit",
            genres: "Komedi, Drama",
            releaseYear: 1975
        },
        {
            id: 51,
            title: "Bölük Pörçük",
            image: "https://picsum.photos/300/450?random=51",
            year: "2024",
            rating: "7+",
            duration: "1 sa 28 dk",
            match: "73% Eşleşme",
            description: "Günümüz Türk komedisi. Bir grup arkadaşın komik maceraları.",
            cast: "Bilinmiyor",
            genres: "Komedi",
            releaseYear: 2024
        },
        {
            id: 52,
            title: "Kötü Kedi Şerafettin",
            image: "https://picsum.photos/300/450?random=52",
            year: "2016",
            rating: "7+",
            duration: "1 sa 26 dk",
            match: "89% Eşleşme",
            description: "İstanbul sokaklarında yaşayan, sarı bir kediyle fare arasındaki komik maceraları anlatan Türk animasyon filmi.",
            cast: "Uğur Yücel (ses), Demet Evgar (ses), Okan Yalabık (ses)",
            genres: "Animasyon, Komedi, Macera",
            releaseYear: 2016
        }
    ],
    animasyon: [
        {
            id: 60,
            title: "Ejderhanı Nasıl Eğitirsin",
            image: "https://picsum.photos/300/450?random=60",
            year: "2010",
            rating: "7+",
            duration: "1 sa 38 dk",
            match: "94% Eşleşme",
            description: "Genç Viking Hiccup, yaralı bir ejderhayla arkadaş olur ve kabilesinin ejderhalar hakkındaki görüşünü değiştirir.",
            cast: "Jay Baruchel (ses), Gerard Butler (ses), America Ferrera (ses), Craig Ferguson (ses)",
            genres: "Animasyon, Macera, Fantastik",
            releaseYear: 2010
        },
        {
            id: 61,
            title: "Zootropolis: Hayvanlar Şehri",
            image: "https://picsum.photos/300/450?random=61",
            year: "2016",
            rating: "7+",
            duration: "1 sa 48 dk",
            match: "95% Eşleşme",
            description: "İlk tavşan polis memuru Judy Hopps, gizemli bir vaka için tilki dolandırıcı Nick Wilde ile işbirliği yapar.",
            cast: "Ginnifer Goodwin (ses), Jason Bateman (ses), Idris Elba (ses), Jenny Slate (ses)",
            genres: "Animasyon, Macera, Komedi",
            releaseYear: 2016
        },
        {
            id: 62,
            title: "Ters Yüz",
            image: "https://picsum.photos/300/450?random=62",
            year: "2015",
            rating: "7+",
            duration: "1 sa 35 dk",
            match: "97% Eşleşme",
            description: "11 yaşındaki Riley'nin zihnindeki duygular - Neşe, Üzüntü, Korku, Öfke ve İğrenme - hayatını yönetmeye çalışır.",
            cast: "Amy Poehler (ses), Phyllis Smith (ses), Bill Hader (ses), Lewis Black (ses), Mindy Kaling (ses)",
            genres: "Animasyon, Macera, Komedi",
            releaseYear: 2015
        },
        {
            id: 63,
            title: "Ters Yüz 2",
            image: "https://picsum.photos/300/450?random=63",
            year: "2024",
            rating: "7+",
            duration: "1 sa 36 dk",
            match: "96% Eşleşme",
            description: "Riley ergenliğe adım attığında yeni duygular ortaya çıkar ve kontrol merkezi kaosa sürüklenir.",
            cast: "Amy Poehler (ses), Maya Hawke (ses), Kensington Tallman (ses)",
            genres: "Animasyon, Macera, Komedi",
            releaseYear: 2024
        },
        {
            id: 64,
            title: "Sevimli Canavarlar",
            image: "https://picsum.photos/300/450?random=64",
            year: "2023",
            rating: "7+",
            duration: "1 sa 42 dk",
            match: "83% Eşleşme",
            description: "Küçük canavarların komik maceraları.",
            cast: "Bilinmiyor",
            genres: "Animasyon, Komedi",
            releaseYear: 2023
        },
        {
            id: 65,
            title: "Yukarı Bak",
            image: "https://picsum.photos/300/450?random=65",
            year: "2021",
            rating: "13+",
            duration: "2 sa 18 dk",
            match: "87% Eşleşme",
            description: "İki astronom, Dünya'ya doğru ilerleyen dev bir kuyruklu yıldızı dünyaya duyurmaya çalışır.",
            cast: "Leonardo DiCaprio, Jennifer Lawrence, Meryl Streep, Cate Blanchett",
            genres: "Komedi, Drama, Bilim Kurgu",
            releaseYear: 2021
        },
        {
            id: 66,
            title: "Oyuncak Hikayesi 3",
            image: "https://picsum.photos/300/450?random=66",
            year: "2010",
            rating: "7+",
            duration: "1 sa 43 dk",
            match: "98% Eşleşme",
            description: "Andy üniversiteye gitmek üzereyken, Woody ve arkadaşları yanlışlıkla yeni bir eve gönderilir ve kaçmaya çalışır.",
            cast: "Tom Hanks (ses), Tim Allen (ses), Joan Cusack (ses), Ned Beatty (ses)",
            genres: "Animasyon, Macera, Komedi",
            releaseYear: 2010
        },
        {
            id: 67,
            title: "Oyuncak Hikayesi 2",
            image: "https://picsum.photos/300/450?random=67",
            year: "1999",
            rating: "7+",
            duration: "1 sa 32 dk",
            match: "97% Eşleşme",
            description: "Woody, bir oyuncak koleksiyoncusu tarafından çalınır ve Buzz ile arkadaşları onu kurtarmaya çalışır.",
            cast: "Tom Hanks (ses), Tim Allen (ses), Joan Cusack (ses), Kelsey Grammer (ses)",
            genres: "Animasyon, Macera, Komedi",
            releaseYear: 1999
        },
        {
            id: 68,
            title: "Oyuncak Hikayesi 4",
            image: "https://picsum.photos/300/450?random=68",
            year: "2019",
            rating: "7+",
            duration: "1 sa 40 dk",
            match: "95% Eşleşme",
            description: "Woody ve ekip, yeni yapılmış oyuncak Forky'yi kurtarmaya çalışırken Woody eski aşkı Bo Peep ile yeniden karşılaşır.",
            cast: "Tom Hanks (ses), Tim Allen (ses), Annie Potts (ses), Tony Hale (ses), Keanu Reeves (ses)",
            genres: "Animasyon, Macera, Komedi",
            releaseYear: 2019
        },
        {
            id: 69,
            title: "İnanılmaz Aile",
            image: "https://picsum.photos/300/450?random=69",
            year: "2004",
            rating: "7+",
            duration: "1 sa 55 dk",
            match: "93% Eşleşme",
            description: "Emekli süper kahraman bir aile, dünyayı kurtarmak için tekrar bir araya gelir.",
            cast: "Craig T. Nelson (ses), Holly Hunter (ses), Samuel L. Jackson (ses), Jason Lee (ses)",
            genres: "Animasyon, Aksiyon, Macera",
            releaseYear: 2004
        },
        {
            id: 70,
            title: "Kung Fu Panda",
            image: "https://picsum.photos/300/450?random=70",
            year: "2008",
            rating: "7+",
            duration: "1 sa 32 dk",
            match: "92% Eşleşme",
            description: "Tembel panda Po, yanlışlıkla kung fu savaşçısı olmaya seçilir ve ejderha savaşçısı olarak köyünü korumaya çalışır.",
            cast: "Jack Black (ses), Angelina Jolie (ses), Dustin Hoffman (ses), Jackie Chan (ses), Ian McShane (ses)",
            genres: "Animasyon, Aksiyon, Macera",
            releaseYear: 2008
        },
        {
            id: 71,
            title: "Kung Fu Panda 2",
            image: "https://picsum.photos/300/450?random=71",
            year: "2011",
            rating: "7+",
            duration: "1 sa 30 dk",
            match: "90% Eşleşme",
            description: "Po ve Beş Öfkeli, Çin'i ele geçirmeye çalışan kötü Lord Shen'e karşı savaşır.",
            cast: "Jack Black (ses), Angelina Jolie (ses), Dustin Hoffman (ses), Gary Oldman (ses), Jackie Chan (ses)",
            genres: "Animasyon, Aksiyon, Macera",
            releaseYear: 2011
        },
        {
            id: 72,
            title: "Kung Fu Panda 3",
            image: "https://picsum.photos/300/450?random=72",
            year: "2016",
            rating: "7+",
            duration: "1 sa 35 dk",
            match: "88% Eşleşme",
            description: "Po, kayıp babası ile bir araya gelir ve diğer pandaları eğitmeyi öğrenir.",
            cast: "Jack Black (ses), Bryan Cranston (ses), Dustin Hoffman (ses), Angelina Jolie (ses), J.K. Simmons (ses)",
            genres: "Animasyon, Aksiyon, Macera",
            releaseYear: 2016
        },
        {
            id: 73,
            title: "Sünger Bob 1",
            image: "https://picsum.photos/300/450?random=73",
            year: "2004",
            rating: "7+",
            duration: "1 sa 27 dk",
            match: "85% Eşleşme",
            description: "SpongeBob ve Patrick, çalınan kral tacını bulmak için epik bir maceraya çıkar.",
            cast: "Tom Kenny (ses), Bill Fagerbakke (ses), Clancy Brown (ses), Rodger Bumpass (ses)",
            genres: "Animasyon, Komedi, Macera",
            releaseYear: 2004
        },
        {
            id: 74,
            title: "Kayıp Balık Nemo",
            image: "https://picsum.photos/300/450?random=74",
            year: "2003",
            rating: "7+",
            duration: "1 sa 40 dk",
            match: "94% Eşleşme",
            description: "Kaybolan oğlu Nemo'yu bulmak için palyaço balığı Marlin, unutkan Dory ile okyanusta yolculuğa çıkar.",
            cast: "Albert Brooks (ses), Ellen DeGeneres (ses), Alexander Gould (ses), Willem Dafoe (ses)",
            genres: "Animasyon, Macera, Komedi",
            releaseYear: 2003
        },
        {
            id: 75,
            title: "Wall-E",
            image: "https://picsum.photos/300/450?random=75",
            year: "2008",
            rating: "7+",
            duration: "1 sa 38 dk",
            match: "96% Eşleşme",
            description: "Terk edilmiş Dünya'da tek başına çöp toplayan robot WALL-E, EVE adlı bir robot ile tanışır ve maceraya atılır.",
            cast: "Ben Burtt (ses), Elissa Knight (ses), Jeff Garlin (ses), Fred Willard",
            genres: "Animasyon, Bilim Kurgu, Macera",
            releaseYear: 2008
        },
        {
            id: 76,
            title: "Vahşi Robot",
            image: "https://picsum.photos/300/450?random=76",
            year: "2024",
            rating: "7+",
            duration: "1 sa 42 dk",
            match: "91% Eşleşme",
            description: "Issız bir adada mahsur kalan bir robot, vahşi yaşamla uyum sağlamayı öğrenir.",
            cast: "Lupita Nyong'o (ses), Pedro Pascal (ses), Kit Connor (ses)",
            genres: "Animasyon, Bilim Kurgu, Macera",
            releaseYear: 2024
        },
        {
            id: 77,
            title: "Ratatuy",
            image: "https://picsum.photos/300/450?random=77",
            year: "2007",
            rating: "7+",
            duration: "1 sa 51 dk",
            match: "95% Eşleşme",
            description: "Paris'te yaşayan fare Remy, ünlü şef olmak ister ve beceriksiz garson Linguini ile ortaklık yapar.",
            cast: "Patton Oswalt (ses), Ian Holm (ses), Lou Romano (ses), Brad Garrett (ses), Peter O'Toole (ses)",
            genres: "Animasyon, Komedi, Aile",
            releaseYear: 2007
        },
        {
            id: 78,
            title: "Demir Dev",
            image: "https://picsum.photos/300/450?random=78",
            year: "1999",
            rating: "7+",
            duration: "1 sa 26 dk",
            match: "93% Eşleşme",
            description: "1950'lerde genç bir çocuk, dev bir robotla arkadaş olur ve onu hükümetten gizlemeye çalışır.",
            cast: "Jennifer Aniston (ses), Harry Connick Jr. (ses), Vin Diesel (ses), James Gammon (ses)",
            genres: "Animasyon, Bilim Kurgu, Macera",
            releaseYear: 1999
        },
        {
            id: 79,
            title: "Şrek",
            image: "https://picsum.photos/300/450?random=79",
            year: "2001",
            rating: "7+",
            duration: "1 sa 30 dk",
            match: "91% Eşleşme",
            description: "Dev Shrek, bataklığına geri dönmek için Prenses Fiona'yı kurtarmak üzere yola çıkar.",
            cast: "Mike Myers (ses), Eddie Murphy (ses), Cameron Diaz (ses), John Lithgow (ses)",
            genres: "Animasyon, Komedi, Macera",
            releaseYear: 2001
        },
        {
            id: 80,
            title: "Ayı Paddington 2",
            image: "https://picsum.photos/300/450?random=80",
            year: "2017",
            rating: "7+",
            duration: "1 sa 43 dk",
            match: "92% Eşleşme",
            description: "Paddington, teyzesi için mükemmel hediyeyi ararken yanlışlıkla bir hırsızlık olayına karışır.",
            cast: "Ben Whishaw (ses), Hugh Bonneville, Sally Hawkins, Hugh Grant, Brendan Gleeson",
            genres: "Macera, Komedi, Aile",
            releaseYear: 2017
        },
        {
            id: 81,
            title: "Ayı Paddington",
            image: "https://picsum.photos/300/450?random=81",
            year: "2014",
            rating: "7+",
            duration: "1 sa 35 dk",
            match: "90% Eşleşme",
            description: "Peru'dan Londra'ya gelen genç ayı Paddington, Brown ailesiyle birlikte yeni maceralar yaşar.",
            cast: "Ben Whishaw (ses), Hugh Bonneville, Sally Hawkins, Julie Walters, Nicole Kidman",
            genres: "Macera, Komedi, Aile",
            releaseYear: 2014
        },
        {
            id: 82,
            title: "Karmakarışık",
            image: "https://picsum.photos/300/450?random=82",
            year: "2012",
            rating: "7+",
            duration: "1 sa 41 dk",
            match: "87% Eşleşme",
            description: "Kötü adam Ralph, oyun dünyasında kahraman olmak ister ve bu yolculukta arkadaşlar edinir.",
            cast: "John C. Reilly (ses), Sarah Silverman (ses), Jack McBrayer (ses), Jane Lynch (ses)",
            genres: "Animasyon, Macera, Komedi",
            releaseYear: 2012
        },
        {
            id: 83,
            title: "Oyuncak Hikayesi: Gizemli Otel",
            image: "https://picsum.photos/300/450?random=83",
            year: "2022",
            rating: "13+",
            duration: "1 sa 40 dk",
            match: "85% Eşleşme",
            description: "Buzz Lightyear ve ekibi, gizemli bir gezegendeki tehlikeli bir görevde düşman robotlarla savaşır.",
            cast: "Chris Evans (ses), Keke Palmer (ses), Peter Sohn (ses), Taika Waititi (ses)",
            genres: "Animasyon, Bilim Kurgu, Aksiyon",
            releaseYear: 2022
        },
        {
            id: 84,
            title: "Megazeka",
            image: "https://picsum.photos/300/450?random=84",
            year: "2010",
            rating: "7+",
            duration: "1 sa 36 dk",
            match: "80% Eşleşme",
            description: "Süper kötü Megamind, nihayet Metro Man'i yendiğinde hayatının amacını kaybeder ve yeni bir kahraman yaratır.",
            cast: "Will Ferrell (ses), Brad Pitt (ses), Tina Fey (ses), Jonah Hill (ses)",
            genres: "Animasyon, Aksiyon, Komedi",
            releaseYear: 2010
        },
        {
            id: 85,
            title: "Riley'nin İlk Randevusu",
            image: "https://picsum.photos/300/450?random=85",
            year: "2015",
            rating: "7+",
            duration: "5 dk",
            match: "88% Eşleşme",
            description: "Inside Out'un kısa filmi. Riley'nin ilk randevusunda ailesi ve duygularının komik reaksiyonları.",
            cast: "Amy Poehler (ses), Phyllis Smith (ses), Bill Hader (ses), Lewis Black (ses)",
            genres: "Animasyon, Kısa Film, Komedi",
            releaseYear: 2015
        },
        {
            id: 86,
            title: "Arabalar",
            image: "https://picsum.photos/300/450?random=86",
            year: "2006",
            rating: "7+",
            duration: "1 sa 56 dk",
            match: "89% Eşleşme",
            description: "Yarışçı araba Lightning McQueen, küçük Radiator Springs kasabasında mahsur kalır ve hayatın anlamını öğrenir.",
            cast: "Owen Wilson (ses), Paul Newman (ses), Bonnie Hunt (ses), Larry the Cable Guy (ses)",
            genres: "Animasyon, Macera, Komedi",
            releaseYear: 2006
        },
        {
            id: 87,
            title: "The Lion King",
            image: "https://picsum.photos/300/450?random=87",
            year: "2019",
            rating: "7+",
            duration: "1 sa 58 dk",
            match: "90% Eşleşme",
            description: "Genç aslan Simba, babasının ölümünün ardından krallığını geri kazanmak için geri döner. Klasiğin yeniden çekimi.",
            cast: "Donald Glover (ses), Beyoncé (ses), James Earl Jones (ses), Chiwetel Ejiofor (ses)",
            genres: "Animasyon, Drama, Macera",
            releaseYear: 2019
        },
        {
            id: 88,
            title: "Tanrılar ve Şeytanlar: Mahavatar Narsimha",
            image: "https://picsum.photos/300/450?random=88",
            year: "2019",
            rating: "7+",
            duration: "1 sa 25 dk",
            match: "75% Eşleşme",
            description: "Hindu mitolojisinden Narsimha avatarının hikayesi anlatan animasyon filmi.",
            cast: "Bilinmiyor",
            genres: "Animasyon, Fantastik, Mitoloji",
            releaseYear: 2019
        },
        {
            id: 89,
            title: "Koko",
            image: "https://picsum.photos/300/450?random=89",
            year: "2017",
            rating: "7+",
            duration: "1 sa 45 dk",
            match: "93% Eşleşme",
            description: "Müzisyen olmayı hayal eden genç Miguel, Ölüler Diyarı'na gider ve aile sırlarını keşfeder.",
            cast: "Anthony Gonzalez (ses), Gael García Bernal (ses), Benjamin Bratt (ses), Alanna Ubach (ses)",
            genres: "Animasyon, Macera, Aile",
            releaseYear: 2017
        },
        {
            id: 90,
            title: "Chainsaw Man - The Movie: Reze Arc",
            image: "https://picsum.photos/300/450?random=90",
            year: "2025",
            rating: "18+",
            duration: "1 sa 50 dk",
            match: "89% Eşleşme",
            description: "Popüler anime Chainsaw Man'in sinema filmi. Denji ve Reze'nin hikayesi.",
            cast: "Kikunosuke Toya (ses), Reina Ueda (ses)",
            genres: "Animasyon, Aksiyon, Korku",
            releaseYear: 2025
        },
        {
            id: 91,
            title: "Oyuncak Hikayesi: Hayali Ülke",
            image: "https://picsum.photos/300/450?random=91",
            year: "2013",
            rating: "7+",
            duration: "22 dk",
            match: "91% Eşleşme",
            description: "Toy Story kısa filmi. Bonnie ve oyuncaklar Partysaurus Rex ile eğlenceli bir macera yaşar.",
            cast: "Tom Hanks (ses), Tim Allen (ses), Kristen Schaal (ses), Wallace Shawn (ses)",
            genres: "Animasyon, Kısa Film, Aile",
            releaseYear: 2013
        }
    ],
    drama: [
        {
            id: 100,
            title: "7. Koğuştaki Mucize",
            image: "https://picsum.photos/300/450?random=100",
            year: "2019",
            rating: "13+",
            duration: "2 sa 12 dk",
            match: "97% Eşleşme",
            description: "Zihinsel engelli bir baba, işlemediği bir suçtan hapse atılır. Küçük kızı için mücadele eder. Gözyaşı garantili Türk draması.",
            cast: "Aras Bulut İynemli, Nisa Sofiya Aksongur, Deniz Baysal, İlker Aksum",
            genres: "Drama, Aile",
            releaseYear: 2019
        },
        {
            id: 101,
            title: "Atatürk 1881-1919",
            image: "https://picsum.photos/300/450?random=101",
            year: "2024",
            rating: "13+",
            duration: "2 sa 40 dk",
            match: "88% Eşleşme",
            description: "Mustafa Kemal Atatürk'ün genç yılları, askeri kariyeri ve Türkiye Cumhuriyeti'nin kuruluşuna giden yol.",
            cast: "Aras Bulut İynemli, Songül Öden, Sarp Akkaya, Esra Bilgiç",
            genres: "Drama, Tarih, Biyografi",
            releaseYear: 2024
        },
        {
            id: 102,
            title: "Ayla",
            image: "https://picsum.photos/300/450?random=102",
            year: "2017",
            rating: "13+",
            duration: "2 sa 5 dk",
            match: "94% Eşleşme",
            description: "Kore Savaşı'nda Türk askeri, yetim bir Koreli kızı evlat edinir. Gerçek bir hikayeden uyarlanmış duygusal dram.",
            cast: "İsmail Hacıoğlu, Kim Seol, Çetin Tekindor, Murat Serezli",
            genres: "Drama, Savaş, Biyografi",
            releaseYear: 2017
        },
        {
            id: 103,
            title: "Başlangıç",
            image: "https://picsum.photos/300/450?random=103",
            year: "2010",
            rating: "13+",
            duration: "2 sa 28 dk",
            match: "99% Eşleşme",
            description: "Rüya hırsızı Dom Cobb, son görev için bir fikri birisinin zihnine yerleştirmelidir. Zihin bükücü bilim kurgu걸작.",
            cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page, Tom Hardy, Marion Cotillard",
            genres: "Bilim Kurgu, Aksiyon, Gerilim",
            releaseYear: 2010
        },
        {
            id: 104,
            title: "Ali Çevlik",
            image: "https://picsum.photos/300/450?random=104",
            year: "2023",
            rating: "16+",
            duration: "1 sa 52 dk",
            match: "79% Eşleşme",
            description: "Türk drama filmi. Bir adamın içsel yolculuğu.",
            cast: "Bilinmiyor",
            genres: "Drama",
            releaseYear: 2023
        }
    ]
};

// Navbar scroll efekti
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Film kartlarını oluşturma
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
        <img src="${movie.image}" alt="${movie.title}">
        <div class="movie-info">
            <h3>${movie.title}</h3>
            <div class="movie-meta">
                <span class="match">${movie.match}</span>
                <span>${movie.year}</span>
                <span class="rating">${movie.rating}</span>
            </div>
            <p class="movie-description">${movie.description.substring(0, 100)}...</p>
            <div class="movie-actions">
                <button class="btn-icon" onclick="playContent('${movie.title}')" title="Oynat">
                    <i class="fas fa-play"></i>
                </button>
                <button class="btn-icon" onclick="addToList(${movie.id})" title="Listeme Ekle">
                    <i class="fas fa-plus"></i>
                </button>
                <button class="btn-icon" onclick="likeContent(${movie.id})" title="Beğen">
                    <i class="fas fa-thumbs-up"></i>
                </button>
                <button class="btn-icon" onclick="openModal(${movie.id})" title="Daha Fazla Bilgi">
                    <i class="fas fa-info-circle"></i>
                </button>
            </div>
        </div>
    `;
    return card;
}

// Kategorilere göre filmleri yükle
function loadMovies() {
    Object.keys(movies).forEach(category => {
        const row = document.getElementById(`${category}Row`);
        if (row) {
            movies[category].forEach(movie => {
                row.appendChild(createMovieCard(movie));
            });
        }
    });
}

// Satır kaydırma
function scrollRow(button, direction) {
    const container = button.parentElement.querySelector('.row-content');
    const scrollAmount = direction === 'left' ? -400 : 400;
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
}

// Modal işlemleri
let currentMovieId = null;

function openModal(movieId) {
    currentMovieId = movieId;
    const movie = findMovieById(movieId);
    if (!movie) return;

    document.getElementById('modalImage').src = movie.image;
    document.getElementById('modalTitle').textContent = movie.title;
    document.getElementById('modalMatch').textContent = movie.match;
    document.getElementById('modalYear').textContent = movie.year;
    document.getElementById('modalRating').textContent = movie.rating;
    document.getElementById('modalDuration').textContent = movie.duration;
    document.getElementById('modalDescription').textContent = movie.description;
    document.getElementById('modalCast').textContent = movie.cast;
    document.getElementById('modalGenres').textContent = movie.genres;

    document.getElementById('infoModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('infoModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function findMovieById(id) {
    for (let category in movies) {
        const movie = movies[category].find(m => m.id === id);
        if (movie) return movie;
    }
    return null;
}

// Oynatma fonksiyonu
function playContent(title) {
    showToast(`${title} oynatılıyor...`, 'success');
    document.getElementById('playerModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function playContentFromModal() {
    const movie = findMovieById(currentMovieId);
    if (movie) {
        closeModal();
        playContent(movie.title);
    }
}

function closePlayer() {
    document.getElementById('playerModal').style.display = 'none';
    document.getElementById('videoPlayer').pause();
    document.body.style.overflow = 'auto';
}

// Liste işlemleri
let myList = [];

function addToList(movieId) {
    if (!myList.includes(movieId)) {
        myList.push(movieId);
        localStorage.setItem('myList', JSON.stringify(myList));
        showToast('Listenize eklendi!', 'success');
        updateMyList();
    } else {
        showToast('Bu film zaten listenizde', 'info');
    }
}

function addToListFromModal() {
    addToList(currentMovieId);
}

function updateMyList() {
    const myListRow = document.getElementById('myListRow');
    myListRow.innerHTML = '';
    
    if (myList.length === 0) {
        myListRow.innerHTML = `
            <div class="empty-list">
                <i class="fas fa-plus-circle"></i>
                <p>Listeniz boş. İçerik eklemek için <i class="fas fa-plus"></i> butonuna tıklayın.</p>
            </div>
        `;
    } else {
        myList.forEach(movieId => {
            const movie = findMovieById(movieId);
            if (movie) {
                myListRow.appendChild(createMovieCard(movie));
            }
        });
    }
}

// Beğeni
function likeContent(movieId) {
    showToast('İçeriği beğendiniz!', 'success');
}

function likeContentFromModal() {
    likeContent(currentMovieId);
}

// Arama fonksiyonu - Harfe göre filtreleme
const searchInput = document.getElementById('searchInput');
const searchIcon = document.getElementById('searchIcon');

searchIcon.addEventListener('click', () => {
    searchInput.classList.toggle('active');
    if (searchInput.classList.contains('active')) {
        searchInput.focus();
    } else {
        searchInput.value = '';
        filterMovies('');
    }
});

searchInput.addEventListener('input', (e) => {
    filterMovies(e.target.value);
});

function filterMovies(searchTerm) {
    const allCategories = ['korku', 'aksiyon', 'komedi', 'animasyon', 'drama'];
    
    if (!searchTerm) {
        // Arama boşsa tüm filmleri göster
        allCategories.forEach(category => {
            const section = document.getElementById(category);
            if (section) section.style.display = 'block';
        });
        
        Object.keys(movies).forEach(category => {
            const row = document.getElementById(`${category}Row`);
            if (row) {
                row.innerHTML = '';
                movies[category].forEach(movie => {
                    row.appendChild(createMovieCard(movie));
                });
            }
        });
        return;
    }

    const term = searchTerm.toLowerCase();
    
    allCategories.forEach(category => {
        const section = document.getElementById(category);
        const row = document.getElementById(`${category}Row`);
        
        if (!section || !row) return;
        
        row.innerHTML = '';
        
        const filteredMovies = movies[category].filter(movie => 
            movie.title.toLowerCase().startsWith(term) ||
            movie.title.toLowerCase().includes(' ' + term)
        );
        
        if (filteredMovies.length > 0) {
            section.style.display = 'block';
            filteredMovies.forEach(movie => {
                row.appendChild(createMovieCard(movie));
            });
        } else {
            section.style.display = 'none';
        }
    });
}

// Kategori linklerine smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Profil dropdown
const profileDropdown = document.querySelector('.profile-dropdown');
const dropdownContent = document.getElementById('profileDropdown');

profileDropdown.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdownContent.classList.toggle('show');
});

// Bildirimler dropdown
const notificationIcon = document.getElementById('notificationIcon');
const notificationsDropdown = document.getElementById('notificationsDropdown');

notificationIcon.addEventListener('click', (e) => {
    e.stopPropagation();
    notificationsDropdown.classList.toggle('show');
});

// Dışarı tıklandığında dropdown'ları kapat
document.addEventListener('click', () => {
    dropdownContent.classList.remove('show');
    notificationsDropdown.classList.remove('show');
});

// Profil yönetimi
function loadProfiles() {
    const profiles = JSON.parse(localStorage.getItem('profiles')) || [];
    const profilesList = document.getElementById('profilesList');
    
    if (!profilesList) return;
    
    profilesList.innerHTML = '';
    profiles.forEach((profile, index) => {
        const profileItem = document.createElement('a');
        profileItem.href = '#';
        profileItem.innerHTML = `<img src="${profile.avatar}" alt="${profile.name}"> ${profile.name}`;
        profileItem.onclick = (e) => {
            e.preventDefault();
            selectProfile(index);
        };
        profilesList.appendChild(profileItem);
    });
}

function selectProfile(index) {
    const profiles = JSON.parse(localStorage.getItem('profiles')) || [];
    const currentProfile = profiles[index];
    localStorage.setItem('currentProfile', JSON.stringify(currentProfile));
    document.getElementById('currentProfileAvatar').src = currentProfile.avatar;
    showToast(`${currentProfile.name} profiline geçildi`, 'success');
    location.reload();
}

// Çıkış
function handleSignOut() {
    if (confirm('Oturumu kapatmak istediğinizden emin misiniz?')) {
        localStorage.removeItem('currentProfile');
        window.location.href = 'auth.html';
    }
}

// Sayfa yüklendiğinde
window.addEventListener('DOMContentLoaded', () => {
    loadMovies();
    loadProfiles();
    
    // Liste'yi localStorage'dan yükle
    const savedList = localStorage.getItem('myList');
    if (savedList) {
        myList = JSON.parse(savedList);
        updateMyList();
    }
    
    // Aktif profili kontrol et
    const currentProfile = JSON.parse(localStorage.getItem('currentProfile'));
    if (currentProfile) {
        document.getElementById('currentProfileAvatar').src = currentProfile.avatar;
    }
});

// Modal dışına tıklandığında kapat
window.onclick = function(event) {
    const infoModal = document.getElementById('infoModal');
    const playerModal = document.getElementById('playerModal');
    if (event.target == infoModal) {
        closeModal();
    }
    if (event.target == playerModal) {
        closePlayer();
    }
}

