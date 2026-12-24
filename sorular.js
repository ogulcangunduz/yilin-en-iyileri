/* Bilgi yarışması soruları. index.html ve kick.html aynı dosyayı okur.
   Her kategoride üç liste var: kolay, orta, zor.
   Her satır: ["Soru", "Doğru cevap", "Yanlış", "Yanlış", "Yanlış", "Cevaptan sonra çıkan kısa bilgi"]
   Yeni soru eklemek için ilgili listeye bir satır yazmak yeterli. Şıkların sırası oyunda karışır. */
window.SORULAR={

film:[[
["Titanic'te Jack Dawson'ı kim canlandırdı?","Leonardo DiCaprio","Brad Pitt","Matt Damon","Johnny Depp","Jack'in Rose'u çizdiği sahnede görünen eller yönetmen James Cameron'a aittir."],
["Aslan Kral'da Simba'nın babasının adı nedir?","Mufasa","Scar","Rafiki","Zazu","Mufasa'nın orijinal sesi James Earl Jones'tur. Darth Vader'ı da o seslendirdi."],
["Matrix'te Neo gerçeği öğrenmek için hangi renk hapı seçer?","Kırmızı","Mavi","Yeşil","Beyaz","Maviyi seçseydi her şeyi unutup yatağında uyanacaktı."],
["Hababam Sınıfı'nda İnek Şaban'ı kim oynadı?","Kemal Sunal","Halit Akçatepe","Tarık Akan","Şener Şen","Film, Rıfat Ilgaz'ın aynı adlı eserinden uyarlandı."],
["Jaws'ta kasabayı korkuya boğan hayvan hangisidir?","Köpekbalığı","Katil balina","Ahtapot","Timsah","Mekanik köpekbalığı çekimlerde sürekli bozulunca Spielberg onu az gösterdi. Gerilim de buradan doğdu."],
["Geleceğe Dönüş'te zaman makinesi hangi arabadan yapılmıştır?","DeLorean","Ford Mustang","Cadillac","Chevrolet Camaro","Zamanda yolculuk için saatte 88 mile çıkması gerekir."],
["Kayıp Balık Nemo'da Nemo hangi tür balıktır?","Palyaço balığı","Japon balığı","Melek balığı","Balon balığı","Babası Marlin onu bulmak için Sidney'e kadar gider."],
["Babam ve Oğlum'u kim yönetti?","Çağan Irmak","Ferzan Özpetek","Yavuz Turgul","Nuri Bilge Ceylan","2005 yapımı film, 12 Eylül 1980 darbesinin bir ailede bıraktığı izleri anlatır."],
["Harry Potter'da Hogwarts trenine hangi perondan binilir?","Dokuz üç çeyrek","Yedi buçuk","On bir çeyrek","On iki buçuk","Londra'daki King's Cross garında bugün duvara gömülü bir bagaj arabası durur."],
["Karayip Korsanları'nda Jack Sparrow'un gemisinin adı nedir?","Siyah İnci","Uçan Hollandalı","Sessiz Mary","Kraliçe Anne'in İntikamı","Uçan Hollandalı, Davy Jones'un gemisidir."]
],[
["Yüzüklerin Efendisi: Kralın Dönüşü kaç Oscar kazandı?","11","7","9","13","Aday olduğu 11 dalın hepsini aldı. Rekoru Ben-Hur ve Titanic'le paylaşıyor."],
["Ucuz Roman'ın (Pulp Fiction) yönetmeni kimdir?","Quentin Tarantino","Guy Ritchie","David Fincher","Martin Scorsese","Film 1994'te Cannes'da Altın Palmiye kazandı."],
["Başlangıç'ta (Inception) Cobb, rüyada olup olmadığını hangi nesneyle anlar?","Topaç","Zar","Poker fişi","Satranç taşı","Zar Arthur'un, satranç taşı Ariadne'nin, poker fişi Eames'in totemidir."],
["Dili İngilizce olmayıp en iyi film Oscar'ını alan ilk film hangisidir?","Parazit","Roma","Hayat Güzeldir","Kaplan ve Ejderha","Bong Joon-ho aynı gece en iyi yönetmen ödülünü de aldı."],
["Schindler'in Listesi'nde siyah beyaz görüntünün içinde renkli görünen ayrıntı hangisidir?","Küçük bir kızın kırmızı paltosu","Bir subayın mavi atkısı","Raydaki yeşil vagon","Schindler'in sarı kravatı","Spielberg bu rengi, herkesin gördüğü ama görmezden geldiği felaketi anlatmak için kullandı."],
["Kuzuların Sessizliği'nde Hannibal Lecter'ı kim canlandırdı?","Anthony Hopkins","Gary Oldman","Jack Nicholson","Robert De Niro","Film, yönetmen, senaryo ve iki başrol Oscar'ı dahil beş büyük ödülü birden aldı."],
["Nuri Bilge Ceylan hangi filmiyle Altın Palmiye kazandı?","Kış Uykusu","Uzak","Ahlat Ağacı","Bir Zamanlar Anadolu'da","Ödül 2014'te geldi. Türkiye'nin ilk Altın Palmiye'sini 1982'de Yol almıştı."],
["Esaretin Bedeli ile Yeşil Yol'un ortak noktası nedir?","İkisi de Stephen King uyarlaması","İkisinde de Tom Hanks oynuyor","İkisini de Spielberg yönetti","İkisi de en iyi film Oscar'ı aldı","İkisini de Frank Darabont yönetti."],
["Duş sahnesiyle ünlü Sapık'ı (Psycho) kim yönetti?","Alfred Hitchcock","Orson Welles","Stanley Kubrick","Billy Wilder","Sahne birkaç dakika sürer ama çekimi yedi gün tuttu."],
["Eşkıya'da Baran'ı kim canlandırdı?","Şener Şen","Uğur Yücel","Haluk Bilginer","Çetin Tekindor","Yavuz Turgul'un 1996 yapımı filmi, seyirciyi yeniden yerli filmlere çekti."]
],[
["Yurttaş Kane'de Kane'in son sözü olan \"Rosebud\" nedir?","Çocukluğundaki kızak","Annesinin adı","İlk gazetesi","Bir yarış atı","Filmde kimse cevabı bulamaz, yalnızca seyirci öğrenir."],
["Kurosawa'nın Yedi Samuray'ı hangi western'e uyarlandı?","The Magnificent Seven","The Wild Bunch","High Noon","A Fistful of Dollars","A Fistful of Dollars da Kurosawa'dan gelir ama onun kaynağı Yojimbo'dur."],
["2001: Uzay Macerası'nda gemiyi yöneten bilgisayarın adı nedir?","HAL 9000","Skynet","Deep Thought","MU-TH-UR 6000","HAL kapanırken Daisy Bell'i söyler. Bir bilgisayara 1961'de gerçekten bu şarkı söyletilmişti."],
["Yol'un senaryosunu hapisteyken yazan sinemacı kimdir?","Yılmaz Güney","Şerif Gören","Metin Erksan","Ömer Lütfi Akad","Filmi, Güney'in ayrıntılı notlarıyla Şerif Gören çekti."],
["Blade Runner hangi yazarın romanından uyarlandı?","Philip K. Dick","Isaac Asimov","Ray Bradbury","Arthur C. Clarke","Romanın adı Androidler Elektrikli Koyun Düşler mi?"],
["Metin Erksan'ın Susuz Yaz'ı 1964'te hangi festivalin büyük ödülünü aldı?","Berlin","Cannes","Venedik","Locarno","Altın Ayı, Türk sinemasının uluslararası alandaki ilk büyük ödülüydü."],
["Hangi aktör üç kez en iyi erkek oyuncu Oscar'ı kazandı?","Daniel Day-Lewis","Marlon Brando","Tom Hanks","Dustin Hoffman","Ödüller Sol Ayağım, Kan Dökülecek ve Lincoln ile geldi."],
["Bergman'ın Yedinci Mühür'ünde şövalye, Ölüm ile ne oynar?","Satranç","Zar","Tavla","Kâğıt","Şövalye oyunu uzatarak ölümünü geciktirmeye çalışır."],
["Oscar kazanan ilk siyah oyuncu kimdir?","Hattie McDaniel","Sidney Poitier","Dorothy Dandridge","Paul Robeson","Rüzgâr Gibi Geçti ile kazandı. Törende ayrımcılık yüzünden ayrı bir masada oturtuldu."],
["Sesli sinema çağını başlattığı kabul edilen 1927 yapımı film hangisidir?","Caz Şarkıcısı","Metropolis","Şafak","Altına Hücum","Filmin büyük bölümü yine de sessizdir, eşzamanlı ses yalnızca bazı sahnelerde vardır."]
]],

dizi:[[
["Friends'te grubun buluştuğu kafenin adı nedir?","Central Perk","MacLaren's","Monk's Café","Cheers","MacLaren's How I Met Your Mother'ın, Monk's Seinfeld'in mekânıdır."],
["Breaking Bad'de Walter White hangi dersin öğretmenidir?","Kimya","Fizik","Biyoloji","Matematik","Takma adı Heisenberg ise ünlü bir fizikçiden gelir."],
["Game of Thrones'ta Stark ailesinin armasında hangi hayvan vardır?","Ulukurt","Aslan","Geyik","Ejderha","Aslan Lannister'ların, geyik Baratheon'ların, ejderha Targaryen'lerin arması."],
["La Casa de Papel'de soyguncular takma ad olarak ne kullanır?","Şehir adları","Renkler","Gezegenler","Hayvan adları","Renk adlarını kullananlar, Tarantino'nun Rezervuar Köpekleri'ndeki soygunculardır."],
["Stranger Things'te Eleven'ın en sevdiği yiyecek nedir?","Waffle","Pizza","Dondurma","Patates kızartması","Özellikle Eggo marka dondurulmuş waffle'ları sever."],
["Avrupa Yakası'nda Burhan Altıntop'u kim canlandırdı?","Engin Günaydın","Ata Demirer","Peker Açıkalın","Levent Üzümcü","Ata Demirer dizide Volkan'ı, Levent Üzümcü Cem'i oynadı."],
["Sherlock'ta Holmes ile Watson'ın evi hangi sokaktadır?","Baker Street","Oxford Street","Downing Street","Abbey Road","Kapı numarası 221B'dir. Sokakta bugün bir Sherlock Holmes Müzesi var."],
["Squid Game'de oynanan ilk oyun hangisidir?","Kırmızı ışık, yeşil ışık","Halat çekme","Misket","Cam köprü","Oyundaki dev bebek, Kore'nin eski ders kitaplarındaki Younghee'den esinlendi."],
["Kurtlar Vadisi'nde Polat Alemdar'ı kim canlandırdı?","Necati Şaşmaz","Oktay Kaynarca","Kenan Çoban","Kenan İmirzalıoğlu","Oktay Kaynarca Süleyman Çakır'ı, Kenan Çoban Abdülhey'i oynadı."],
["The Simpsons'ta Homer nerede çalışır?","Nükleer santralde","Bira fabrikasında","Donut dükkânında","Otobüs garajında","Patronu Bay Burns, Homer'ın adını yıllardır aklında tutamaz."]
],[
["The Office'in (ABD) geçtiği kâğıt şirketinin adı nedir?","Dunder Mifflin","Initech","Sterling Cooper","Vandelay Industries","Vandelay Seinfeld'den, Sterling Cooper Mad Men'den."],
["Lost'ta adaya düşen Oceanic uçağının sefer sayısı kaçtır?","815","316","108","777","8 ve 15, dizinin ünlü sayılarının da arasındadır: 4, 8, 15, 16, 23, 42."],
["Leyla ile Mecnun'da İsmail Abi sahilde neyi bekler?","Bir gemiyi","Bir treni","Bir mektubu","Bir balonu","\"O gemi bir gün gelecek\" sözü diziden çıkıp günlük dile yerleşti."],
["Behzat Ç. hangi şehirde geçer?","Ankara","İzmir","İstanbul","Eskişehir","Dizi, Emrah Serbes'in romanlarından uyarlandı."],
["The Crown hangi hükümdarın hayatını anlatır?","II. Elizabeth","Victoria","I. Elizabeth","VIII. Henry","Kraliçeyi sırayla Claire Foy, Olivia Colman ve Imelda Staunton oynadı."],
["Dexter'ın Miami polisindeki işi nedir?","Kan izi uzmanı","Adli tıp doktoru","Cinayet dedektifi","Parmak izi memuru","Gündüz kan izlerini inceler, gece kendi kurallarına göre öldürür."],
["Peaky Blinders hangi şehirde geçer?","Birmingham","Manchester","Liverpool","Londra","Çetenin adı, kasketlere saklandığı söylenen jiletlere bağlanır. Tarihçiler bu hikâyeye şüpheyle bakıyor."],
["Black Mirror'ın adı neye gönderme yapar?","Kapalı bir ekrana","Kırık bir gözlüğe","Bir kara deliğe","Eski bir büyü kitabına","Yaratıcısı Charlie Brooker, kapanan ekranların soğuk ve kara bir aynaya benzediğini söyler."],
["Ezel hangi klasik romandan esinlendi?","Monte Kristo Kontu","Sefiller","Suç ve Ceza","Kırmızı ve Siyah","İhanete uğrayan Ömer, yeni bir yüz ve isimle intikam için geri döner."],
["Saul Goodman'ın gerçek adı nedir?","Jimmy McGill","Howard Hamlin","Mike Ehrmantraut","Ted Beneke","Takma ad, \"It's all good, man\" sözünün okunuşundan gelir."]
],[
["David Lynch, Twin Peaks'i kiminle birlikte yarattı?","Mark Frost","Chris Carter","Rod Serling","Angelo Badalamenti","Badalamenti dizinin müziklerini yaptı. Chris Carter The X-Files'ın yaratıcısıdır."],
["Chernobyl'de anlatılan Valeriy Legasov'un asıl uzmanlık alanı neydi?","Kimya","Nükleer fizik","Tıp","Jeoloji","Ulana Khomyuk ise gerçekte yoktu. Kazada çalışan birçok bilim insanını temsil ediyordu."],
["The Sopranos'ta Tony'nin psikiyatristi kimdir?","Dr. Melfi","Dr. Crane","Dr. Weston","Dr. Cuddy","Lorraine Bracco'ya önce Carmela rolü düşünülmüştü, o Melfi'yi istedi."],
["The Wire hangi şehirde geçer?","Baltimore","Chicago","Detroit","Philadelphia","Yaratıcısı David Simon bu şehirde yıllarca polis muhabirliği yaptı."],
["Fleabag'de ana karakterin kameraya baktığını fark eden kişi kimdir?","Rahip","Kız kardeşi","Babası","Vaftiz annesi","\"Az önce nereye gittin?\" sorusu, ikinci sezonun en çok konuşulan anlarından oldu."],
["TRT'de 1975'te yayımlanan Aşk-ı Memnu'yu kim yönetti?","Halit Refiğ","Atıf Yılmaz","Metin Erksan","Ömer Lütfi Akad","Bihter'i Müjde Ar oynadı. Dizi, televizyondaki ilk büyük roman uyarlamalarındandır."],
["Mad Men'de Don Draper'ın gerçek adı nedir?","Dick Whitman","Pete Campbell","Roger Sterling","Bert Cooper","Adını Kore Savaşı'nda ölen üsteğmeninden aldı."],
["Doctor Who ilk kez hangi yıl yayımlandı?","1963","1955","1971","1980","İlk bölüm, Kennedy suikastının ertesi günü ekrana geldi."],
["The X-Files'ta Mulder'ın ofisindeki posterde ne yazar?","I Want to Believe","Trust No One","The Truth Is Out There","Deny Everything","The Truth Is Out There ise jeneriğin sonunda çıkan cümledir."],
["Severance'taki şirketin adı nedir?","Lumon","Hooli","Delos","Massive Dynamic","Hooli Silicon Valley'den, Delos Westworld'den, Massive Dynamic Fringe'den."]
]],

anime:[[
["Naruto'nun içine hangi yaratık mühürlenmiştir?","Dokuz kuyruklu tilki","Tek kuyruklu rakun","İki kuyruklu kedi","Üç başlı ejderha","Adı Kurama'dır. Zamanla düşmandan yol arkadaşına dönüşür."],
["One Piece'te Luffy'nin yediği meyve ona ne yapar?","Vücudunu lastik gibi esnetir","Onu ateşe dönüştürür","Onu görünmez yapar","Ona uçma gücü verir","Şeytan meyvesi yiyen herkes gibi artık yüzemez."],
["Death Note'ta defteri insan dünyasına bırakan ölüm tanrısı kimdir?","Ryuk","Rem","Near","Misa","Bunu can sıkıntısından yapar. En sevdiği şey elmadır."],
["Dragon Ball'da dilek dilemek için kaç top toplamak gerekir?","7","5","9","12","Yedi top bir araya gelince ejderha Shenron ortaya çıkar."],
["Pokémon'da Pikachu hangi türdendir?","Elektrik","Ateş","Su","Çimen","Ash'in Pikachu'su Poké Ball'a girmeyi sevmez, omuzda gezer."],
["Attack on Titan'da insanlar titanlardan nasıl korunur?","Dev surların içinde yaşayarak","Yer altına inerek","Uçan adalara çıkarak","Denizin ortasına yerleşerek","Surlar dıştan içe Maria, Rose ve Sina adını taşır."],
["Ruhların Kaçışı'nda Chihiro'nun anne babası neye dönüşür?","Domuza","Kurbağaya","Kargaya","Taşa","Miyazaki'nin filmi 2003'te en iyi animasyon Oscar'ını aldı."],
["Fullmetal Alchemist'te Elric kardeşler neyi geri kazanmak ister?","Bedenlerini","Anılarını","Krallıklarını","Çalınan kitaplarını","Annelerini diriltmeye çalışırken Edward kolunu ve bacağını, Alphonse bütün bedenini kaybetti."],
["Demon Slayer'da Tanjiro'nun iblise dönüşen kız kardeşi kimdir?","Nezuko","Kanao","Shinobu","Mitsuri","Ağzındaki bambu, birini ısırmasını önlemek içindir."],
["Komşum Totoro'nun yönetmeni kimdir?","Hayao Miyazaki","Makoto Shinkai","Satoshi Kon","Akira Toriyama","Totoro o kadar sevildi ki Studio Ghibli'nin logosuna girdi."]
],[
["Akira Toriyama hangi serinin yaratıcısıdır?","Dragon Ball","Bleach","Naruto","One Piece","Bleach Tite Kubo'nun, Naruto Masashi Kishimoto'nun, One Piece Eiichiro Oda'nın eseri."],
["Cowboy Bebop'ta \"Bebop\" nedir?","Bir uzay gemisi","Bir barın adı","Ekibin köpeği","Bir gezegen","Ekibin köpeğinin adı Ein'dir."],
["Neon Genesis Evangelion'da Shinji hangi Eva'yı kullanır?","Birim 01","Birim 00","Birim 02","Birim 03","00'ı Rei, 02'yi Asuka kullanır."],
["Your Name'de Mitsuha ile Taki'nin başına ne gelir?","Bedenleri yer değiştirir","Hafızaları silinir","Zamanda donarlar","Görünmez olurlar","Makoto Shinkai'nin filmi 2016'da Japonya'nın en çok izlenen filmi oldu."],
["Hunter x Hunter'da Gon neden avcı olmak ister?","Babasını bulmak için","Zengin olmak için","Köyünü kurtarmak için","Kardeşini iyileştirmek için","Babası Ging, dünyaca tanınan bir avcıdır."],
["Fullmetal Alchemist'te simyanın temel yasası nedir?","Eşdeğer takas","Sonsuz enerji","Kan bağı","Üçlü denge","Bir şey elde etmek için aynı değerde bir şey vermek gerekir."],
["JoJo'nun Tuhaf Macerası'nda ruhsal gücün görünür hâline ne denir?","Stand","Nen","Bankai","Chakra","Nen Hunter x Hunter'dan, bankai Bleach'ten, chakra Naruto'dan."],
["Tokyo Ghoul'da ghoul'lar sudan başka hangi içeceği içebilir?","Kahve","Süt","Yeşil çay","Portakal suyu","Hikâyenin merkezindeki Anteiku bu yüzden bir kafedir."],
["Haikyuu!! hangi sporu anlatır?","Voleybol","Basketbol","Hentbol","Badminton","Haikyuu zaten Japoncada voleybol demektir."],
["Steins;Gate'te geçmişe mesaj gönderen makine hangi ev aletinden yapılmıştır?","Mikrodalga fırın","Buzdolabı","Çamaşır makinesi","Elektrikli süpürge","Geçmişe giden bu mesajlara D-Mail denir."]
],[
["1988 yapımı Akira hangi yılda geçer?","2019","1999","2049","2077","Filmde kent 2020 Olimpiyatları'na hazırlanır. Tokyo yıllar sonra gerçekten 2020'ye seçildi."],
["Ghost in the Shell'de Binbaşı Kusanagi nerede görev yapar?","9. Şube","4. Şube","6. Şube","13. Şube","1995 yapımı film, Matrix'in yaratıcılarına doğrudan ilham verdi."],
["1963'te yayına girip haftalık anime dizisi düzenini başlatan yapım hangisidir?","Astro Boy","Speed Racer","Lupin III","Sazae-san","Yaratıcısı Osamu Tezuka'ya Japonya'da manganın tanrısı denir."],
["Guinness'e göre en uzun süredir yayımlanan animasyon dizisi hangisidir?","Sazae-san","Doraemon","The Simpsons","Detective Conan","1969'dan beri pazar akşamları yayımlanıyor."],
["Perfect Blue'da Mima oyuncu olmadan önce ne yapıyordu?","Pop şarkıcısıydı","Balerindi","Haber spikeriydi","Manga çiziyordu","Yönetmeni Satoshi Kon, gerçekle hayalin birbirine karıştığı filmleriyle tanınır."],
["Berserk'in yaratıcısı kimdir?","Kentaro Miura","Naoki Urasawa","Takehiko Inoue","Hirohiko Araki","Urasawa Monster'ın, Inoue Slam Dunk'ın, Araki JoJo'nun yaratıcısıdır."],
["Monster'da Dr. Tenma'nın kurtardığı ve sonra peşine düştüğü çocuk kimdir?","Johan","Klaus","Viktor","Dieter","Hikâye, Almanya'nın Düsseldorf kentindeki bir hastanede başlar."],
["Ateş Böceklerinin Mezarı'nı kim yönetti?","Isao Takahata","Hayao Miyazaki","Mamoru Hosoda","Satoshi Kon","Film Japonya'da Komşum Totoro ile birlikte, çift film olarak gösterime girdi."],
["Cowboy Bebop ile Samurai Champloo'nun ortak yönetmeni kimdir?","Shinichiro Watanabe","Hideaki Anno","Mamoru Oshii","Masaaki Yuasa","İlkinin ruhunu caz, ikincisininkini hip hop belirler."],
["Code Geass'ta Lelouch'un maskeli kimliğinin adı nedir?","Zero","Kira","Alucard","Char","Kira Death Note'tan, Char Gundam'dan, Alucard Hellsing'den."]
]],

oyun:[[
["Super Mario'nun bilinen mesleği nedir?","Tesisatçı","Aşçı","Postacı","İtfaiyeci","1981'deki ilk oyununda, Donkey Kong'da marangozdu."],
["Minecraft'ta sessizce yaklaşıp patlayan yaratık hangisidir?","Creeper","Enderman","İskelet","Zombi","Creeper, yanlış ölçülerle yapılmış bir domuz modelinden doğdu."],
["Hangisi GTA V'in oynanabilir üç ana karakterinden biri değildir?","Niko","Michael","Trevor","Franklin","Niko Bellic, GTA IV'ün ana karakteridir."],
["The Witcher 3'te kimi yönetiriz?","Geralt","Vesemir","Dandelion","Eskel","Seri, Polonyalı yazar Andrzej Sapkowski'nin kitaplarından doğdu."],
["Pac-Man'i labirentte kimler kovalar?","Hayaletler","Örümcekler","Robotlar","Köpekler","Adları Blinky, Pinky, Inky ve Clyde."],
["The Legend of Zelda'nın yeşil giysili kahramanının adı nedir?","Link","Zelda","Ganon","Navi","Zelda, çoğu oyunda kurtarılmaya çalışılan prensestir."],
["God of War'ın kahramanı Kratos nerelidir?","Sparta","Atina","Truva","Roma","2018'deki oyunla Yunan mitolojisinden İskandinav mitolojisine geçti."],
["The Last of Us'ta salgına ne yol açar?","Bir mantar","Bir virüs","Bir bakteri","Radyasyon","Cordyceps gerçekten var ve karıncaların davranışlarını ele geçiriyor."],
["Angry Birds'te kuşlar domuzlara neden kızgındır?","Yumurtalarını çaldıkları için","Yuvalarını yaktıkları için","Yemlerini yedikleri için","Şarkılarıyla alay ettikleri için","2009'da çıkan oyun, telefon oyunlarını herkese sevdiren yapımlardan oldu."],
["Red Dead Redemption 2 hangi dönemde geçer?","Vahşi Batı'nın son yıllarında","İkinci Dünya Savaşı'nda","Orta Çağ'da","Yakın gelecekte","Hikâye 1899'da başlar."]
],[
["Tetris hangi ülkede geliştirildi?","Sovyetler Birliği","Japonya","Polonya","ABD","Aleksey Pajitnov oyunu 1984'te Moskova'da yazdı."],
["Portal'da oyuncuya söz verilen ama yalan çıkan ödül nedir?","Pasta","Para","Tatil","Terfi","\"The cake is a lie\" internetin en bilinen şakalarından oldu."],
["Dark Souls'ta dinlenip can yenilenen yer neresidir?","Şenlik ateşi","Çadır","Kuyu","Melek heykeli","Orada dinlenince öldürdüğün düşmanların çoğu da geri gelir."],
["BioShock'un geçtiği su altı şehrinin adı nedir?","Rapture","Columbia","Atlantis","Dunwall","Columbia, BioShock Infinite'in gökyüzündeki şehridir."],
["Half-Life'ın kahramanı Gordon Freeman'ın simgesi hangi alettir?","Levye","Balta","Çekiç","Kürek","Freeman bir fizikçidir ve oyun boyunca hiç konuşmaz."],
["Assassin's Creed II'nin kahramanı Ezio hangi şehirde doğdu?","Floransa","Roma","Venedik","Milano","Revelations oyununda yolu İstanbul'a düşer."],
["Mount & Blade'i yapan TaleWorlds hangi şehirde kuruldu?","Ankara","İzmir","İstanbul","Bursa","Seriyi Armağan Yavuz ile İpek Yavuz başlattı."],
["Silent Hill 2'de James kasabaya neden gelir?","Ölmüş eşinden mektup aldığı için","Kızı kaybolduğu için","Miras kaldığı için","Bir cinayeti çözmek için","Kaybolan kızını arayan, ilk oyunun kahramanı Harry'dir."],
["Cyberpunk 2077'de Johnny Silverhand'i kim canlandırır?","Keanu Reeves","Idris Elba","Norman Reedus","Mads Mikkelsen","Idris Elba, Phantom Liberty'de Solomon Reed rolündedir."],
["FromSoftware, Elden Ring'in dünyasını kurarken hangi yazarla çalıştı?","George R. R. Martin","Neil Gaiman","Brandon Sanderson","Andrzej Sapkowski","Martin, oyunun geçmişini ve mitolojisini yazdı."]
],[
["Evler için üretilen ilk ticari oyun konsolu hangisidir?","Magnavox Odyssey","Atari 2600","ColecoVision","Famicom","1972'de çıktı. Renk katmak için televizyona şeffaf plastik levhalar yapıştırılıyordu."],
["Ünlü Konami kodu nasıl başlar?","Yukarı, yukarı","Sol, sağ","Aşağı, aşağı","A, B","Kodu, Gradius'u denerken zorlanan geliştirici Kazuhisa Hashimoto ekledi."],
["Metal Gear Solid'de Psycho Mantis'i şaşırtmanın yolu nedir?","Kolu ikinci girişe takmak","Konsolu yeniden başlatmak","Televizyonun sesini kısmak","Oyunu kaydedip çıkmak","Mantis ayrıca hafıza kartını okuyup oynadığın oyunlar hakkında yorum yapar."],
["Shadow of the Colossus'ta kaç dev vardır?","16","8","12","24","Oyunda devlerden başka düşman yoktur."],
["\"Bir insanın doğasını ne değiştirebilir?\" sorusu hangi oyunun merkezindedir?","Planescape: Torment","Baldur's Gate","Fallout","Deus Ex","Oyunun kahramanı ölümsüzdür ama geçmişini hatırlamaz."],
["Disco Elysium'u yapan ZA/UM hangi ülkede doğdu?","Estonya","Finlandiya","Polonya","Çekya","Oyunun dünyası daha önce Robert Kurvitz'in bir romanında anlatılmıştı."],
["Doom'un yaratıcılarından John Carmack'in ortağı olan diğer John kimdir?","John Romero","John Tobias","John Riccitiello","John Marston","John Tobias, Mortal Kombat'ın iki yaratıcısından biridir."],
["Atari'nin Adventure oyunundaki gizli odada ne vardı?","Programcının adı","Altın bir kılıç","İkinci bir ejderha","Bir telefon numarası","Atari geliştiricilerin adını yazmadığı için Warren Robinett imzasını gizlice bıraktı."],
["Nintendo 1889'da ne üretmek için kuruldu?","Oyun kâğıdı","Oyuncak tren","Radyo","Şemsiye","El yapımı hanafuda kartlarıyla işe başladı."],
["Müziğiyle Grammy'de filmlerle aynı dalda yarışan ilk oyun hangisidir?","Journey","Halo 3","Final Fantasy VII","The Last of Us","Austin Wintory'nin müzikleri 2013 ödüllerinde Kara Şövalye Yükseliyor ile aynı dalda adaydı."]
]],

muzik:[[
["Queen'in solisti kimdi?","Freddie Mercury","David Bowie","Mick Jagger","Elton John","Asıl adı Farrokh Bulsara'ydı ve Zanzibar'da doğmuştu."],
["Thriller albümü kime aittir?","Michael Jackson","Prince","Stevie Wonder","Lionel Richie","1982'de çıktı ve dünyanın en çok satan albümü oldu."],
["Tarkan'ın Şımarık şarkısı hangi sesle akılda kaldı?","Öpücük","Islık","Alkış","Kahkaha","Holly Valance'ın Kiss Kiss adlı yorumu 2002'de İngiltere'de bir numara oldu."],
["Standart bir piyanoda kaç tuş vardır?","88","76","64","102","52'si beyaz, 36'sı siyahtır."],
["The Beatles hangi şehirde kuruldu?","Liverpool","Londra","Manchester","Dublin","İlk yıllarında oradaki Cavern Club'da yüzlerce kez sahneye çıktılar."],
["Barış Manço hangi hayvana \"arkadaşım\" diye seslenir?","Eşek","Kedi","Leylek","Köpek","Manço'nun TRT'deki programının adı 7'den 77'ye idi."],
["Smells Like Teen Spirit hangi grubun şarkısıdır?","Nirvana","Pearl Jam","Radiohead","Metallica","Teen Spirit bir deodorant markasıydı. Kurt Cobain bunu şarkıyı yazdığında bilmiyordu."],
["Standart bir gitarda kaç tel vardır?","6","4","8","12","Dört telli olan standart bas gitardır."],
["Adele albümlerine neye göre ad verir?","Yaşına","Çıkış yılına","Şarkı sayısına","Ev numarasına","19, 21, 25 ve 30, albümleri yazdığı dönemdeki yaşlarıdır."],
["Beethoven Dokuzuncu Senfoni'yi yazarken hangi duyusunu neredeyse yitirmişti?","İşitme","Görme","Koku","Tat","İlk seslendirilişte alkışı duymadı, bir şarkıcı onu seyirciye doğru çevirdi."]
],[
["Bohemian Rhapsody hangi Queen albümündedir?","A Night at the Opera","News of the World","The Game","Jazz","Albüm adını bir Marx Kardeşler filminden alır."],
["The Dark Side of the Moon'un kapağında ne vardır?","Işığı ayıran bir prizma","Uçan bir domuz","Tarlada bir inek","Yanan bir adam","Domuz Animals'ın, inek Atom Heart Mother'ın, yanan adam Wish You Were Here'ın kapağında."],
["Dört Mevsim'i kim besteledi?","Vivaldi","Bach","Haydn","Mozart","Vivaldi aynı zamanda rahipti. Saçının renginden dolayı ona Kızıl Rahip derlerdi."],
["Sertab Erener 2003'te Eurovision'u hangi şarkıyla kazandı?","Everyway That I Can","For Real","Düm Tek Tek","Shake It Up Şekerim","Yarışma Letonya'nın başkenti Riga'da yapıldı."],
["Bob Dylan 2016'da hangi ödülü aldı?","Nobel Edebiyat Ödülü","Nobel Barış Ödülü","Booker Ödülü","Altın Palmiye","Törene gitmedi. Onun yerine Patti Smith bir Dylan şarkısı söyledi."],
["Daft Punk hangi ülkeden çıktı?","Fransa","Belçika","Almanya","Kanada","Adları, eski gruplarını \"daft punky\" diye eleştiren bir dergi yazısından gelir."],
["Hip hop hangi şehirde doğdu?","New York","Chicago","Los Angeles","Atlanta","Başlangıcı, DJ Kool Herc'in 1973'te Bronx'ta çaldığı bir parti kabul edilir."],
["\"Bozkırın Tezenesi\" diye anılan ozan kimdir?","Neşet Ertaş","Âşık Veysel","Mahzuni Şerif","Arif Sağ","Tezene, bağlama çalarken kullanılan mızraptır."],
["Hangisi üflemeli bir çalgı değildir?","Viyola","Obua","Fagot","Klarnet","Viyola yaylıdır. Kemandan biraz büyüktür ve daha kalın ses verir."],
["Hotel California hangi grubun şarkısıdır?","Eagles","The Doors","Fleetwood Mac","The Beach Boys","Sondaki çift gitar solosunu Don Felder ile Joe Walsh çalar."]
],[
["Kind of Blue hangi caz ustasının albümüdür?","Miles Davis","John Coltrane","Charlie Parker","Dave Brubeck","John Coltrane bu albümde saksofon çalar."],
["Stravinsky'nin hangi eseri 1913'teki ilk gösteriminde olay çıkardı?","Bahar Ayini","Ateş Kuşu","Petruşka","Pulcinella","Gürültü öyle büyüdü ki dansçılar müziği duymakta zorlandı."],
["Hangisi Türk Beşleri'nden biri değildir?","Muzaffer Sarısözen","Ahmed Adnan Saygun","Ulvi Cemal Erkin","Cemal Reşit Rey","Sarısözen, binlerce türküyü derleyen ve Yurttan Sesler'i kuran isimdir."],
["Joy Division'ın Unknown Pleasures kapağındaki çizgiler nedir?","Bir yıldızın radyo sinyali","Bir deprem kaydı","Bir kalp atışı","Bir dağ silsilesi","Keşfedilen ilk pulsar olan CP 1919'un sinyalidir."],
["Theremin nasıl çalınır?","Hiç dokunmadan","Yayla","Ayakla","Üflenerek","Eller havada hareket ettikçe sesin yüksekliği ve gücü değişir."],
["John Cage'in 4'33\" adlı eserinde müzisyen ne yapar?","Hiçbir şey çalmaz","Tek bir notayı uzatır","Notaları tersten çalar","Seyirciye sorular sorar","Eserin müziği, o sırada salonda duyulan seslerdir."],
["Fela Kuti hangi türün öncüsüdür?","Afrobeat","Reggae","Bossa nova","Ska","Nijeryalı müzisyen cazı ve funk'ı Yoruba ritimleriyle birleştirdi."],
["Gymnopédie'leri kim besteledi?","Erik Satie","Claude Debussy","Maurice Ravel","Frédéric Chopin","Debussy üç parçanın ikisini orkestraya uyarladı."],
["Aldırma Gönül'ün sözleri hangi yazarın şiiridir?","Sabahattin Ali","Nâzım Hikmet","Orhan Veli","Ahmed Arif","Sabahattin Ali şiiri 1933'te Sinop Cezaevi'nde yazdı."],
["Yaylı çalgılarda \"pizzicato\" ne demektir?","Telleri parmakla çekmek","Giderek hızlanmak","Çok hafif çalmak","Notaları bağlayarak çalmak","Hızlanmaya accelerando, çok hafife pianissimo, bağlı çalmaya legato denir."]
]],

edebiyat:[[
["Sefiller'in yazarı kimdir?","Victor Hugo","Émile Zola","Alexandre Dumas","Honoré de Balzac","Jean Valjean, bir somun ekmek çaldığı için kürek cezası almıştı."],
["Nobel Edebiyat Ödülü'nü kazanan ilk Türk yazar kimdir?","Orhan Pamuk","Yaşar Kemal","Nâzım Hikmet","Aziz Nesin","Ödülü 2006'da aldı."],
["Küçük Prens kendi gezegeninde hangi çiçeğe bakar?","Gül","Lale","Papatya","Ayçiçeği","Yazarı Saint-Exupéry pilottu. Kitaptan bir yıl sonra uçağıyla kayboldu."],
["İnce Memed'in yazarı kimdir?","Yaşar Kemal","Orhan Kemal","Kemal Tahir","Fakir Baykurt","Roman, Çukurova'da ve Toroslar'da geçer."],
["Romeo ve Juliet hangi şehirde geçer?","Verona","Venedik","Floransa","Roma","Kentte bugün Juliet'in evi diye gezilen bir bina var."],
["Don Kişot dev sanıp neye saldırır?","Yel değirmenlerine","Kale kulelerine","Çınar ağaçlarına","Yelkenli gemilere","Kitap çoğu zaman ilk modern roman sayılır."],
["1984'te herkesi izleyen liderin adı nedir?","Büyük Birader","Napolyon","Winston","O'Brien","Napolyon, Orwell'in Hayvan Çiftliği'ndeki domuzdur."],
["Kürk Mantolu Madonna'nın yazarı kimdir?","Sabahattin Ali","Peyami Safa","Reşat Nuri Güntekin","Ahmet Hamdi Tanpınar","Raif Efendi ile Maria Puder Berlin'de tanışır."],
["Romanda \"Frankenstein\" aslında kimin adıdır?","Canavarı yaratan kişinin","Canavarın","Kasabanın","Anlatıcı kaptanın","Canavarın adı yoktur. Mary Shelley kitaba başladığında 18 yaşındaydı."],
["Nasreddin Hoca göle ne çalar?","Yoğurt mayası","Tuz","Un","Şeker","Tutmaz diyenlere cevabı hazırdır: Ya tutarsa?"]
],[
["Suç ve Ceza'da Raskolnikov kimi öldürür?","Tefeci bir kadını","Ev sahibini","Üniversite hocasını","Bir polis müfettişini","O sırada eve gelen kız kardeşi Lizaveta'yı da öldürür."],
["Dönüşüm'de Gregor Samsa bir sabah ne olarak uyanır?","Dev bir böcek","Bir kurt","Bir karga","Bir fare","Kafka, kapakta böceğin çizilmemesini istemişti."],
["Tutunamayanlar'ın yazarı kimdir?","Oğuz Atay","Yusuf Atılgan","Bilge Karasu","Sait Faik","Roman, Turgut Özben'in arkadaşı Selim Işık'ın izini sürmesini anlatır."],
["Yüzyıllık Yalnızlık hangi kasabada geçer?","Macondo","Comala","Cartagena","Santa María","García Márquez, doğduğu Aracataca'dan esinlenerek bu kasabayı hayal etti."],
["Saatleri Ayarlama Enstitüsü'nün yazarı kimdir?","Ahmet Hamdi Tanpınar","Refik Halit Karay","Peyami Safa","Haldun Taner","Hikâyeyi Hayri İrdal anlatır, enstitünün fikir babası Halit Ayarcı'dır."],
["Melville'in romanında Moby Dick nedir?","Beyaz bir balina","Bir gemi","Bir kaptan","Issız bir ada","Onun peşine düşen kaptanın adı Ahab'dır."],
["Agatha Christie'nin Belçikalı dedektifi kimdir?","Hercule Poirot","Jules Maigret","Auguste Dupin","Tommy Beresford","Poirot'nun ölümü 1975'te The New York Times'ta haber oldu."],
["Hangisi Garip akımının şairlerinden değildir?","Cemal Süreya","Orhan Veli","Oktay Rifat","Melih Cevdet Anday","Cemal Süreya, İkinci Yeni'nin öncülerindendir."],
["Cesur Yeni Dünya'da insanları mutlu tutan hapın adı nedir?","Soma","Melanj","Nektar","Lotus","Melanj, Dune evrenindeki baharatın öteki adıdır."],
["Hamlet hangi ülkenin prensidir?","Danimarka","Norveç","İskoçya","İngiltere","Shakespeare'in İskoçya'da geçen oyunu Macbeth'tir."]
],[
["Joyce'un Ulysses'i tek bir günde hangi şehirde geçer?","Dublin","Londra","Paris","Edinburgh","O gün 16 Haziran 1904'tür ve her yıl Bloomsday adıyla kutlanır."],
["Türkçeye çevrilen ilk roman sayılan Telemak'ı kim çevirdi?","Yusuf Kâmil Paşa","Şemsettin Sami","Namık Kemal","Ahmet Mithat","Şemsettin Sami'nin Taaşşuk-ı Talat ve Fitnat'ı ise ilk yerli roman kabul edilir."],
["Usta ile Margarita'da Moskova'ya gelen Şeytan'ın adı nedir?","Woland","Behemot","Azazello","Korovyev","Diğer üçü onun yardımcılarıdır. Behemot konuşan dev bir kedidir."],
["\"Cehennem başkalarıdır\" sözü kimin oyununda geçer?","Jean-Paul Sartre","Albert Camus","Samuel Beckett","Eugène Ionesco","Oyun Türkçede Gizli Oturum adıyla bilinir."],
["Pessoa'nın ayrı hayat hikâyeleri verdiği yazar kimliklerine ne denir?","Heteronim","Anonim","Homonim","Akronim","En bilinenleri Alberto Caeiro, Ricardo Reis ve Álvaro de Campos'tur."],
["Divan edebiyatında beş mesneviden oluşan esere ne denir?","Hamse","Kaside","Rubai","Terkibibent","Geleneği başlatan şair Nizami-i Gencevi'dir."],
["Nâzım Hikmet'in Memleketimden İnsan Manzaraları hangi garda başlar?","Haydarpaşa","Sirkeci","Ankara","Basmane","\"Haydarpaşa garında 1941 baharında saat on beş\" dizeleriyle açılır."],
["\"Bütün mutlu aileler birbirine benzer\" diye başlayan roman hangisidir?","Anna Karenina","Madame Bovary","Savaş ve Barış","Gurur ve Önyargı","Cümlenin devamında her mutsuz ailenin kendine göre mutsuz olduğu söylenir."],
["Borges, görme yetisini büyük ölçüde yitirdiği yıllarda hangi göreve atandı?","Millî Kütüphane müdürlüğü","Opera müdürlüğü","Kültür bakanlığı","Gazete yönetmenliği","Kendisi buna kitaplarla karanlığın aynı anda verildiği bir ironi derdi."],
["Tanpınar'ın Huzur'unda Mümtaz kime âşıktır?","Nuran","Feride","Bihter","Maria Puder","Feride Çalıkuşu'nun, Bihter Aşk-ı Memnu'nun, Maria Puder Kürk Mantolu Madonna'nın kahramanı."]
]],

tarih:[[
["İstanbul hangi yıl fethedildi?","1453","1071","1299","1517","1071 Malazgirt Savaşı, 1299 Osmanlı'nın kuruluşu, 1517 Mısır'ın alınışı."],
["Türkiye Cumhuriyeti hangi gün ilan edildi?","29 Ekim 1923","23 Nisan 1920","30 Ağustos 1922","19 Mayıs 1919","23 Nisan 1920 Meclis'in açılışı, 30 Ağustos 1922 Başkomutanlık Meydan Muharebesi."],
["Mısır piramitleri ne olarak yapıldı?","Firavun mezarı","Saray","Tahıl ambarı","Gözlemevi","Keops Piramidi yaklaşık 3.800 yıl boyunca insan yapımı en yüksek yapı olarak kaldı."],
["1492'de Atlas Okyanusu'nu aşıp Amerika'ya ulaşan denizci kimdir?","Kristof Kolomb","Vasco da Gama","Ferdinand Macellan","Amerigo Vespucci","Kıtanın adı ise Amerigo Vespucci'den gelir."],
["Berlin Duvarı hangi yıl yıkıldı?","1989","1961","1975","1999","Duvarın yapımına 1961'de bir gece ansızın başlanmıştı."],
["Efsaneye göre Yunanlar Truva'ya nasıl girdi?","Tahta bir atın içinde","Tünel kazarak","Keşiş kılığında","Nehri kurutarak","Truva'nın kalıntıları bugün Çanakkale'dedir."],
["Ay'a ayak basan ilk insan kimdir?","Neil Armstrong","Buzz Aldrin","Yuri Gagarin","Michael Collins","Aldrin ikinci indi, Collins yörüngede kaldı. Gagarin uzaya çıkan ilk insandı."],
["Çanakkale'de \"Ben size taarruzu emretmiyorum, ölmeyi emrediyorum\" diyen kimdir?","Mustafa Kemal","Enver Paşa","Fevzi Çakmak","Kâzım Karabekir","Bu emri 25 Nisan 1915'te 57. Alay'a verdi."],
["Fransız Devrimi'nin simgesi hangi yapının basılmasıdır?","Bastille","Versay Sarayı","Notre-Dame","Louvre","Baskının yapıldığı 14 Temmuz bugün Fransa'nın ulusal günüdür."],
["Atom bombası savaşta hangi iki şehre atıldı?","Hiroşima ve Nagasaki","Tokyo ve Osaka","Kyoto ve Kobe","Berlin ve Dresden","Bombalar 6 ve 9 Ağustos 1945'te atıldı."]
],[
["Malazgirt'te Alp Arslan hangi Bizans imparatorunu esir aldı?","Romen Diyojen","Justinianus","Herakleios","XI. Konstantin","Sultan bir antlaşma yapıp onu serbest bıraktı."],
["1215 tarihli Magna Carta hangi ülkede kabul edildi?","İngiltere","Fransa","İspanya","Venedik","Belge, Kral John'un yetkilerini sınırlıyordu."],
["Jül Sezar hangi gün öldürüldü?","15 Mart","1 Ocak","21 Nisan","4 Temmuz","MÖ 44'te, senatörlerin arasında bıçaklandı. 21 Nisan Roma'nın efsanevi kuruluş günüdür."],
["Osmanlı'da ilk Türkçe kitapları basan matbaayı kim kurdu?","İbrahim Müteferrika","Kâtip Çelebi","Evliya Çelebi","Koçi Bey","1729'da basılan ilk kitap Vankulu Lügati'ydi."],
["Rosetta Taşı hangi yazının çözülmesini sağladı?","Mısır hiyeroglifleri","Çivi yazısı","Maya yazısı","Orhun alfabesi","Taşta aynı metin üç ayrı yazıyla kazınmıştı. Şifreyi 1822'de Champollion çözdü."],
["Titanik hangi yıl battı?","1912","1905","1918","1923","Gemi Southampton'dan New York'a ilk seferini yapıyordu."],
["1962'de dünyayı nükleer savaşın eşiğine getiren olay hangisidir?","Küba Füze Krizi","Süveyş Krizi","Berlin Ablukası","Domuzlar Körfezi Çıkarması","Çözümün bir parçası da ABD'nin Türkiye'deki Jüpiter füzelerini çekmesiydi."],
["Kadeş Antlaşması hangi iki devlet arasında yapıldı?","Hititler ve Mısır","Asur ve Babil","Persler ve Yunanlar","Roma ve Kartaca","Kil tablete yazılmış bir örneği İstanbul Arkeoloji Müzeleri'ndedir."],
["Göbeklitepe hangi ilimizdedir?","Şanlıurfa","Mardin","Diyarbakır","Konya","Mısır piramitlerinden yaklaşık 7.000 yıl daha eskidir."],
["Yüz Yıl Savaşları gerçekte kaç yıl sürdü?","116","87","99","130","İngiltere ile Fransa arasında 1337'den 1453'e kadar aralıklarla sürdü."]
],[
["1526'daki Mohaç Savaşı'nda Osmanlı hangi ülkeyi yendi?","Macaristan","Avusturya","Lehistan","Venedik","Savaş yaklaşık iki saat sürdü. Kral II. Lajos geri çekilirken öldü."],
["1618'de Prag'da görevlilerin pencereden atılması hangi savaşı başlattı?","Otuz Yıl Savaşları","Yüz Yıl Savaşları","Yedi Yıl Savaşları","Güller Savaşı","Yaklaşık yirmi metreden düşen üç kişi de hayatta kaldı."],
["Dünyanın seçimle gelen ilk kadın başbakanı kimdir?","Sirimavo Bandaranaike","Indira Gandhi","Golda Meir","Margaret Thatcher","1960'ta, bugünkü adıyla Sri Lanka'da göreve geldi."],
["Lale Devri hangi olayla sona erdi?","Patrona Halil İsyanı","Kabakçı Mustafa İsyanı","Vaka-i Hayriye","31 Mart Olayı","1730'daki isyan III. Ahmed'i tahtından etti."],
["1054'teki Büyük Bölünme'de ne ikiye ayrıldı?","Hristiyan kilisesi","Roma İmparatorluğu","Selçuklu Devleti","Kutsal Roma Germen İmparatorluğu","Katolik ve Ortodoks kiliseleri bu tarihle ayrılmış sayılır."],
["1325'te hac için yola çıkıp Çin'e kadar giden Faslı gezgin kimdir?","İbn Battuta","İbn Haldun","İbn Fadlan","İbn Rüşd","Yaklaşık otuz yıl gezdi. Anadolu'daki ahileri uzun uzun anlattı."],
["Hiperenflasyonun zirvesinde, Kasım 1923'te 1 dolar kaç Alman markıydı?","4,2 trilyon","4,2 milyar","4,2 milyon","42 bin","Para o kadar değersizdi ki çocuklar banknot desteleriyle kule yapıyordu."],
["Hammurabi hangi devletin kralıydı?","Babil","Asur","Akad","Urartu","Yasalarının yazılı olduğu taş bugün Louvre'dadır."],
["Kurtuluş Savaşı'nın silahlı dönemini bitiren ateşkes hangisidir?","Mudanya","Mondros","Gümrü","Moskova","Mondros, 1918'de Osmanlı'yı Birinci Dünya Savaşı'ndan çıkaran ateşkestir."],
["Terracotta Ordusu hangi hükümdarın mezarı için yapıldı?","Qin Shi Huang","Kubilay Han","Cengiz Han","Puyi","Binlerce asker heykelini 1974'te kuyu kazan köylüler buldu."]
]],

cografya:[[
["Yüzölçümü en büyük ilimiz hangisidir?","Konya","Sivas","Ankara","Erzurum","Yaklaşık 41 bin kilometrekareyle İsviçre'ye yakın büyüklüktedir."],
["Dünyanın deniz seviyesinden en yüksek dağı hangisidir?","Everest","K2","Kilimanjaro","Ağrı Dağı","Zirvesi Nepal ile Çin sınırındadır ve 8.849 metredir."],
["Nil Nehri hangi denize dökülür?","Akdeniz","Kızıldeniz","Karadeniz","Umman Denizi","Güneyden kuzeye doğru akar."],
["Pamukkale hangi ilimizdedir?","Denizli","Aydın","Muğla","Uşak","Beyaz basamakları, sıcak suyun bıraktığı kireç oluşturur."],
["Dünyanın en büyük okyanusu hangisidir?","Büyük Okyanus","Atlas Okyanusu","Hint Okyanusu","Arktik Okyanusu","Tek başına bütün karaların toplamından daha geniştir."],
["Türkiye'nin en büyük gölü hangisidir?","Van Gölü","Tuz Gölü","Beyşehir Gölü","İznik Gölü","Suyu sodalıdır. İçinde inci kefali yaşar."],
["Machu Picchu hangi ülkededir?","Peru","Meksika","Bolivya","Şili","İnkalar burayı 15. yüzyılda, yaklaşık 2.400 metre yükseklikte kurdu."],
["Bayrağında akçaağaç yaprağı olan ülke hangisidir?","Kanada","Lübnan","İsviçre","Yeni Zelanda","Lübnan'ın bayrağındaki ağaç sedirdir."],
["İstanbul Boğazı hangi iki denizi birleştirir?","Karadeniz ve Marmara","Marmara ve Ege","Ege ve Akdeniz","Karadeniz ve Ege","Marmara ile Ege'yi Çanakkale Boğazı birleştirir."],
["Sahra Çölü hangi kıtadadır?","Afrika","Asya","Avustralya","Güney Amerika","Yüzölçümü neredeyse ABD kadardır."]
],[
["Avustralya'nın başkenti neresidir?","Canberra","Sidney","Melbourne","Perth","Sidney ile Melbourne anlaşamayınca başkent olarak yeni bir şehir kuruldu."],
["2023'te Çin'i geçip dünyanın en kalabalık ülkesi olan hangisidir?","Hindistan","ABD","Endonezya","Nijerya","İki ülkenin de nüfusu 1,4 milyarın üzerindedir."],
["Kaynağı da döküldüğü yer de Türkiye'de olan en uzun akarsu hangisidir?","Kızılırmak","Sakarya","Yeşilırmak","Büyük Menderes","Sivas'ta doğar, Samsun'da Karadeniz'e dökülür."],
["Yüzölçümü en küçük ülke hangisidir?","Vatikan","Monako","San Marino","Lihtenştayn","Yarım kilometrekareden bile küçüktür."],
["Lesotho'nun dört bir yanını hangi ülke çevreler?","Güney Afrika","Namibya","Botsvana","Mozambik","Tek bir ülkeyle çevrili diğer iki ülke Vatikan ve San Marino'dur."],
["Ölü Deniz'de insan neden suyun üstünde kalır?","Suyu çok tuzlu olduğu için","Çok sığ olduğu için","Dibinden gaz çıktığı için","Akıntısı güçlü olduğu için","Kıyısı, karaların en alçak noktasıdır."],
["Dünyanın en kurak yerlerinden Atacama Çölü hangi ülkededir?","Şili","Brezilya","Meksika","Kolombiya","Gökyüzü çok açık olduğu için dev teleskoplar buraya kuruluyor."],
["Kapadokya'nın peribacaları nasıl oluştu?","Volkanik tüf aşınarak","Buzullar çekilerek","Mercanlar birikerek","Depremle kayalar yükselerek","Tüf, Erciyes ve Hasan Dağı gibi yanardağların püskürttüğü küllerden oluştu."],
["En çok göle sahip ülke hangisidir?","Kanada","Finlandiya","Rusya","İsveç","Bin göller ülkesi diye bilinen Finlandiya'dan kat kat fazla gölü var."],
["Ekvator hangi ülkeden geçmez?","Nijerya","Kenya","Brezilya","Endonezya","Nijerya'nın tamamı ekvatorun kuzeyindedir."]
],[
["Dünyanın en derin gölü hangisidir?","Baykal","Tanganika","Superior","Hazar","1.642 metre derinliktedir. Yüzeydeki donmamış tatlı suyun yaklaşık beşte biri buradadır."],
["Kazakistan'ın başkenti neresidir?","Astana","Almatı","Bişkek","Taşkent","Şehrin adı 2019 ile 2022 arasında Nur-Sultan'dı."],
["Çin'in kaç ülkeyle kara sınırı vardır?","14","9","11","18","Rusya da aynı sayıda komşuyla rekoru paylaşır."],
["Türkiye'nin en kısa kara sınırı hangi ülkeyledir?","Azerbaycan","Ermenistan","Yunanistan","Bulgaristan","Nahçıvan ile olan sınır yaklaşık 17 kilometredir."],
["Hangi ülkenin üç başkenti vardır?","Güney Afrika","Bolivya","Hollanda","Malezya","Pretoria, Cape Town ve Bloemfontein yürütme, yasama ve yargıyı paylaşır."],
["Burkina Faso'nun başkenti neresidir?","Ouagadougou","Bamako","Niamey","Lomé","Bamako Mali'nin, Niamey Nijer'in, Lomé Togo'nun başkentidir."],
["Okyanusların bilinen en derin noktası hangisidir?","Challenger Çukuru","Porto Riko Çukuru","Java Çukuru","Molloy Çukuru","Mariana Çukuru'ndadır. Everest buraya konsa zirvesi yine su altında kalırdı."],
["Hem Atlas hem Büyük Okyanus tarafında kıyısı olan Güney Amerika ülkesi hangisidir?","Kolombiya","Venezuela","Ekvador","Peru","Atlas Okyanusu'na, onun bir parçası olan Karayip Denizi'nden açılır."],
["Fiyortlar nasıl oluşur?","Buzul vadilerini deniz basınca","Yanardağ kraterleri çökünce","Nehirler delta yapınca","Mercan resifleri yükselince","Norveç'teki Sognefjord karanın 200 kilometreden fazla içine girer."],
["Türkiye'nin en doğusu ile en batısı arasında kaç dakika yerel saat farkı vardır?","76","45","60","120","Arada 19 meridyen var ve her meridyen 4 dakikalık fark demek."]
]],

bilim:[[
["Güneş'e en yakın gezegen hangisidir?","Merkür","Venüs","Mars","Dünya","Buna rağmen en sıcak gezegen Venüs'tür. Kalın atmosferi ısıyı hapseder."],
["İnsan vücudunun en büyük organı hangisidir?","Deri","Karaciğer","Akciğer","Beyin","Yetişkin birinin derisi yaklaşık iki metrekare yer kaplar."],
["Bitkiler fotosentez için havadan hangi gazı alır?","Karbondioksit","Oksijen","Azot","Hidrojen","Karşılığında oksijen açığa çıkar."],
["Dinozorların yok oluşu en çok hangi olaya bağlanır?","Göktaşı çarpmasına","Buzul çağına","Salgın hastalığa","Güneş patlamasına","Çarpmanın krateri Meksika'da, Yucatán Yarımadası'nın altındadır."],
["Yetişkin bir insanda kaç kemik vardır?","206","156","256","306","Bebekler 300'e yakın kemikle doğar, bir kısmı büyürken kaynaşır."],
["Hangisi memelidir?","Yunus","Köpekbalığı","Ton balığı","Denizatı","Yavrusunu sütle besler ve nefes almak için yüzeye çıkar."],
["Düşen elma hikâyesiyle anılan bilim insanı kimdir?","Isaac Newton","Galileo Galilei","Albert Einstein","Johannes Kepler","Elmanın düştüğünü gördüğünü kendisi anlattı. Kafasına düştüğü kısım sonradan eklendi."],
["Ses hangisinde yayılamaz?","Boşlukta","Suda","Çelikte","Camda","Ses ilerlemek için maddeye ihtiyaç duyar. Bu yüzden uzayda patlama sesi duyulmaz."],
["Kana kırmızı rengini veren madde hangisidir?","Hemoglobin","Melanin","Klorofil","Keratin","İçindeki demir, oksijeni taşır."],
["Güneş ışığı Dünya'ya yaklaşık ne kadar sürede ulaşır?","8 dakikada","8 saniyede","8 saatte","1 günde","Yani Güneş'i her zaman 8 dakika önceki hâliyle görürüz."]
],[
["Penisilini kim keşfetti?","Alexander Fleming","Louis Pasteur","Robert Koch","Edward Jenner","1928'de tatilden dönünce, küflenmiş bir kapta bakterilerin öldüğünü fark etti."],
["Periyodik tabloda Au hangi elementtir?","Altın","Gümüş","Alüminyum","Argon","Simge, altının Latince adı aurum'dan gelir."],
["İki ayrı bilim dalında Nobel kazanan ilk kişi kimdir?","Marie Curie","Albert Einstein","Niels Bohr","Ernest Rutherford","1903'te fizik, 1911'de kimya ödülünü aldı. Defterleri hâlâ radyoaktif."],
["Hangisi DNA'da bulunmaz?","Urasil","Adenin","Guanin","Sitozin","Urasil RNA'dadır. DNA'da onun yerini timin alır."],
["Yoğunluğu sudan düşük olan gezegen hangisidir?","Satürn","Jüpiter","Neptün","Uranüs","Yeterince büyük bir okyanus olsaydı üstünde yüzerdi."],
["Bir ahtapotun kaç kalbi vardır?","3","1","2","8","Kanı da mavidir, çünkü oksijeni demirle değil bakırla taşır."],
["Mutlak sıfır yaklaşık kaç santigrat derecedir?","−273","−100","−196","−459","−459 aynı sıcaklığın Fahrenheit karşılığıdır. −196'da ise azot kaynar."],
["Schrödinger'in kedisi hangi alanla ilgilidir?","Kuantum mekaniği","Görelilik","Genetik","Termodinamik","Deney hiç yapılmadı. Schrödinger bir yorumun ne kadar tuhaf olduğunu göstermek istiyordu."],
["Ekmek hamurunu kabartan gaz hangisidir?","Karbondioksit","Oksijen","Azot","Metan","Mayalar şekeri yerken bu gazı çıkarır."],
["Gök gürültüsü neden oluşur?","Hava aniden ısınıp genleştiği için","Bulutlar çarpıştığı için","Yağmur damlaları donduğu için","Rüzgâr yön değiştirdiği için","Yıldırımın geçtiği hava, Güneş'in yüzeyinden birkaç kat daha sıcak olur."]
],[
["Evrenin yaşı yaklaşık kaç milyar yıldır?","13,8","4,5","9,2","21,6","4,5 milyar yıl, Dünya'nın yaşına yakındır."],
["Aziz Sancar Nobel'i hangi konudaki çalışmasıyla aldı?","DNA onarımı","Gen düzenleme","mRNA aşıları","Protein katlanması","2015 kimya ödülünü Tomas Lindahl ve Paul Modrich ile paylaştı."],
["2012'de CERN'de gözlenen ve kütleyle ilişkilendirilen parçacık hangisidir?","Higgs bozonu","Nötrino","Gluon","Pozitron","Kuram 1964'te ortaya atılmıştı. Kanıtı yaklaşık elli yıl sürdü."],
["Yoğun atmosferi olan Titan hangi gezegenin uydusudur?","Satürn","Jüpiter","Uranüs","Neptün","Yüzeyinde sıvı metan gölleri vardır."],
["Deli dana hastalığına yol açan prionlar nedir?","Yanlış katlanmış proteinler","Küçük virüsler","Tek hücreli mantarlar","Dirençli bakteriler","Genetik malzemeleri olmadığı hâlde çoğalabilirler."],
["Fermat'nın Son Teoremi'ni kim kanıtladı?","Andrew Wiles","Grigori Perelman","Terence Tao","Paul Erdős","Perelman, Poincaré varsayımını kanıtladı ve bir milyon dolarlık ödülü reddetti."],
["Mohs ölçeği neyi ölçer?","Minerallerin sertliğini","Depremin şiddetini","Rüzgârın hızını","Biberin acılığını","En yüksek değer olan 10 elmasa aittir."],
["Hangi gezegen, diğerlerinin çoğuna göre ters yönde döner?","Venüs","Mars","Satürn","Merkür","Orada Güneş batıdan doğar. Bir günü de bir yılından uzundur."],
["Entropinin artışını hangi yasa anlatır?","Termodinamiğin ikinci yasası","Termodinamiğin birinci yasası","Newton'ın üçüncü yasası","Kepler'in ikinci yasası","Sıcak çayın kendiliğinden soğuyup hiç kendiliğinden ısınmaması bu yüzdendir."],
["Ada Lovelace'ın 1843'te program yazdığı makine hangisiydi?","Analitik Makine","ENIAC","Enigma","Colossus","Babbage'ın tasarladığı makine hiç tamamlanmadı. Ada, şair Lord Byron'ın kızıydı."]
]],

spor:[[
["Erkekler Dünya Kupası'nı en çok kazanan ülke hangisidir?","Brezilya","Almanya","İtalya","Arjantin","Beş kez kazandı: 1958, 1962, 1970, 1994 ve 2002."],
["Olimpiyat bayrağında kaç halka vardır?","5","4","6","7","Halkalar beş kıtanın birliğini anlatır."],
["Michael Jordan altı NBA şampiyonluğunu hangi takımla kazandı?","Chicago Bulls","Los Angeles Lakers","Boston Celtics","New York Knicks","İki kez üst üste üçer şampiyonluk aldı, arada beyzbol oynadı."],
["Galatasaray 2000'de hangi kupayı kazandı?","UEFA Kupası","Şampiyonlar Ligi","Kupa Galipleri Kupası","Intertoto Kupası","Finalde Arsenal'i penaltılarda geçti. Aynı yıl Süper Kupa'yı da aldı."],
["Cep Herkülü lakaplı halterci kimdir?","Naim Süleymanoğlu","Halil Mutlu","Hamza Yerlikaya","Taner Sağır","1988, 1992 ve 1996'da olimpiyat altını kazandı."],
["Usain Bolt hangi ülke adına koştu?","Jamaika","ABD","Bahamalar","Trinidad ve Tobago","100 metreyi 2009'da 9,58 saniyede koştu."],
["Fransa Bisiklet Turu'nda lider hangi renk mayo giyer?","Sarı","Yeşil","Pembe","Kırmızı","Pembe mayo İtalya, kırmızı mayo İspanya Turu'nun liderine aittir."],
["Wimbledon hangi zeminde oynanır?","Çim","Toprak","Sert zemin","Halı","Oyuncuların beyaz giymesi zorunludur."],
["Filenin Sultanları hangi sporun millî takımıdır?","Voleybol","Basketbol","Hentbol","Tenis","2023'te hem Milletler Ligi'ni hem Avrupa Şampiyonası'nı kazandılar."],
["Muhammed Ali'nin doğumdaki adı neydi?","Cassius Clay","Joe Frazier","George Foreman","Sonny Liston","Diğer üçü ringde yendiği rakipleridir."]
],[
["Bir maraton kaç kilometredir?","42,195","40,000","38,600","45,500","Bu mesafe ilk kez 1908 Londra Olimpiyatları'nda koşuldu."],
["Toprak zeminde oynanan büyük tenis turnuvası hangisidir?","Roland Garros","Wimbledon","Avustralya Açık","ABD Açık","Rafael Nadal burada 14 kez şampiyon oldu."],
["1986'daki \"Tanrı'nın Eli\" golünü kim attı?","Diego Maradona","Pelé","Zico","Michel Platini","Aynı maçta, dört dakika sonra yüzyılın golü seçilen golü attı."],
["Türkiye 2002 Dünya Kupası'nı kaçıncı bitirdi?","Üçüncü","İkinci","Dördüncü","Beşinci","Üçüncülük maçında Hakan Şükür 11. saniyede gol attı. Kupa tarihinin en hızlısı."],
["Lewis Hamilton 2020'de hangi pilotun şampiyonluk rekorunu egale etti?","Michael Schumacher","Ayrton Senna","Alain Prost","Juan Manuel Fangio","İkisinin de o gün yedi şampiyonluğu vardı."],
["Satrançta yalnızca çapraz giden taş hangisidir?","Fil","Kale","At","Vezir","At ise diğer taşların üzerinden atlayabilen tek taştır."],
["NBA'de bir maçta 100 sayı atan oyuncu kimdir?","Wilt Chamberlain","Kobe Bryant","Michael Jordan","Kareem Abdul-Jabbar","Maç 1962'de oynandı ve televizyondan yayımlanmadı."],
["Olimpiyatlarda en çok altın madalya kazanan sporcu kimdir?","Michael Phelps","Carl Lewis","Usain Bolt","Mark Spitz","Phelps'in 23'ü altın, toplam 28 olimpiyat madalyası var."],
["Kırkpınar yağlı güreşleri hangi ilimizde yapılır?","Edirne","Bursa","Balıkesir","Kırklareli","Festival, 2010'dan beri UNESCO'nun kültürel miras listesinde."],
["Bowlingde bir oyunda alınabilecek en yüksek puan kaçtır?","300","200","250","500","Bunun için arka arkaya 12 strike atmak gerekir."]
],[
["Türkiye'ye ilk olimpiyat altınını kim kazandırdı?","Yaşar Erkan","Gazanfer Bilge","Yaşar Doğu","Celal Atik","1936 Berlin'de güreşte kazandı. Diğer üçünün altını 1948 Londra'da geldi."],
["1904 olimpiyat maratonunda bitişe ilk varan Fred Lorz neden ceza aldı?","Arabaya bindiği için","Sahte isimle yarıştığı için","Rakibini ittiği için","Yanlış yoldan koştuğu için","Tozlu ve kavurucu yarışı 32 koşucudan yalnızca 14'ü bitirdi."],
["Fosbury tekniği hangi branşta kullanılır?","Yüksek atlama","Sırıkla atlama","Gülle atma","Kule atlama","Dick Fosbury çıtayı sırtüstü geçerek 1968'de altın aldı."],
["İlk Dünya Kupası'nı hangi ülke kazandı?","Uruguay","Arjantin","Brezilya","İtalya","1930'da kendi evinde, finalde Arjantin'i 4-2 yendi."],
["Snooker'da serbest top olmadan yapılabilecek en yüksek seri kaçtır?","147","140","155","180","Serbest topla sınır 155'e çıkar. 180, dartta üç okla alınan en yüksek puandır."],
["Nadia Comăneci 1976'da 10 tam puan aldığında tabelada ne yazdı?","1.00","0.00","9.99","99.9","Tabela 10.00 yazamıyordu, çünkü kimsenin tam puan alacağı düşünülmemişti."],
["1963'te Ballon d'Or kazanan kaleci kimdir?","Lev Yaşin","Dino Zoff","Gordon Banks","Sepp Maier","Koyu renk forması yüzünden ona Kara Panter ya da Kara Örümcek denirdi."],
["Antik Olimpiyatlarda kazanana ne verilirdi?","Zeytin dalından bir taç","Altın madalya","Defneden bir taç","Gümüş bir kupa","Defne tacı, Delfi'deki Pythia Oyunları'nın ödülüydü."],
["Ali ile Foreman'ın \"Rumble in the Jungle\" maçı nerede yapıldı?","Zaire","Filipinler","Jamaika","Nijerya","Bugünkü Kongo Demokratik Cumhuriyeti. Filipinler'deki maç Thrilla in Manila'dır."],
["Süreyya Ayhan 2002'de hangi mesafede Avrupa şampiyonu oldu?","1500 metre","400 metre","5000 metre","Maraton","Bir yıl sonra Paris'te dünya ikincisi oldu."]
]]
};
