/* Bilgi yarışması soruları. index.html ve kick.html aynı dosyayı okur.
   Her kategoride üç liste var: kolay, orta, zor.
   Her satır: ["Soru", "Doğru cevap", "Yanlış", "Yanlış", "Yanlış", "Cevaptan sonra çıkan kısa bilgi", "Parça|Sanatçı|Deezer numarası"]
   Son öğe soruyla ilgili müziktir, arkada çalar. Deezer numarası parçanın linkindeki sayıdır. Müzik istenmezse yazılmaz.
   Yeni soru eklemek için ilgili listeye bir satır yazmak yeterli. Şıkların sırası oyunda karışır. */
window.SORULAR={

film:[[
["Titanic'te Jack Dawson'ı kim canlandırdı?","Leonardo DiCaprio","Brad Pitt","Matt Damon","Johnny Depp","Jack'in Rose'u çizdiği sahnede görünen eller yönetmen James Cameron'a aittir.","My Heart Will Go On|Céline Dion|14552280"],
["Aslan Kral'da Simba'nın babasının adı nedir?","Mufasa","Scar","Rafiki","Zazu","Mufasa'nın orijinal sesi James Earl Jones'tur. Darth Vader'ı da o seslendirdi.","Circle of Life|Carmen Twillie|24307571"],
["Matrix'te Neo gerçeği öğrenmek için hangi renk hapı seçer?","Kırmızı","Mavi","Yeşil","Beyaz","Maviyi seçseydi her şeyi unutup yatağında uyanacaktı.","Clubbed to Death|Robert D|123491176"],
["Hababam Sınıfı'nda İnek Şaban'ı kim oynadı?","Kemal Sunal","Halit Akçatepe","Tarık Akan","Şener Şen","Film, Rıfat Ilgaz'ın aynı adlı eserinden uyarlandı.","Hababam Sınıfı|Melih Kibar|89818865"],
["Jaws'ta kasabayı korkuya boğan hayvan hangisidir?","Köpekbalığı","Katil balina","Ahtapot","Timsah","Mekanik köpekbalığı çekimlerde sürekli bozulunca Spielberg onu az gösterdi. Gerilim de buradan doğdu.","Main Title|John Williams|93631710"],
["Geleceğe Dönüş'te zaman makinesi hangi arabadan yapılmıştır?","DeLorean","Ford Mustang","Cadillac","Chevrolet Camaro","Zamanda yolculuk için saatte 88 mile çıkması gerekir.","The Power Of Love|Huey Lewis & The News|3116046"],
["Kayıp Balık Nemo'da Nemo hangi tür balıktır?","Palyaço balığı","Japon balığı","Melek balığı","Balon balığı","Babası Marlin onu bulmak için Sidney'e kadar gider.","Nemo Egg (Main Title)|Thomas Newman|5167350"],
["Babam ve Oğlum'u kim yönetti?","Çağan Irmak","Ferzan Özpetek","Yavuz Turgul","Nuri Bilge Ceylan","2005 yapımı film, 12 Eylül 1980 darbesinin bir ailede bıraktığı izleri anlatır.","Anlamazdın|Ayla Dikmen|120129214"],
["Harry Potter'da Hogwarts trenine hangi perondan binilir?","Dokuz üç çeyrek","Yedi buçuk","On bir çeyrek","On iki buçuk","Londra'daki King's Cross garında bugün duvara gömülü bir bagaj arabası durur.","Hedwig's Theme|John Williams|661779"],
["Karayip Korsanları'nda Jack Sparrow'un gemisinin adı nedir?","Siyah İnci","Uçan Hollandalı","Sessiz Mary","Kraliçe Anne'in İntikamı","Uçan Hollandalı, Davy Jones'un gemisidir.","He's a Pirate|Klaus Badelt|24206451"]
],[
["Yüzüklerin Efendisi: Kralın Dönüşü kaç Oscar kazandı?","11","7","9","13","Aday olduğu 11 dalın hepsini aldı. Rekoru Ben-Hur ve Titanic'le paylaşıyor.","Concerning Hobbits|Howard Shore|14628816"],
["Ucuz Roman'ın (Pulp Fiction) yönetmeni kimdir?","Quentin Tarantino","Guy Ritchie","David Fincher","Martin Scorsese","Film 1994'te Cannes'da Altın Palmiye kazandı.","Misirlou|Dick Dale|1582164192"],
["Başlangıç'ta (Inception) Cobb, rüyada olup olmadığını hangi nesneyle anlar?","Topaç","Zar","Poker fişi","Satranç taşı","Zar Arthur'un, satranç taşı Ariadne'nin, poker fişi Eames'in totemidir.","Time|Hans Zimmer|6524423"],
["Dili İngilizce olmayıp en iyi film Oscar'ını alan ilk film hangisidir?","Parazit","Roma","Hayat Güzeldir","Kaplan ve Ejderha","Bong Joon-ho aynı gece en iyi yönetmen ödülünü de aldı.","Hooray for Hollywood (with Frank DeVol & His Orchestra)|Doris Day|1068168"],
["Schindler'in Listesi'nde siyah beyaz görüntünün içinde renkli görünen ayrıntı hangisidir?","Küçük bir kızın kırmızı paltosu","Bir subayın mavi atkısı","Raydaki yeşil vagon","Schindler'in sarı kravatı","Spielberg bu rengi, herkesin gördüğü ama görmezden geldiği felaketi anlatmak için kullandı.","Theme From Schindler's List|John Williams|6066638"],
["Kuzuların Sessizliği'nde Hannibal Lecter'ı kim canlandırdı?","Anthony Hopkins","Gary Oldman","Jack Nicholson","Robert De Niro","Film, yönetmen, senaryo ve iki başrol Oscar'ı dahil beş büyük ödülü birden aldı.","Goodbye Horses|Q Lazzarus|372714321"],
["Nuri Bilge Ceylan hangi filmiyle Altın Palmiye kazandı?","Kış Uykusu","Uzak","Ahlat Ağacı","Bir Zamanlar Anadolu'da","Ödül 2014'te geldi. Türkiye'nin ilk Altın Palmiye'sini 1982'de Yol almıştı.","Piano Sonata No. 20 in a Major, D. 959 - II. Andantino|Franz Schubert|410625422"],
["Esaretin Bedeli ile Yeşil Yol'un ortak noktası nedir?","İkisi de Stephen King uyarlaması","İkisinde de Tom Hanks oynuyor","İkisini de Spielberg yönetti","İkisi de en iyi film Oscar'ı aldı","İkisini de Frank Darabont yönetti.","Shawshank Prison (Stoic Theme)|Thomas Newman|4273195"],
["Duş sahnesiyle ünlü Sapık'ı (Psycho) kim yönetti?","Alfred Hitchcock","Orson Welles","Stanley Kubrick","Billy Wilder","Sahne birkaç dakika sürer ama çekimi yedi gün tuttu.","The Murder|Bernard Herrmann|123818686"],
["Eşkıya'da Baran'ı kim canlandırdı?","Şener Şen","Uğur Yücel","Haluk Bilginer","Çetin Tekindor","Yavuz Turgul'un 1996 yapımı filmi, seyirciyi yeniden yerli filmlere çekti.","Fırat Ağıtı|Erkan Ogur|1405745"]
],[
["Yurttaş Kane'de Kane'in son sözü olan \"Rosebud\" nedir?","Çocukluğundaki kızak","Annesinin adı","İlk gazetesi","Bir yarış atı","Filmde kimse cevabı bulamaz, yalnızca seyirci öğrenir.","Citizen Kane: Prelude|Bernard Herrmann|1703284887"],
["Kurosawa'nın Yedi Samuray'ı hangi western'e uyarlandı?","The Magnificent Seven","The Wild Bunch","High Noon","A Fistful of Dollars","A Fistful of Dollars da Kurosawa'dan gelir ama onun kaynağı Yojimbo'dur.","Seven Samurai|Fumio Hayasaka|1171041032"],
["2001: Uzay Macerası'nda gemiyi yöneten bilgisayarın adı nedir?","HAL 9000","Skynet","Deep Thought","MU-TH-UR 6000","HAL kapanırken Daisy Bell'i söyler. Bir bilgisayara 1961'de gerçekten bu şarkı söyletilmişti.","Also sprach Zarathustra, Op. 30: I. Prelude. Sonnenaufgang|Berliner Philharmoniker|66644254"],
["Yol'un senaryosunu hapisteyken yazan sinemacı kimdir?","Yılmaz Güney","Şerif Gören","Metin Erksan","Ömer Lütfi Akad","Filmi, Güney'in ayrıntılı notlarıyla Şerif Gören çekti.","Yol|Zulfu Livaneli|3273132331"],
["Blade Runner hangi yazarın romanından uyarlandı?","Philip K. Dick","Isaac Asimov","Ray Bradbury","Arthur C. Clarke","Romanın adı Androidler Elektrikli Koyun Düşler mi?","Blade Runner (End Titles)|Vangelis|691115"],
["Metin Erksan'ın Susuz Yaz'ı 1964'te hangi festivalin büyük ödülünü aldı?","Berlin","Cannes","Venedik","Locarno","Altın Ayı, Türk sinemasının uluslararası alandaki ilk büyük ödülüydü.","Koyun Gelir Yata Yata|Ruhi Su|81855590"],
["Hangi aktör üç kez en iyi erkek oyuncu Oscar'ı kazandı?","Daniel Day-Lewis","Marlon Brando","Tom Hanks","Dustin Hoffman","Ödüller Sol Ayağım, Kan Dökülecek ve Lincoln ile geldi.","There's No Business Like Show Business|Ethel Merman|124191938"],
["Bergman'ın Yedinci Mühür'ünde şövalye, Ölüm ile ne oynar?","Satranç","Zar","Tavla","Kâğıt","Şövalye oyunu uzatarak ölümünü geciktirmeye çalışır.","Requiem: IIa. Dies irae|Berliner Philharmoniker|65370678"],
["Oscar kazanan ilk siyah oyuncu kimdir?","Hattie McDaniel","Sidney Poitier","Dorothy Dandridge","Paul Robeson","Rüzgâr Gibi Geçti ile kazandı. Törende ayrımcılık yüzünden ayrı bir masada oturtuldu.","Summertime|Billie Holiday & Her Orchestra|7511777"],
["Sesli sinema çağını başlattığı kabul edilen 1927 yapımı film hangisidir?","Caz Şarkıcısı","Metropolis","Şafak","Altına Hücum","Filmin büyük bölümü yine de sessizdir, eşzamanlı ses yalnızca bazı sahnelerde vardır.","Rhapsody in Blue|George Gershwin|1130688"]
]],

dizi:[[
["Friends'te grubun buluştuğu kafenin adı nedir?","Central Perk","MacLaren's","Monk's Café","Cheers","MacLaren's How I Met Your Mother'ın, Monk's Seinfeld'in mekânıdır.","I'll Be There for You|The Rembrandts|769477"],
["Breaking Bad'de Walter White hangi dersin öğretmenidir?","Kimya","Fizik","Biyoloji","Matematik","Takma adı Heisenberg ise ünlü bir fizikçiden gelir.","Breaking Bad Main Title Theme (Extended)|Dave Porter|69838319"],
["Game of Thrones'ta Stark ailesinin armasında hangi hayvan vardır?","Ulukurt","Aslan","Geyik","Ejderha","Aslan Lannister'ların, geyik Baratheon'ların, ejderha Targaryen'lerin arması.","Main Title|Ramin Djawadi|117729426"],
["La Casa de Papel'de soyguncular takma ad olarak ne kullanır?","Şehir adları","Renkler","Gezegenler","Hayvan adları","Renk adlarını kullananlar, Tarantino'nun Rezervuar Köpekleri'ndeki soygunculardır.","My Life Is Going On|Cecilia Krull|3260668671"],
["Stranger Things'te Eleven'ın en sevdiği yiyecek nedir?","Waffle","Pizza","Dondurma","Patates kızartması","Özellikle Eggo marka dondurulmuş waffle'ları sever.","Stranger Things|Kyle Dixon & Michael Stein|130871168"],
["Avrupa Yakası'nda Burhan Altıntop'u kim canlandırdı?","Engin Günaydın","Ata Demirer","Peker Açıkalın","Levent Üzümcü","Ata Demirer dizide Volkan'ı, Levent Üzümcü Cem'i oynadı.","İstanbul'da Sonbahar|Teoman|531237491"],
["Sherlock'ta Holmes ile Watson'ın evi hangi sokaktadır?","Baker Street","Oxford Street","Downing Street","Abbey Road","Kapı numarası 221B'dir. Sokakta bugün bir Sherlock Holmes Müzesi var.","The Game is On|David Arnold|3507519751"],
["Squid Game'de oynanan ilk oyun hangisidir?","Kırmızı ışık, yeşil ışık","Halat çekme","Misket","Cam köprü","Oyundaki dev bebek, Kore'nin eski ders kitaplarındaki Younghee'den esinlendi.","Way Back then|jung jaeil|1744505937"],
["Kurtlar Vadisi'nde Polat Alemdar'ı kim canlandırdı?","Necati Şaşmaz","Oktay Kaynarca","Kenan Çoban","Kenan İmirzalıoğlu","Oktay Kaynarca Süleyman Çakır'ı, Kenan Çoban Abdülhey'i oynadı.","Cendere 2001|Gökhan Kırdar|4151998292"],
["The Simpsons'ta Homer nerede çalışır?","Nükleer santralde","Bira fabrikasında","Donut dükkânında","Otobüs garajında","Patronu Bay Burns, Homer'ın adını yıllardır aklında tutamaz.","Main Title Theme|Danny Elfman|2786250902"]
],[
["The Office'in (ABD) geçtiği kâğıt şirketinin adı nedir?","Dunder Mifflin","Initech","Sterling Cooper","Vandelay Industries","Vandelay Seinfeld'den, Sterling Cooper Mad Men'den.","The Office (Main Theme)|The Office Band|11967189"],
["Lost'ta adaya düşen Oceanic uçağının sefer sayısı kaçtır?","815","316","108","777","8 ve 15, dizinin ünlü sayılarının da arasındadır: 4, 8, 15, 16, 23, 42.","Life And Death|Michael Giacchino|119872742"],
["Leyla ile Mecnun'da İsmail Abi sahilde neyi bekler?","Bir gemiyi","Bir treni","Bir mektubu","Bir balonu","\"O gemi bir gün gelecek\" sözü diziden çıkıp günlük dile yerleşti.","Yokluğunda|Leyla The Band|3752734912"],
["Behzat Ç. hangi şehirde geçer?","Ankara","İzmir","İstanbul","Eskişehir","Dizi, Emrah Serbes'in romanlarından uyarlandı.","Sayende|Cem Kısmet - Pilli Bebek|72767297"],
["The Crown hangi hükümdarın hayatını anlatır?","II. Elizabeth","Victoria","I. Elizabeth","VIII. Henry","Kraliçeyi sırayla Claire Foy, Olivia Colman ve Imelda Staunton oynadı.","The Crown Main Title|Hans Zimmer|4350772332"],
["Dexter'ın Miami polisindeki işi nedir?","Kan izi uzmanı","Adli tıp doktoru","Cinayet dedektifi","Parmak izi memuru","Gündüz kan izlerini inceler, gece kendi kurallarına göre öldürür.","Dexter Main Title|Rolfe Kent|1103540622"],
["Peaky Blinders hangi şehirde geçer?","Birmingham","Manchester","Liverpool","Londra","Çetenin adı, kasketlere saklandığı söylenen jiletlere bağlanır. Tarihçiler bu hikâyeye şüpheyle bakıyor.","Red Right Hand|Nick Cave & The Bad Seeds|3782900242"],
["Black Mirror'ın adı neye gönderme yapar?","Kapalı bir ekrana","Kırık bir gözlüğe","Bir kara deliğe","Eski bir büyü kitabına","Yaratıcısı Charlie Brooker, kapanan ekranların soğuk ve kara bir aynaya benzediğini söyler.","Anyone Who Knows What Love Is (Will Understand)|Irma Thomas|11219974"],
["Ezel hangi klasik romandan esinlendi?","Monte Kristo Kontu","Sefiller","Suç ve Ceza","Kırmızı ve Siyah","İhanete uğrayan Ömer, yeni bir yüz ve isimle intikam için geri döner.","Eyşan Unutamıyorum|Toygar Işıklı|17999590"],
["Saul Goodman'ın gerçek adı nedir?","Jimmy McGill","Howard Hamlin","Mike Ehrmantraut","Ted Beneke","Takma ad, \"It's all good, man\" sözünün okunuşundan gelir.","Better Call Saul Main Title Theme (Extended)|Little Barrie|134797774"]
],[
["David Lynch, Twin Peaks'i kiminle birlikte yarattı?","Mark Frost","Chris Carter","Rod Serling","Angelo Badalamenti","Badalamenti dizinin müziklerini yaptı. Chris Carter The X-Files'ın yaratıcısıdır.","Twin Peaks Theme (Instrumental)|Angelo Badalamenti|7337260"],
["Chernobyl'de anlatılan Valeriy Legasov'un asıl uzmanlık alanı neydi?","Kimya","Nükleer fizik","Tıp","Jeoloji","Ulana Khomyuk ise gerçekte yoktu. Kazada çalışan birçok bilim insanını temsil ediyordu.","Bridge of Death|Hildur Guðnadóttir|685828172"],
["The Sopranos'ta Tony'nin psikiyatristi kimdir?","Dr. Melfi","Dr. Crane","Dr. Weston","Dr. Cuddy","Lorraine Bracco'ya önce Carmela rolü düşünülmüştü, o Melfi'yi istedi.","Woke Up This Morning|Alabama 3|1763184957"],
["The Wire hangi şehirde geçer?","Baltimore","Chicago","Detroit","Philadelphia","Yaratıcısı David Simon bu şehirde yıllarca polis muhabirliği yaptı.","Way Down in the Hole|The Blind Boys Of Alabama|736732"],
["Fleabag'de ana karakterin kameraya baktığını fark eden kişi kimdir?","Rahip","Kız kardeşi","Babası","Vaftiz annesi","\"Az önce nereye gittin?\" sorusu, ikinci sezonun en çok konuşulan anlarından oldu.","This Feeling|Alabama Shakes|1070165032"],
["TRT'de 1975'te yayımlanan Aşk-ı Memnu'yu kim yönetti?","Halit Refiğ","Atıf Yılmaz","Metin Erksan","Ömer Lütfi Akad","Bihter'i Müjde Ar oynadı. Dizi, televizyondaki ilk büyük roman uyarlamalarındandır.","Aşk-ı Memnu Jenerik Müziği|Toygar Işıklı|64956804"],
["Mad Men'de Don Draper'ın gerçek adı nedir?","Dick Whitman","Pete Campbell","Roger Sterling","Bert Cooper","Adını Kore Savaşı'nda ölen üsteğmeninden aldı.","A Beautiful Mine|RJD2|1885522"],
["Doctor Who ilk kez hangi yıl yayımlandı?","1963","1955","1971","1980","İlk bölüm, Kennedy suikastının ertesi günü ekrana geldi.","The Doctor's Theme|Murray Gold|3507373811"],
["The X-Files'ta Mulder'ın ofisindeki posterde ne yazar?","I Want to Believe","Trust No One","The Truth Is Out There","Deny Everything","The Truth Is Out There ise jeneriğin sonunda çıkan cümledir.","Materia Primoris: The X-Files Theme (Main Title)|Mark Snow|3910006"],
["Severance'taki şirketin adı nedir?","Lumon","Hooli","Delos","Massive Dynamic","Hooli Silicon Valley'den, Delos Westworld'den, Massive Dynamic Fringe'den.","Main Titles|Theodore Shapiro|1644141492"]
]],

anime:[[
["Naruto'nun içine hangi yaratık mühürlenmiştir?","Dokuz kuyruklu tilki","Tek kuyruklu rakun","İki kuyruklu kedi","Üç başlı ejderha","Adı Kurama'dır. Zamanla düşmandan yol arkadaşına dönüşür.","Blue Bird|Ikimonogakari|121134202"],
["One Piece'te Luffy'nin yediği meyve ona ne yapar?","Vücudunu lastik gibi esnetir","Onu ateşe dönüştürür","Onu görünmez yapar","Ona uçma gücü verir","Şeytan meyvesi yiyen herkes gibi artık yüzemez.","We Are!|Hiroshi Kitadani|3033808841"],
["Death Note'ta defteri insan dünyasına bırakan ölüm tanrısı kimdir?","Ryuk","Rem","Near","Misa","Bunu can sıkıntısından yapar. En sevdiği şey elmadır.","the WORLD|Nightmare|2665292552"],
["Dragon Ball'da dilek dilemek için kaç top toplamak gerekir?","7","5","9","12","Yedi top bir araya gelince ejderha Shenron ortaya çıkar.","Cha-La Head-Cha-La|Kageyama Hironobu|1576033002"],
["Pokémon'da Pikachu hangi türdendir?","Elektrik","Ateş","Su","Çimen","Ash'in Pikachu'su Poké Ball'a girmeyi sevmez, omuzda gezer.","Pokémon Theme-New Studio Recording|Jason Paige|433396562"],
["Attack on Titan'da insanlar titanlardan nasıl korunur?","Dev surların içinde yaşayarak","Yer altına inerek","Uçan adalara çıkarak","Denizin ortasına yerleşerek","Surlar dıştan içe Maria, Rose ve Sina adını taşır.","Guren No Yumiya|Linked Horizon|472698952"],
["Ruhların Kaçışı'nda Chihiro'nun anne babası neye dönüşür?","Domuza","Kurbağaya","Kargaya","Taşa","Miyazaki'nin filmi 2003'te en iyi animasyon Oscar'ını aldı.","One Summer's Day|Joe Hisaishi|879780582"],
["Fullmetal Alchemist'te Elric kardeşler neyi geri kazanmak ister?","Bedenlerini","Anılarını","Krallıklarını","Çalınan kitaplarını","Annelerini diriltmeye çalışırken Edward kolunu ve bacağını, Alphonse bütün bedenini kaybetti.","Again|yui|975952742"],
["Demon Slayer'da Tanjiro'nun iblise dönüşen kız kardeşi kimdir?","Nezuko","Kanao","Shinobu","Mitsuri","Ağzındaki bambu, birini ısırmasını önlemek içindir.","Gurenge|LiSA|1093334492"],
["Komşum Totoro'nun yönetmeni kimdir?","Hayao Miyazaki","Makoto Shinkai","Satoshi Kon","Akira Toriyama","Totoro o kadar sevildi ki Studio Ghibli'nin logosuna girdi.","My Neighbour TOTORO|Joe Hisaishi|879780702"]
],[
["Akira Toriyama hangi serinin yaratıcısıdır?","Dragon Ball","Bleach","Naruto","One Piece","Bleach Tite Kubo'nun, Naruto Masashi Kishimoto'nun, One Piece Eiichiro Oda'nın eseri.","Chrono Trigger|Yasunori Mitsuda|2192149297"],
["Cowboy Bebop'ta \"Bebop\" nedir?","Bir uzay gemisi","Bir barın adı","Ekibin köpeği","Bir gezegen","Ekibin köpeğinin adı Ein'dir.","Tank!|Seatbelts|1006888182"],
["Neon Genesis Evangelion'da Shinji hangi Eva'yı kullanır?","Birim 01","Birim 00","Birim 02","Birim 03","00'ı Rei, 02'yi Asuka kullanır.","The Cruel Angel's Thesis|Yoko Takahashi|1143838252"],
["Your Name'de Mitsuha ile Taki'nin başına ne gelir?","Bedenleri yer değiştirir","Hafızaları silinir","Zamanda donarlar","Görünmez olurlar","Makoto Shinkai'nin filmi 2016'da Japonya'nın en çok izlenen filmi oldu.","Zenzenzense|Radwimps|545599342"],
["Hunter x Hunter'da Gon neden avcı olmak ister?","Babasını bulmak için","Zengin olmak için","Köyünü kurtarmak için","Kardeşini iyileştirmek için","Babası Ging, dünyaca tanınan bir avcıdır.","departure!|Masatoshi Ono|2665357712"],
["Fullmetal Alchemist'te simyanın temel yasası nedir?","Eşdeğer takas","Sonsuz enerji","Kan bağı","Üçlü denge","Bir şey elde etmek için aynı değerde bir şey vermek gerekir.","Melissa|Porno Graffitti|545698902"],
["JoJo'nun Tuhaf Macerası'nda ruhsal gücün görünür hâline ne denir?","Stand","Nen","Bankai","Chakra","Nen Hunter x Hunter'dan, bankai Bleach'ten, chakra Naruto'dan.","Roundabout|Yes|716219"],
["Tokyo Ghoul'da ghoul'lar sudan başka hangi içeceği içebilir?","Kahve","Süt","Yeşil çay","Portakal suyu","Hikâyenin merkezindeki Anteiku bu yüzden bir kafedir.","Unravel|TK from Ling tosite sigure|975968052"],
["Haikyuu!! hangi sporu anlatır?","Voleybol","Basketbol","Hentbol","Badminton","Haikyuu zaten Japoncada voleybol demektir.","Imagination|Spyair|1439536642"],
["Steins;Gate'te geçmişe mesaj gönderen makine hangi ev aletinden yapılmıştır?","Mikrodalga fırın","Buzdolabı","Çamaşır makinesi","Elektrikli süpürge","Geçmişe giden bu mesajlara D-Mail denir.","Hacking to the Gate|Kanako Ito|3584685331"]
],[
["1988 yapımı Akira hangi yılda geçer?","2019","1999","2049","2077","Filmde kent 2020 Olimpiyatları'na hazırlanır. Tokyo yıllar sonra gerçekten 2020'ye seçildi.","KANEDA Remixed by Makoto Kubota|Geinoh Yamashirogumi|2929898311"],
["Ghost in the Shell'de Binbaşı Kusanagi nerede görev yapar?","9. Şube","4. Şube","6. Şube","13. Şube","1995 yapımı film, Matrix'in yaratıcılarına doğrudan ilham verdi.","Utai IV: Reawakening|Kenji Kawai|1899980287"],
["1963'te yayına girip haftalık anime dizisi düzenini başlatan yapım hangisidir?","Astro Boy","Speed Racer","Lupin III","Sazae-san","Yaratıcısı Osamu Tezuka'ya Japonya'da manganın tanrısı denir.","Sukiyaki|Kyu Sakamoto|688445922"],
["Guinness'e göre en uzun süredir yayımlanan animasyon dizisi hangisidir?","Sazae-san","Doraemon","The Simpsons","Detective Conan","1969'dan beri pazar akşamları yayımlanıyor.","Blue Light Yokohama|Ayumi Ishida|2455213125"],
["Perfect Blue'da Mima oyuncu olmadan önce ne yapıyordu?","Pop şarkıcısıydı","Balerindi","Haber spikeriydi","Manga çiziyordu","Yönetmeni Satoshi Kon, gerçekle hayalin birbirine karıştığı filmleriyle tanınır.","Aoi Sangosho|Seiko Matsuda|976075122"],
["Berserk'in yaratıcısı kimdir?","Kentaro Miura","Naoki Urasawa","Takehiko Inoue","Hirohiko Araki","Urasawa Monster'ın, Inoue Slam Dunk'ın, Araki JoJo'nun yaratıcısıdır.","BERSERK-Forces-|Susumu Hirasawa|2439874845"],
["Monster'da Dr. Tenma'nın kurtardığı ve sonra peşine düştüğü çocuk kimdir?","Johan","Klaus","Viktor","Dieter","Hikâye, Almanya'nın Düsseldorf kentindeki bir hastanede başlar.","Kryptic|Kuniaki Haishima|1250023182"],
["Ateş Böceklerinin Mezarı'nı kim yönetti?","Isao Takahata","Hayao Miyazaki","Mamoru Hosoda","Satoshi Kon","Film Japonya'da Komşum Totoro ile birlikte, çift film olarak gösterime girdi.","When I Remember This Life|Joe Hisaishi|1120335202"],
["Cowboy Bebop ile Samurai Champloo'nun ortak yönetmeni kimdir?","Shinichiro Watanabe","Hideaki Anno","Mamoru Oshii","Masaaki Yuasa","İlkinin ruhunu caz, ikincisininkini hip hop belirler.","battlecry|Nujabes|2593430612"],
["Code Geass'ta Lelouch'un maskeli kimliğinin adı nedir?","Zero","Kira","Alucard","Char","Kira Death Note'tan, Char Gundam'dan, Alucard Hellsing'den.","Colors|Flow|976202432"]
]],

oyun:[[
["Super Mario'nun bilinen mesleği nedir?","Tesisatçı","Aşçı","Postacı","İtfaiyeci","1981'deki ilk oyununda, Donkey Kong'da marangozdu.","Super Mario Bros. Opus|Brian Tyler|2208355257"],
["Minecraft'ta sessizce yaklaşıp patlayan yaratık hangisidir?","Creeper","Enderman","İskelet","Zombi","Creeper, yanlış ölçülerle yapılmış bir domuz modelinden doğdu.","Sweden|C418|3765726752"],
["Hangisi GTA V'in oynanabilir üç ana karakterinden biri değildir?","Niko","Michael","Trevor","Franklin","Niko Bellic, GTA IV'ün ana karakteridir.","Welcome To Los Santos|Oh No|2023238017"],
["The Witcher 3'te kimi yönetiriz?","Geralt","Vesemir","Dandelion","Eskel","Seri, Polonyalı yazar Andrzej Sapkowski'nin kitaplarından doğdu.","Geralt Of Rivia|Marcin Przybyłowicz|448311842"],
["Pac-Man'i labirentte kimler kovalar?","Hayaletler","Örümcekler","Robotlar","Köpekler","Adları Blinky, Pinky, Inky ve Clyde.","PAC MAN CE BGM|Pac-Man|2428018975"],
["The Legend of Zelda'nın yeşil giysili kahramanının adı nedir?","Link","Zelda","Ganon","Navi","Zelda, çoğu oyunda kurtarılmaya çalışılan prensestir.","Rising Sun|T's MUSIC|2705667132"],
["God of War'ın kahramanı Kratos nerelidir?","Sparta","Atina","Truva","Roma","2018'deki oyunla Yunan mitolojisinden İskandinav mitolojisine geçti.","God of War|Bear McCreary|484077812"],
["The Last of Us'ta salgına ne yol açar?","Bir mantar","Bir virüs","Bir bakteri","Radyasyon","Cordyceps gerçekten var ve karıncaların davranışlarını ele geçiriyor.","The Last of Us|Gustavo Santaolalla|67770820"],
["Angry Birds'te kuşlar domuzlara neden kızgındır?","Yumurtalarını çaldıkları için","Yuvalarını yaktıkları için","Yemlerini yedikleri için","Şarkılarıyla alay ettikleri için","2009'da çıkan oyun, telefon oyunlarını herkese sevdiren yapımlardan oldu.","Angry Birds Theme|Ari Pulkkinen|1899511177"],
["Red Dead Redemption 2 hangi dönemde geçer?","Vahşi Batı'nın son yıllarında","İkinci Dünya Savaşı'nda","Orta Çağ'da","Yakın gelecekte","Hikâye 1899'da başlar.","Unshaken|D'Angelo|688442482"]
],[
["Tetris hangi ülkede geliştirildi?","Sovyetler Birliği","Japonya","Polonya","ABD","Aleksey Pajitnov oyunu 1984'te Moskova'da yazdı.","Connected (Yours Forever)|Hydelic|976896152"],
["Portal'da oyuncuya söz verilen ama yalan çıkan ödül nedir?","Pasta","Para","Tatil","Terfi","\"The cake is a lie\" internetin en bilinen şakalarından oldu.","Still Alive|Aperture Science Psychoacoustic Laboratories|3947010221"],
["Dark Souls'ta dinlenip can yenilenen yer neresidir?","Şenlik ateşi","Çadır","Kuyu","Melek heykeli","Orada dinlenince öldürdüğün düşmanların çoğu da geri gelir.","Majula|Motoi Sakuraba|3068156011"],
["BioShock'un geçtiği su altı şehrinin adı nedir?","Rapture","Columbia","Atlantis","Dunwall","Columbia, BioShock Infinite'in gökyüzündeki şehridir.","Beyond the Sea|Bobby Darin|3613860"],
["Half-Life'ın kahramanı Gordon Freeman'ın simgesi hangi alettir?","Levye","Balta","Çekiç","Kürek","Freeman bir fizikçidir ve oyun boyunca hiç konuşmaz.","Credits Closing Theme|Valve|3947008121"],
["Assassin's Creed II'nin kahramanı Ezio hangi şehirde doğdu?","Floransa","Roma","Venedik","Milano","Revelations oyununda yolu İstanbul'a düşer.","Ezio's Family|Jesper Kyd|4602681"],
["Mount & Blade'i yapan TaleWorlds hangi şehirde kuruldu?","Ankara","İzmir","İstanbul","Bursa","Seriyi Armağan Yavuz ile İpek Yavuz başlattı.","Camps Ready|Jan Valta|621681122"],
["Silent Hill 2'de James kasabaya neden gelir?","Ölmüş eşinden mektup aldığı için","Kızı kaybolduğu için","Miras kaldığı için","Bir cinayeti çözmek için","Kaybolan kızını arayan, ilk oyunun kahramanı Harry'dir.","Theme of Laura|Akira Yamaoka|621145402"],
["Cyberpunk 2077'de Johnny Silverhand'i kim canlandırır?","Keanu Reeves","Idris Elba","Norman Reedus","Mads Mikkelsen","Idris Elba, Phantom Liberty'de Solomon Reed rolündedir.","Never Fade Away|SAMURAI|718232982"],
["FromSoftware, Elden Ring'in dünyasını kurarken hangi yazarla çalıştı?","George R. R. Martin","Neil Gaiman","Brandon Sanderson","Andrzej Sapkowski","Martin, oyunun geçmişini ve mitolojisini yazdı.","Elden Ring|Tsukasa Saitoh|1892294737"]
],[
["Evler için üretilen ilk ticari oyun konsolu hangisidir?","Magnavox Odyssey","Atari 2600","ColecoVision","Famicom","1972'de çıktı. Renk katmak için televizyona şeffaf plastik levhalar yapıştırılıyordu.","Popcorn|Hot Butter|108312306"],
["Ünlü Konami kodu nasıl başlar?","Yukarı, yukarı","Sol, sağ","Aşağı, aşağı","A, B","Kodu, Gradius'u denerken zorlanan geliştirici Kazuhisa Hashimoto ekledi.","Vampire Killer|Konami Kukeiha Club|621145862"],
["Metal Gear Solid'de Psycho Mantis'i şaşırtmanın yolu nedir?","Kolu ikinci girişe takmak","Konsolu yeniden başlatmak","Televizyonun sesini kısmak","Oyunu kaydedip çıkmak","Mantis ayrıca hafıza kartını okuyup oynadığın oyunlar hakkında yorum yapar.","The Best Is Yet To Come|Aoife Ni Fhearraigh|621152642"],
["Shadow of the Colossus'ta kaç dev vardır?","16","8","12","24","Oyunda devlerden başka düşman yoktur.","The Opened Way|Kow Otani|1240329292"],
["\"Bir insanın doğasını ne değiştirebilir?\" sorusu hangi oyunun merkezindedir?","Planescape: Torment","Baldur's Gate","Fallout","Deus Ex","Oyunun kahramanı ölümsüzdür ama geçmişini hatırlamaz.","Survivalist Bunker|Mark Morgan|1391470302"],
["Disco Elysium'u yapan ZA/UM hangi ülkede doğdu?","Estonya","Finlandiya","Polonya","Çekya","Oyunun dünyası daha önce Robert Kurvitz'in bir romanında anlatılmıştı.","Instrument of Surrender|Sea Power|2067446047"],
["Doom'un yaratıcılarından John Carmack'in ortağı olan diğer John kimdir?","John Romero","John Tobias","John Riccitiello","John Marston","John Tobias, Mortal Kombat'ın iki yaratıcısından biridir.","Bfg Division|Mick Gordon|3905421581"],
["Atari'nin Adventure oyunundaki gizli odada ne vardı?","Programcının adı","Altın bir kılıç","İkinci bir ejderha","Bir telefon numarası","Atari geliştiricilerin adını yazmadığı için Warren Robinett imzasını gizlice bıraktı.","Computer Game \"Theme from The Circus\"|Yellow Magic Orchestra|413316672"],
["Nintendo 1889'da ne üretmek için kuruldu?","Oyun kâğıdı","Oyuncak tren","Radyo","Şemsiye","El yapımı hanafuda kartlarıyla işe başladı.","Press Start|Brian Tyler|2208355267"],
["Müziğiyle Grammy'de filmlerle aynı dalda yarışan ilk oyun hangisidir?","Journey","Halo 3","Final Fantasy VII","The Last of Us","Austin Wintory'nin müzikleri 2013 ödüllerinde Kara Şövalye Yükseliyor ile aynı dalda adaydı.","Nascence|Austin Wintory|1240919852"]
]],

muzik:[[
["Queen'in solisti kimdi?","Freddie Mercury","David Bowie","Mick Jagger","Elton John","Asıl adı Farrokh Bulsara'ydı ve Zanzibar'da doğmuştu.","Don't Stop Me Now|Queen|4092329741"],
["Thriller albümü kime aittir?","Michael Jackson","Prince","Stevie Wonder","Lionel Richie","1982'de çıktı ve dünyanın en çok satan albümü oldu.","Thriller|Michael Jackson|555639"],
["Tarkan'ın Şımarık şarkısı hangi sesle akılda kaldı?","Öpücük","Islık","Alkış","Kahkaha","Holly Valance'ın Kiss Kiss adlı yorumu 2002'de İngiltere'de bir numara oldu.","Kuzu Kuzu|Tarkan|16412320"],
["Standart bir piyanoda kaç tuş vardır?","88","76","64","102","52'si beyaz, 36'sı siyahtır.","Für Elise|Ludwig van Beethoven|4538913"],
["The Beatles hangi şehirde kuruldu?","Liverpool","Londra","Manchester","Dublin","İlk yıllarında oradaki Cavern Club'da yüzlerce kez sahneye çıktılar.","Hey Jude|The Beatles|126848613"],
["Barış Manço hangi hayvana \"arkadaşım\" diye seslenir?","Eşek","Kedi","Leylek","Köpek","Manço'nun TRT'deki programının adı 7'den 77'ye idi.","Gülpembe|Barış Manço|66156227"],
["Smells Like Teen Spirit hangi grubun şarkısıdır?","Nirvana","Pearl Jam","Radiohead","Metallica","Teen Spirit bir deodorant markasıydı. Kurt Cobain bunu şarkıyı yazdığında bilmiyordu.","Smells Like Teen Spirit|Nirvana|13693497"],
["Standart bir gitarda kaç tel vardır?","6","4","8","12","Dört telli olan standart bas gitardır.","Entre Dos Aguas|Paco de Lucía|90270219"],
["Adele albümlerine neye göre ad verir?","Yaşına","Çıkış yılına","Şarkı sayısına","Ev numarasına","19, 21, 25 ve 30, albümleri yazdığı dönemdeki yaşlarıdır.","Rolling in the Deep|Adele|1174602992"],
["Beethoven Dokuzuncu Senfoni'yi yazarken hangi duyusunu neredeyse yitirmişti?","İşitme","Görme","Koku","Tat","İlk seslendirilişte alkışı duymadı, bir şarkıcı onu seyirciye doğru çevirdi.","Ode to Joy|Ludwig van Beethoven|5734759"]
],[
["Bohemian Rhapsody hangi Queen albümündedir?","A Night at the Opera","News of the World","The Game","Jazz","Albüm adını bir Marx Kardeşler filminden alır.","Bohemian Rhapsody|Queen|4091937401"],
["The Dark Side of the Moon'un kapağında ne vardır?","Işığı ayıran bir prizma","Uçan bir domuz","Tarlada bir inek","Yanan bir adam","Domuz Animals'ın, inek Atom Heart Mother'ın, yanan adam Wish You Were Here'ın kapağında.","Time|Pink Floyd|116914022"],
["Dört Mevsim'i kim besteledi?","Vivaldi","Bach","Haydn","Mozart","Vivaldi aynı zamanda rahipti. Saçının renginden dolayı ona Kızıl Rahip derlerdi.","Spring 1 (Vivaldi)|Max Richter|65151874"],
["Sertab Erener 2003'te Eurovision'u hangi şarkıyla kazandı?","Everyway That I Can","For Real","Düm Tek Tek","Shake It Up Şekerim","Yarışma Letonya'nın başkenti Riga'da yapıldı.","Zor Kadın|Sertab Erener|136449084"],
["Bob Dylan 2016'da hangi ödülü aldı?","Nobel Edebiyat Ödülü","Nobel Barış Ödülü","Booker Ödülü","Altın Palmiye","Törene gitmedi. Onun yerine Patti Smith bir Dylan şarkısı söyledi.","Like a Rolling Stone|Bob Dylan|14477354"],
["Daft Punk hangi ülkeden çıktı?","Fransa","Belçika","Almanya","Kanada","Adları, eski gruplarını \"daft punky\" diye eleştiren bir dergi yazısından gelir.","One More Time|Daft Punk|3135553"],
["Hip hop hangi şehirde doğdu?","New York","Chicago","Los Angeles","Atlanta","Başlangıcı, DJ Kool Herc'in 1973'te Bronx'ta çaldığı bir parti kabul edilir.","Rapper's Delight|The Sugarhill Gang|3783071992"],
["\"Bozkırın Tezenesi\" diye anılan ozan kimdir?","Neşet Ertaş","Âşık Veysel","Mahzuni Şerif","Arif Sağ","Tezene, bağlama çalarken kullanılan mızraptır.","Gönül Dağı|Neset Ertas|1860658"],
["Hangisi üflemeli bir çalgı değildir?","Viyola","Obua","Fagot","Klarnet","Viyola yaylıdır. Kemandan biraz büyüktür ve daha kalın ses verir.","Peter ve Kurt: Ördek|Prokofyev|7593203"],
["Hotel California hangi grubun şarkısıdır?","Eagles","The Doors","Fleetwood Mac","The Beach Boys","Sondaki çift gitar solosunu Don Felder ile Joe Walsh çalar.","Hotel California|Eagles|426703682"]
],[
["Kind of Blue hangi caz ustasının albümüdür?","Miles Davis","John Coltrane","Charlie Parker","Dave Brubeck","John Coltrane bu albümde saksofon çalar.","So What|Miles Davis|2711778"],
["Stravinsky'nin hangi eseri 1913'teki ilk gösteriminde olay çıkardı?","Bahar Ayini","Ateş Kuşu","Petruşka","Pulcinella","Gürültü öyle büyüdü ki dansçılar müziği duymakta zorlandı.","The Soldier's Tale Suite: VI. Three Dances: Tango - Waltz - Ragtime|Igor Stravinsky|71918426"],
["Hangisi Türk Beşleri'nden biri değildir?","Muzaffer Sarısözen","Ahmed Adnan Saygun","Ulvi Cemal Erkin","Cemal Reşit Rey","Sarısözen, binlerce türküyü derleyen ve Yurttan Sesler'i kuran isimdir.","Köçekçe|Ulvi Cemal Erkin|1167602632"],
["Joy Division'ın Unknown Pleasures kapağındaki çizgiler nedir?","Bir yıldızın radyo sinyali","Bir deprem kaydı","Bir kalp atışı","Bir dağ silsilesi","Keşfedilen ilk pulsar olan CP 1919'un sinyalidir.","She's Lost Control|Joy Division|729546"],
["Theremin nasıl çalınır?","Hiç dokunmadan","Yayla","Ayakla","Üflenerek","Eller havada hareket ettikçe sesin yüksekliği ve gücü değişir.","The Swan|Clara Rockmore|947644052"],
["John Cage'in 4'33\" adlı eserinde müzisyen ne yapar?","Hiçbir şey çalmaz","Tek bir notayı uzatır","Notaları tersten çalar","Seyirciye sorular sorar","Eserin müziği, o sırada salonda duyulan seslerdir.","In a Landscape|John Cage|3358229401"],
["Fela Kuti hangi türün öncüsüdür?","Afrobeat","Reggae","Bossa nova","Ska","Nijeryalı müzisyen cazı ve funk'ı Yoruba ritimleriyle birleştirdi.","Zombie|Fela Kuti|59693491"],
["Gymnopédie'leri kim besteledi?","Erik Satie","Claude Debussy","Maurice Ravel","Frédéric Chopin","Debussy üç parçanın ikisini orkestraya uyarladı.","Gymnopédie No. 1|Erik Satie|75009998"],
["Aldırma Gönül'ün sözleri hangi yazarın şiiridir?","Sabahattin Ali","Nâzım Hikmet","Orhan Veli","Ahmed Arif","Sabahattin Ali şiiri 1933'te Sinop Cezaevi'nde yazdı.","Aldırma Gönül|Edip Akbayram|76812275"],
["Yaylı çalgılarda \"pizzicato\" ne demektir?","Telleri parmakla çekmek","Giderek hızlanmak","Çok hafif çalmak","Notaları bağlayarak çalmak","Hızlanmaya accelerando, çok hafife pianissimo, bağlı çalmaya legato denir.","Neue Pizzicato-Polka, Op.449|Wiener Johann Strauss Orchester|3218979"]
]],

edebiyat:[[
["Sefiller'in yazarı kimdir?","Victor Hugo","Émile Zola","Alexandre Dumas","Honoré de Balzac","Jean Valjean, bir somun ekmek çaldığı için kürek cezası almıştı.","I Dreamed A Dream|Anne Hathaway|63041537"],
["Nobel Edebiyat Ödülü'nü kazanan ilk Türk yazar kimdir?","Orhan Pamuk","Yaşar Kemal","Nâzım Hikmet","Aziz Nesin","Ödülü 2006'da aldı.","Katibim Türküsü|Safiye Ayla|75860980"],
["Küçük Prens kendi gezegeninde hangi çiçeğe bakar?","Gül","Lale","Papatya","Ayçiçeği","Yazarı Saint-Exupéry pilottu. Kitaptan bir yıl sonra uçağıyla kayboldu.","Suis-moi|Hans Zimmer|674736932"],
["İnce Memed'in yazarı kimdir?","Yaşar Kemal","Orhan Kemal","Kemal Tahir","Fakir Baykurt","Roman, Çukurova'da ve Toroslar'da geçer.","İnce Memed|Selda Bagcan|1639004092"],
["Romeo ve Juliet hangi şehirde geçer?","Verona","Venedik","Floransa","Roma","Kentte bugün Juliet'in evi diye gezilen bir bina var.","Romeo and Juliet, Op. 64 / Act I: No. 13, Dance of the Knights|Boston Symphony Orchestra|69724583"],
["Don Kişot dev sanıp neye saldırır?","Yel değirmenlerine","Kale kulelerine","Çınar ağaçlarına","Yelkenli gemilere","Kitap çoğu zaman ilk modern roman sayılır.","The Impossible Dream (The Quest)|Richard Kiley|1762709927"],
["1984'te herkesi izleyen liderin adı nedir?","Büyük Birader","Napolyon","Winston","O'Brien","Napolyon, Orwell'in Hayvan Çiftliği'ndeki domuzdur.","1984|David Bowie|141819829"],
["Kürk Mantolu Madonna'nın yazarı kimdir?","Sabahattin Ali","Peyami Safa","Reşat Nuri Güntekin","Ahmet Hamdi Tanpınar","Raif Efendi ile Maria Puder Berlin'de tanışır.","Ich Bin Von Kopf Bis Fuss Auf Liebe Eingestellt|Marlene Dietrich|3344176"],
["Romanda \"Frankenstein\" aslında kimin adıdır?","Canavarı yaratan kişinin","Canavarın","Kasabanın","Anlatıcı kaptanın","Canavarın adı yoktur. Mary Shelley kitaba başladığında 18 yaşındaydı.","Frankenstein|Edgar Winter|858196"],
["Nasreddin Hoca göle ne çalar?","Yoğurt mayası","Tuz","Un","Şeker","Tutmaz diyenlere cevabı hazırdır: Ya tutarsa?","Nazar Eyle|Barış Manço|66133759"]
],[
["Suç ve Ceza'da Raskolnikov kimi öldürür?","Tefeci bir kadını","Ev sahibini","Üniversite hocasını","Bir polis müfettişini","O sırada eve gelen kız kardeşi Lizaveta'yı da öldürür.","Prelude in C-Sharp Minor|Vladimir Ashkenazy|398513932"],
["Dönüşüm'de Gregor Samsa bir sabah ne olarak uyanır?","Dev bir böcek","Bir kurt","Bir karga","Bir fare","Kafka, kapakta böceğin çizilmemesini istemişti.","Metamorphosis : One|Philip Glass|1071280"],
["Tutunamayanlar'ın yazarı kimdir?","Oğuz Atay","Yusuf Atılgan","Bilge Karasu","Sait Faik","Roman, Turgut Özben'in arkadaşı Selim Işık'ın izini sürmesini anlatır.","Olmasa Mektubun|Yeni Türkü|73135104"],
["Yüzyıllık Yalnızlık hangi kasabada geçer?","Macondo","Comala","Cartagena","Santa María","García Márquez, doğduğu Aracataca'dan esinlenerek bu kasabayı hayal etti.","La Pollera Colorá|Pedro Salcedo Y Su Orquesta|412248552"],
["Saatleri Ayarlama Enstitüsü'nün yazarı kimdir?","Ahmet Hamdi Tanpınar","Refik Halit Karay","Peyami Safa","Haldun Taner","Hikâyeyi Hayri İrdal anlatır, enstitünün fikir babası Halit Ayarcı'dır.","The Syncopated Clock|Leroy Anderson|4021181951"],
["Melville'in romanında Moby Dick nedir?","Beyaz bir balina","Bir gemi","Bir kaptan","Issız bir ada","Onun peşine düşen kaptanın adı Ahab'dır.","Moby Dick|Led Zeppelin|78671034"],
["Agatha Christie'nin Belçikalı dedektifi kimdir?","Hercule Poirot","Jules Maigret","Auguste Dupin","Tommy Beresford","Poirot'nun ölümü 1975'te The New York Times'ta haber oldu.","Justice|Patrick Doyle|418164392"],
["Hangisi Garip akımının şairlerinden değildir?","Cemal Süreya","Orhan Veli","Oktay Rifat","Melih Cevdet Anday","Cemal Süreya, İkinci Yeni'nin öncülerindendir.","Anlatamıyorum|Akın|414065102"],
["Cesur Yeni Dünya'da insanları mutlu tutan hapın adı nedir?","Soma","Melanj","Nektar","Lotus","Melanj, Dune evrenindeki baharatın öteki adıdır.","Brave New World|Iron Maiden|3772057812"],
["Hamlet hangi ülkenin prensidir?","Danimarka","Norveç","İskoçya","İngiltere","Shakespeare'in İskoçya'da geçen oyunu Macbeth'tir.","In Pace|Plácido Domingo|13230367"]
],[
["Joyce'un Ulysses'i tek bir günde hangi şehirde geçer?","Dublin","Londra","Paris","Edinburgh","O gün 16 Haziran 1904'tür ve her yıl Bloomsday adıyla kutlanır.","Ulysses|Franz Ferdinand|4315490"],
["Türkçeye çevrilen ilk roman sayılan Telemak'ı kim çevirdi?","Yusuf Kâmil Paşa","Şemsettin Sami","Namık Kemal","Ahmet Mithat","Şemsettin Sami'nin Taaşşuk-ı Talat ve Fitnat'ı ise ilk yerli roman kabul edilir.","Nihavend Longa|3 Dem|3270981111"],
["Usta ile Margarita'da Moskova'ya gelen Şeytan'ın adı nedir?","Woland","Behemot","Azazello","Korovyev","Diğer üçü onun yardımcılarıdır. Behemot konuşan dev bir kedidir.","Sympathy For The Devil|The Rolling Stones|9956063"],
["\"Cehennem başkalarıdır\" sözü kimin oyununda geçer?","Jean-Paul Sartre","Albert Camus","Samuel Beckett","Eugène Ionesco","Oyun Türkçede Gizli Oturum adıyla bilinir.","Les Feuilles Mortes|Yves Montand|1323202"],
["Pessoa'nın ayrı hayat hikâyeleri verdiği yazar kimliklerine ne denir?","Heteronim","Anonim","Homonim","Akronim","En bilinenleri Alberto Caeiro, Ricardo Reis ve Álvaro de Campos'tur.","Uma casa portuguesa|Amália Rodrigues|1296873142"],
["Divan edebiyatında beş mesneviden oluşan esere ne denir?","Hamse","Kaside","Rubai","Terkibibent","Geleneği başlatan şair Nizami-i Gencevi'dir.","Çeçen Kızı (Kemençe - Tanbur)|Tanburi Cemil Bey|118215064"],
["Nâzım Hikmet'in Memleketimden İnsan Manzaraları hangi garda başlar?","Haydarpaşa","Sirkeci","Ankara","Basmane","\"Haydarpaşa garında 1941 baharında saat on beş\" dizeleriyle açılır.","Karlı Kayın Ormanı|Zulfu Livaneli|3273301791"],
["\"Bütün mutlu aileler birbirine benzer\" diye başlayan roman hangisidir?","Anna Karenina","Madame Bovary","Savaş ve Barış","Gurur ve Önyargı","Cümlenin devamında her mutsuz ailenin kendine göre mutsuz olduğu söylenir.","Nocturne Op.9 - No.2|Frédéric Chopin|79034866"],
["Borges, görme yetisini büyük ölçüde yitirdiği yıllarda hangi göreve atandı?","Millî Kütüphane müdürlüğü","Opera müdürlüğü","Kültür bakanlığı","Gazete yönetmenliği","Kendisi buna kitaplarla karanlığın aynı anda verildiği bir ironi derdi.","Libertango|Astor Piazzolla|2184455747"],
["Tanpınar'ın Huzur'unda Mümtaz kime âşıktır?","Nuran","Feride","Bihter","Maria Puder","Feride Çalıkuşu'nun, Bihter Aşk-ı Memnu'nun, Maria Puder Kürk Mantolu Madonna'nın kahramanı.","Mahur|Ahmet Kaya|7613280"]
]],

tarih:[[
["İstanbul hangi yıl fethedildi?","1453","1071","1299","1517","1071 Malazgirt Savaşı, 1299 Osmanlı'nın kuruluşu, 1517 Mısır'ın alınışı.","Ceddin Deden|Mehter|102224258"],
["Türkiye Cumhuriyeti hangi gün ilan edildi?","29 Ekim 1923","23 Nisan 1920","30 Ağustos 1922","19 Mayıs 1919","23 Nisan 1920 Meclis'in açılışı, 30 Ağustos 1922 Başkomutanlık Meydan Muharebesi.","Onuncu Yıl Marşı|İstanbul Konservatuarı ve Şehir Tiyatrosu Korosu|118008422"],
["Mısır piramitleri ne olarak yapıldı?","Firavun mezarı","Saray","Tahıl ambarı","Gözlemevi","Keops Piramidi yaklaşık 3.800 yıl boyunca insan yapımı en yüksek yapı olarak kaldı.","Walk Like an Egyptian|The Bangles|610231"],
["1492'de Atlas Okyanusu'nu aşıp Amerika'ya ulaşan denizci kimdir?","Kristof Kolomb","Vasco da Gama","Ferdinand Macellan","Amerigo Vespucci","Kıtanın adı ise Amerigo Vespucci'den gelir.","Conquest of Paradise|Vangelis|726810"],
["Berlin Duvarı hangi yıl yıkıldı?","1989","1961","1975","1999","Duvarın yapımına 1961'de bir gece ansızın başlanmıştı.","Wind Of Change|Scorpions|927900"],
["Efsaneye göre Yunanlar Truva'ya nasıl girdi?","Tahta bir atın içinde","Tünel kazarak","Keşiş kılığında","Nehri kurutarak","Truva'nın kalıntıları bugün Çanakkale'dedir.","Remember Me|Josh Groban|3878879091"],
["Ay'a ayak basan ilk insan kimdir?","Neil Armstrong","Buzz Aldrin","Yuri Gagarin","Michael Collins","Aldrin ikinci indi, Collins yörüngede kaldı. Gagarin uzaya çıkan ilk insandı.","Space Oddity|David Bowie|107465566"],
["Çanakkale'de \"Ben size taarruzu emretmiyorum, ölmeyi emrediyorum\" diyen kimdir?","Mustafa Kemal","Enver Paşa","Fevzi Çakmak","Kâzım Karabekir","Bu emri 25 Nisan 1915'te 57. Alay'a verdi.","Çanakkale|Ruhi Su|82051724"],
["Fransız Devrimi'nin simgesi hangi yapının basılmasıdır?","Bastille","Versay Sarayı","Notre-Dame","Louvre","Baskının yapıldığı 14 Temmuz bugün Fransa'nın ulusal günüdür.","La Marseillaise|Mireille Mathieu|4124505901"],
["Atom bombası savaşta hangi iki şehre atıldı?","Hiroşima ve Nagasaki","Tokyo ve Osaka","Kyoto ve Kobe","Berlin ve Dresden","Bombalar 6 ve 9 Ağustos 1945'te atıldı.","Enola Gay|Orchestral Manoeuvres In The Dark|3153778"]
],[
["Malazgirt'te Alp Arslan hangi Bizans imparatorunu esir aldı?","Romen Diyojen","Justinianus","Herakleios","XI. Konstantin","Sultan bir antlaşma yapıp onu serbest bıraktı.","Hücum Marşı|Bursa Mehter Takımı|2543380831"],
["1215 tarihli Magna Carta hangi ülkede kabul edildi?","İngiltere","Fransa","İspanya","Venedik","Belge, Kral John'un yetkilerini sınırlıyordu.","Greensleeves|Julian Bream|71937435"],
["Jül Sezar hangi gün öldürüldü?","15 Mart","1 Ocak","21 Nisan","4 Temmuz","MÖ 44'te, senatörlerin arasında bıçaklandı. 21 Nisan Roma'nın efsanevi kuruluş günüdür.","Now We Are Free|Lisa Gerrard|3055975"],
["Osmanlı'da ilk Türkçe kitapları basan matbaayı kim kurdu?","İbrahim Müteferrika","Kâtip Çelebi","Evliya Çelebi","Koçi Bey","1729'da basılan ilk kitap Vankulu Lügati'ydi.","Hicaz Mandıra|Tuğrul Karataş|3167459291"],
["Rosetta Taşı hangi yazının çözülmesini sağladı?","Mısır hiyeroglifleri","Çivi yazısı","Maya yazısı","Orhun alfabesi","Taşta aynı metin üç ayrı yazıyla kazınmıştı. Şifreyi 1822'de Champollion çözdü.","Night Boat to Cairo|Madness|14636948"],
["Titanik hangi yıl battı?","1912","1905","1918","1923","Gemi Southampton'dan New York'a ilk seferini yapıyordu.","Hymn to the Sea|James Horner|1031226"],
["1962'de dünyayı nükleer savaşın eşiğine getiren olay hangisidir?","Küba Füze Krizi","Süveyş Krizi","Berlin Ablukası","Domuzlar Körfezi Çıkarması","Çözümün bir parçası da ABD'nin Türkiye'deki Jüpiter füzelerini çekmesiydi.","A Hard Rain's A-Gonna Fall|Bob Dylan|68584650"],
["Kadeş Antlaşması hangi iki devlet arasında yapıldı?","Hititler ve Mısır","Asur ve Babil","Persler ve Yunanlar","Roma ve Kartaca","Kil tablete yazılmış bir örneği İstanbul Arkeoloji Müzeleri'ndedir.","The Gates Of Istanbul|Loreena McKennitt|1763030597"],
["Göbeklitepe hangi ilimizdedir?","Şanlıurfa","Mardin","Diyarbakır","Konya","Mısır piramitlerinden yaklaşık 7.000 yıl daha eskidir.","Adiemus|Karl Jenkins|609936412"],
["Yüz Yıl Savaşları gerçekte kaç yıl sürdü?","116","87","99","130","İngiltere ile Fransa arasında 1337'den 1453'e kadar aralıklarla sürdü.","Joan Of Arc (Maid Of Orleans)|Orchestral Manoeuvres In The Dark|3156225"]
],[
["1526'daki Mohaç Savaşı'nda Osmanlı hangi ülkeyi yendi?","Macaristan","Avusturya","Lehistan","Venedik","Savaş yaklaşık iki saat sürdü. Kral II. Lajos geri çekilirken öldü.","Estergon Kalesi|Mehter|102224254"],
["1618'de Prag'da görevlilerin pencereden atılması hangi savaşı başlattı?","Otuz Yıl Savaşları","Yüz Yıl Savaşları","Yedi Yıl Savaşları","Güller Savaşı","Yaklaşık yirmi metreden düşen üç kişi de hayatta kaldı.","Vltava (Smetana)|Boston Symphony Orchestra|1250162282"],
["Dünyanın seçimle gelen ilk kadın başbakanı kimdir?","Sirimavo Bandaranaike","Indira Gandhi","Golda Meir","Margaret Thatcher","1960'ta, bugünkü adıyla Sri Lanka'da göreve geldi.","Run the World (Girls)|Beyoncé|66190265"],
["Lale Devri hangi olayla sona erdi?","Patrona Halil İsyanı","Kabakçı Mustafa İsyanı","Vaka-i Hayriye","31 Mart Olayı","1730'daki isyan III. Ahmed'i tahtından etti.","Lale Devri|Sibel Can|66156283"],
["1054'teki Büyük Bölünme'de ne ikiye ayrıldı?","Hristiyan kilisesi","Roma İmparatorluğu","Selçuklu Devleti","Kutsal Roma Germen İmparatorluğu","Katolik ve Ortodoks kiliseleri bu tarihle ayrılmış sayılır.","Miserere mei, Deus|The Choir of Trinity College, Cambridge|1043655"],
["1325'te hac için yola çıkıp Çin'e kadar giden Faslı gezgin kimdir?","İbn Battuta","İbn Haldun","İbn Fadlan","İbn Rüşd","Yaklaşık otuz yıl gezdi. Anadolu'daki ahileri uzun uzun anlattı.","Caravan|Duke Ellington|3444113"],
["Hiperenflasyonun zirvesinde, Kasım 1923'te 1 dolar kaç Alman markıydı?","4,2 trilyon","4,2 milyar","4,2 milyon","42 bin","Para o kadar değersizdi ki çocuklar banknot desteleriyle kule yapıyordu.","Money, Money|Liza Minnelli|15388211"],
["Hammurabi hangi devletin kralıydı?","Babil","Asur","Akad","Urartu","Yasalarının yazılı olduğu taş bugün Louvre'dadır.","I Fought the Law|The Clash|69505564"],
["Kurtuluş Savaşı'nın silahlı dönemini bitiren ateşkes hangisidir?","Mudanya","Mondros","Gümrü","Moskova","Mondros, 1918'de Osmanlı'yı Birinci Dünya Savaşı'ndan çıkaran ateşkestir.","İzmir Marşı|Volkan Konak|130946722"],
["Terracotta Ordusu hangi hükümdarın mezarı için yapıldı?","Qin Shi Huang","Kubilay Han","Cengiz Han","Puyi","Binlerce asker heykelini 1974'te kuyu kazan köylüler buldu.","For the World|Itzhak Perlman|610819"]
]],

cografya:[[
["Yüzölçümü en büyük ilimiz hangisidir?","Konya","Sivas","Ankara","Erzurum","Yaklaşık 41 bin kilometrekareyle İsviçre'ye yakın büyüklüktedir.","Memleketim|Ayten Alpman|80734232"],
["Dünyanın deniz seviyesinden en yüksek dağı hangisidir?","Everest","K2","Kilimanjaro","Ağrı Dağı","Zirvesi Nepal ile Çin sınırındadır ve 8.849 metredir.","Ain't No Mountain High Enough|Marvin Gaye|646327092"],
["Nil Nehri hangi denize dökülür?","Akdeniz","Kızıldeniz","Karadeniz","Umman Denizi","Güneyden kuzeye doğru akar.","Enta Omri|Ümmü Gülsüm|3624936022"],
["Pamukkale hangi ilimizdedir?","Denizli","Aydın","Muğla","Uşak","Beyaz basamakları, sıcak suyun bıraktığı kireç oluşturur.","Harmandalı|Saadettin Doğan|2552788972"],
["Dünyanın en büyük okyanusu hangisidir?","Büyük Okyanus","Atlas Okyanusu","Hint Okyanusu","Arktik Okyanusu","Tek başına bütün karaların toplamından daha geniştir.","Beyond the Sea|Bobby Darin|3613860"],
["Türkiye'nin en büyük gölü hangisidir?","Van Gölü","Tuz Gölü","Beyşehir Gölü","İznik Gölü","Suyu sodalıdır. İçinde inci kefali yaşar.","Swan Lake Suite, Op. 20a: I. Scene \"Swan Theme\". Moderato|Berliner Philharmoniker|1411649312"],
["Machu Picchu hangi ülkededir?","Peru","Meksika","Bolivya","Şili","İnkalar burayı 15. yüzyılda, yaklaşık 2.400 metre yükseklikte kurdu.","El Condor Pasa (If I Could)|Simon & Garfunkel|13174765"],
["Bayrağında akçaağaç yaprağı olan ülke hangisidir?","Kanada","Lübnan","İsviçre","Yeni Zelanda","Lübnan'ın bayrağındaki ağaç sedirdir.","Autumn Leaves|Nat King Cole|3095157"],
["İstanbul Boğazı hangi iki denizi birleştirir?","Karadeniz ve Marmara","Marmara ve Ege","Ege ve Akdeniz","Karadeniz ve Ege","Marmara ile Ege'yi Çanakkale Boğazı birleştirir.","İstanbul İstanbul Olalı|Sezen Aksu|3518889141"],
["Sahra Çölü hangi kıtadadır?","Afrika","Asya","Avustralya","Güney Amerika","Yüzölçümü neredeyse ABD kadardır.","Desert Rose|Sting|2525873"]
],[
["Avustralya'nın başkenti neresidir?","Canberra","Sidney","Melbourne","Perth","Sidney ile Melbourne anlaşamayınca başkent olarak yeni bir şehir kuruldu.","Down Under|Men At Work|1030221"],
["2023'te Çin'i geçip dünyanın en kalabalık ülkesi olan hangisidir?","Hindistan","ABD","Endonezya","Nijerya","İki ülkenin de nüfusu 1,4 milyarın üzerindedir.","We Are The World|U.S.A. for Africa|11118881"],
["Kaynağı da döküldüğü yer de Türkiye'de olan en uzun akarsu hangisidir?","Kızılırmak","Sakarya","Yeşilırmak","Büyük Menderes","Sivas'ta doğar, Samsun'da Karadeniz'e dökülür.","Proud Mary|Creedence Clearwater Revival|84282505"],
["Yüzölçümü en küçük ülke hangisidir?","Vatikan","Monako","San Marino","Lihtenştayn","Yarım kilometrekareden bile küçüktür.","It's a Small World|Disneyland Children's Chorus|1762542077"],
["Lesotho'nun dört bir yanını hangi ülke çevreler?","Güney Afrika","Namibya","Botsvana","Mozambik","Tek bir ülkeyle çevrili diğer iki ülke Vatikan ve San Marino'dur.","Africa|Toto|1079668"],
["Ölü Deniz'de insan neden suyun üstünde kalır?","Suyu çok tuzlu olduğu için","Çok sığ olduğu için","Dibinden gaz çıktığı için","Akıntısı güçlü olduğu için","Kıyısı, karaların en alçak noktasıdır.","(Sittin' On) the Dock of the Bay|Otis Redding|495824392"],
["Dünyanın en kurak yerlerinden Atacama Çölü hangi ülkededir?","Şili","Brezilya","Meksika","Kolombiya","Gökyüzü çok açık olduğu için dev teleskoplar buraya kuruluyor.","A Horse with No Name|America|727720"],
["Kapadokya'nın peribacaları nasıl oluştu?","Volkanik tüf aşınarak","Buzullar çekilerek","Mercanlar birikerek","Depremle kayalar yükselerek","Tüf, Erciyes ve Hasan Dağı gibi yanardağların püskürttüğü küllerden oluştu.","Dust in the Wind|Kansas|855863"],
["En çok göle sahip ülke hangisidir?","Kanada","Finlandiya","Rusya","İsveç","Bin göller ülkesi diye bilinen Finlandiya'dan kat kat fazla gölü var.","Smoke on the Water|Deep Purple|121716038"],
["Ekvator hangi ülkeden geçmez?","Nijerya","Kenya","Brezilya","Endonezya","Nijerya'nın tamamı ekvatorun kuzeyindedir.","Around the World|Daft Punk|3129775"]
],[
["Dünyanın en derin gölü hangisidir?","Baykal","Tanganika","Superior","Hazar","1.642 metre derinliktedir. Yüzeydeki donmamış tatlı suyun yaklaşık beşte biri buradadır.","Under Pressure|Queen|4091932171"],
["Kazakistan'ın başkenti neresidir?","Astana","Almatı","Bişkek","Taşkent","Şehrin adı 2019 ile 2022 arasında Nur-Sultan'dı.","Dombıra|Arslanbek Sultanbekov|2233834237"],
["Çin'in kaç ülkeyle kara sınırı vardır?","14","9","11","18","Rusya da aynı sayıda komşuyla rekoru paylaşır.","China Girl|David Bowie|565655092"],
["Türkiye'nin en kısa kara sınırı hangi ülkeyledir?","Azerbaycan","Ermenistan","Yunanistan","Bulgaristan","Nahçıvan ile olan sınır yaklaşık 17 kilometredir.","Uzun İnce Bir Yoldayım|Aşık Veysel|121386270"],
["Hangi ülkenin üç başkenti vardır?","Güney Afrika","Bolivya","Hollanda","Malezya","Pretoria, Cape Town ve Bloemfontein yürütme, yasama ve yargıyı paylaşır.","Three Little Birds|Bob Marley & The Wailers|530300641"],
["Burkina Faso'nun başkenti neresidir?","Ouagadougou","Bamako","Niamey","Lomé","Bamako Mali'nin, Niamey Nijer'in, Lomé Togo'nun başkentidir.","7 Seconds|Youssou N'Dour|1015065"],
["Okyanusların bilinen en derin noktası hangisidir?","Challenger Çukuru","Porto Riko Çukuru","Java Çukuru","Molloy Çukuru","Mariana Çukuru'ndadır. Everest buraya konsa zirvesi yine su altında kalırdı.","Yellow Submarine|The Beatles|116348724"],
["Hem Atlas hem Büyük Okyanus tarafında kıyısı olan Güney Amerika ülkesi hangisidir?","Kolombiya","Venezuela","Ekvador","Peru","Atlas Okyanusu'na, onun bir parçası olan Karayip Denizi'nden açılır.","Oye Como Va|Santana|15437788"],
["Fiyortlar nasıl oluşur?","Buzul vadilerini deniz basınca","Yanardağ kraterleri çökünce","Nehirler delta yapınca","Mercan resifleri yükselince","Norveç'teki Sognefjord karanın 200 kilometreden fazla içine girer.","In the Hall of the Mountain King|Berliner Philharmoniker|67343982"],
["Türkiye'nin en doğusu ile en batısı arasında kaç dakika yerel saat farkı vardır?","76","45","60","120","Arada 19 meridyen var ve her meridyen 4 dakikalık fark demek.","Clocks|Coldplay|3098841"]
]],

bilim:[[
["Güneş'e en yakın gezegen hangisidir?","Merkür","Venüs","Mars","Dünya","Buna rağmen en sıcak gezegen Venüs'tür. Kalın atmosferi ısıyı hapseder.","Here Comes The Sun|The Beatles|116348464"],
["İnsan vücudunun en büyük organı hangisidir?","Deri","Karaciğer","Akciğer","Beyin","Yetişkin birinin derisi yaklaşık iki metrekare yer kaplar.","Physical|Olivia Newton-John|3872261161"],
["Bitkiler fotosentez için havadan hangi gazı alır?","Karbondioksit","Oksijen","Azot","Hidrojen","Karşılığında oksijen açığa çıkar.","The Air That I Breathe|The Hollies|3358791"],
["Dinozorların yok oluşu en çok hangi olaya bağlanır?","Göktaşı çarpmasına","Buzul çağına","Salgın hastalığa","Güneş patlamasına","Çarpmanın krateri Meksika'da, Yucatán Yarımadası'nın altındadır.","Theme From Jurassic Park|John Williams|2296192"],
["Yetişkin bir insanda kaç kemik vardır?","206","156","256","306","Bebekler 300'e yakın kemikle doğar, bir kısmı büyürken kaynaşır.","Bad To The Bone|George Thorogood & The Destroyers|3469516"],
["Hangisi memelidir?","Yunus","Köpekbalığı","Ton balığı","Denizatı","Yavrusunu sütle besler ve nefes almak için yüzeye çıkar.","Under the Sea|Samuel E. Wright|145187392"],
["Düşen elma hikâyesiyle anılan bilim insanı kimdir?","Isaac Newton","Galileo Galilei","Albert Einstein","Johannes Kepler","Elmanın düştüğünü gördüğünü kendisi anlattı. Kafasına düştüğü kısım sonradan eklendi.","Free Fallin'|Tom Petty|2303727"],
["Ses hangisinde yayılamaz?","Boşlukta","Suda","Çelikte","Camda","Ses ilerlemek için maddeye ihtiyaç duyar. Bu yüzden uzayda patlama sesi duyulmaz.","The Sound of Silence|Simon & Garfunkel|15275985"],
["Kana kırmızı rengini veren madde hangisidir?","Hemoglobin","Melanin","Klorofil","Keratin","İçindeki demir, oksijeni taşır.","Bleeding Love|Leona Lewis|365067"],
["Güneş ışığı Dünya'ya yaklaşık ne kadar sürede ulaşır?","8 dakikada","8 saniyede","8 saatte","1 günde","Yani Güneş'i her zaman 8 dakika önceki hâliyle görürüz.","Blinding Lights|The Weeknd|908604612"]
],[
["Penisilini kim keşfetti?","Alexander Fleming","Louis Pasteur","Robert Koch","Edward Jenner","1928'de tatilden dönünce, küflenmiş bir kapta bakterilerin öldüğünü fark etti.","The Drugs Don't Work|The Verve|398570672"],
["Periyodik tabloda Au hangi elementtir?","Altın","Gümüş","Alüminyum","Argon","Simge, altının Latince adı aurum'dan gelir.","The Elements|Tom Lehrer|3642323812"],
["İki ayrı bilim dalında Nobel kazanan ilk kişi kimdir?","Marie Curie","Albert Einstein","Niels Bohr","Ernest Rutherford","1903'te fizik, 1911'de kimya ödülünü aldı. Defterleri hâlâ radyoaktif.","Radioactive|Imagine Dragons|74506420"],
["Hangisi DNA'da bulunmaz?","Urasil","Adenin","Guanin","Sitozin","Urasil RNA'dadır. DNA'da onun yerini timin alır.","DNA|BTS|1783253597"],
["Yoğunluğu sudan düşük olan gezegen hangisidir?","Satürn","Jüpiter","Neptün","Uranüs","Yeterince büyük bir okyanus olsaydı üstünde yüzerdi.","Fly Me To The Moon|Frank Sinatra|71483067"],
["Bir ahtapotun kaç kalbi vardır?","3","1","2","8","Kanı da mavidir, çünkü oksijeni demirle değil bakırla taşır.","Octopus's Garden|The Beatles|116348460"],
["Mutlak sıfır yaklaşık kaç santigrat derecedir?","−273","−100","−196","−459","−459 aynı sıcaklığın Fahrenheit karşılığıdır. −196'da ise azot kaynar.","Cold as Ice|Foreigner|3659065"],
["Schrödinger'in kedisi hangi alanla ilgilidir?","Kuantum mekaniği","Görelilik","Genetik","Termodinamik","Deney hiç yapılmadı. Schrödinger bir yorumun ne kadar tuhaf olduğunu göstermek istiyordu.","The Lovecats|The Cure|409670292"],
["Ekmek hamurunu kabartan gaz hangisidir?","Karbondioksit","Oksijen","Azot","Metan","Mayalar şekeri yerken bu gazı çıkarır.","Everything I Own|Bread|675098"],
["Gök gürültüsü neden oluşur?","Hava aniden ısınıp genleştiği için","Bulutlar çarpıştığı için","Yağmur damlaları donduğu için","Rüzgâr yön değiştirdiği için","Yıldırımın geçtiği hava, Güneş'in yüzeyinden birkaç kat daha sıcak olur.","Thunderstruck|AC/DC|92720102"]
],[
["Evrenin yaşı yaklaşık kaç milyar yıldır?","13,8","4,5","9,2","21,6","4,5 milyar yıl, Dünya'nın yaşına yakındır.","Big Bang Theory Theme|Barenaked Ladies|13805986"],
["Aziz Sancar Nobel'i hangi konudaki çalışmasıyla aldı?","DNA onarımı","Gen düzenleme","mRNA aşıları","Protein katlanması","2015 kimya ödülünü Tomas Lindahl ve Paul Modrich ile paylaştı.","She Blinded Me With Science|Thomas Dolby|3803080602"],
["2012'de CERN'de gözlenen ve kütleyle ilişkilendirilen parçacık hangisidir?","Higgs bozonu","Nötrino","Gluon","Pozitron","Kuram 1964'te ortaya atılmıştı. Kanıtı yaklaşık elli yıl sürdü.","Atomic|Blondie|3151381"],
["Yoğun atmosferi olan Titan hangi gezegenin uydusudur?","Satürn","Jüpiter","Uranüs","Neptün","Yüzeyinde sıvı metan gölleri vardır.","Rocket Man|Elton John|1144863"],
["Deli dana hastalığına yol açan prionlar nedir?","Yanlış katlanmış proteinler","Küçük virüsler","Tek hücreli mantarlar","Dirençli bakteriler","Genetik malzemeleri olmadığı hâlde çoğalabilirler.","Mad World|Tears For Fears|1090633"],
["Fermat'nın Son Teoremi'ni kim kanıtladı?","Andrew Wiles","Grigori Perelman","Terence Tao","Paul Erdős","Perelman, Poincaré varsayımını kanıtladı ve bir milyon dolarlık ödülü reddetti.","(3 Is) The Magic Number|De La Soul|2048503507"],
["Mohs ölçeği neyi ölçer?","Minerallerin sertliğini","Depremin şiddetini","Rüzgârın hızını","Biberin acılığını","En yüksek değer olan 10 elmasa aittir.","We Will Rock You|Queen|4092312801"],
["Hangi gezegen, diğerlerinin çoğuna göre ters yönde döner?","Venüs","Mars","Satürn","Merkür","Orada Güneş batıdan doğar. Bir günü de bir yılından uzundur.","You Spin Me Round (Like a Record)|Dead Or Alive|1270621792"],
["Entropinin artışını hangi yasa anlatır?","Termodinamiğin ikinci yasası","Termodinamiğin birinci yasası","Newton'ın üçüncü yasası","Kepler'in ikinci yasası","Sıcak çayın kendiliğinden soğuyup hiç kendiliğinden ısınmaması bu yüzdendir.","Disorder|Joy Division|797384"],
["Ada Lovelace'ın 1843'te program yazdığı makine hangisiydi?","Analitik Makine","ENIAC","Enigma","Colossus","Babbage'ın tasarladığı makine hiç tamamlanmadı. Ada, şair Lord Byron'ın kızıydı.","Computer Love|Kraftwerk|1006811692"]
]],

spor:[[
["Erkekler Dünya Kupası'nı en çok kazanan ülke hangisidir?","Brezilya","Almanya","İtalya","Arjantin","Beş kez kazandı: 1958, 1962, 1970, 1994 ve 2002.","Waka Waka|Shakira|6048762"],
["Olimpiyat bayrağında kaç halka vardır?","5","4","6","7","Halkalar beş kıtanın birliğini anlatır.","Chariots Of Fire|Vangelis|41319291"],
["Michael Jordan altı NBA şampiyonluğunu hangi takımla kazandı?","Chicago Bulls","Los Angeles Lakers","Boston Celtics","New York Knicks","İki kez üst üste üçer şampiyonluk aldı, arada beyzbol oynadı.","Space Jam|Quad City Dj's|135872772"],
["Galatasaray 2000'de hangi kupayı kazandı?","UEFA Kupası","Şampiyonlar Ligi","Kupa Galipleri Kupası","Intertoto Kupası","Finalde Arsenal'i penaltılarda geçti. Aynı yıl Süper Kupa'yı da aldı.","I Will Survive|Gloria Gaynor|725636482"],
["Cep Herkülü lakaplı halterci kimdir?","Naim Süleymanoğlu","Halil Mutlu","Hamza Yerlikaya","Taner Sağır","1988, 1992 ve 1996'da olimpiyat altını kazandı.","Go the Distance|Roger Bart|531228861"],
["Usain Bolt hangi ülke adına koştu?","Jamaika","ABD","Bahamalar","Trinidad ve Tobago","100 metreyi 2009'da 9,58 saniyede koştu.","Run Boy Run|Woodkid|70389820"],
["Fransa Bisiklet Turu'nda lider hangi renk mayo giyer?","Sarı","Yeşil","Pembe","Kırmızı","Pembe mayo İtalya, kırmızı mayo İspanya Turu'nun liderine aittir.","Tour de France|Kraftwerk|4262861"],
["Wimbledon hangi zeminde oynanır?","Çim","Toprak","Sert zemin","Halı","Oyuncuların beyaz giymesi zorunludur.","Tennis Court|Lorde|70403435"],
["Filenin Sultanları hangi sporun millî takımıdır?","Voleybol","Basketbol","Hentbol","Tenis","2023'te hem Milletler Ligi'ni hem Avrupa Şampiyonası'nı kazandılar.","Girl On Fire|Alicia Keys|62082981"],
["Muhammed Ali'nin doğumdaki adı neydi?","Cassius Clay","Joe Frazier","George Foreman","Sonny Liston","Diğer üçü ringde yendiği rakipleridir.","Eye of the Tiger|Survivor|576431"]
],[
["Bir maraton kaç kilometredir?","42,195","40,000","38,600","45,500","Bu mesafe ilk kez 1908 Londra Olimpiyatları'nda koşuldu.","Born to Run|Bruce Springsteen|132635408"],
["Toprak zeminde oynanan büyük tenis turnuvası hangisidir?","Roland Garros","Wimbledon","Avustralya Açık","ABD Açık","Rafael Nadal burada 14 kez şampiyon oldu.","Anyone For Tennis|Cream|1177282"],
["1986'daki \"Tanrı'nın Eli\" golünü kim attı?","Diego Maradona","Pelé","Zico","Michel Platini","Aynı maçta, dört dakika sonra yüzyılın golü seçilen golü attı.","Live Is Life|Opus|15379465"],
["Türkiye 2002 Dünya Kupası'nı kaçıncı bitirdi?","Üçüncü","İkinci","Dördüncü","Beşinci","Üçüncülük maçında Hakan Şükür 11. saniyede gol attı. Kupa tarihinin en hızlısı.","Bir Oluruz Yolunda|Tarkan|70437476"],
["Lewis Hamilton 2020'de hangi pilotun şampiyonluk rekorunu egale etti?","Michael Schumacher","Ayrton Senna","Alain Prost","Juan Manuel Fangio","İkisinin de o gün yedi şampiyonluğu vardı.","The Chain|Fleetwood Mac|63480992"],
["Satrançta yalnızca çapraz giden taş hangisidir?","Fil","Kale","At","Vezir","At ise diğer taşların üzerinden atlayabilen tek taştır.","One Night In Bangkok|Murray Head|120075176"],
["NBA'de bir maçta 100 sayı atan oyuncu kimdir?","Wilt Chamberlain","Kobe Bryant","Michael Jordan","Kareem Abdul-Jabbar","Maç 1962'de oynandı ve televizyondan yayımlanmadı.","Basketball|Kurtis Blow|1580535"],
["Olimpiyatlarda en çok altın madalya kazanan sporcu kimdir?","Michael Phelps","Carl Lewis","Usain Bolt","Mark Spitz","Phelps'in 23'ü altın, toplam 28 olimpiyat madalyası var.","Gold|Spandau Ballet|3130318"],
["Kırkpınar yağlı güreşleri hangi ilimizde yapılır?","Edirne","Bursa","Balıkesir","Kırklareli","Festival, 2010'dan beri UNESCO'nun kültürel miras listesinde.","Kırkpınar Senfonisi|Hasan Islattı|3773584002"],
["Bowlingde bir oyunda alınabilecek en yüksek puan kaçtır?","300","200","250","500","Bunun için arka arkaya 12 strike atmak gerekir.","The Man in Me|Bob Dylan|56890761"]
],[
["Türkiye'ye ilk olimpiyat altınını kim kazandırdı?","Yaşar Erkan","Gazanfer Bilge","Yaşar Doğu","Celal Atik","1936 Berlin'de güreşte kazandı. Diğer üçünün altını 1948 Londra'da geldi.","Olympic Fanfare and Theme|Berliner Philharmoniker|1637414752"],
["1904 olimpiyat maratonunda bitişe ilk varan Fred Lorz neden ceza aldı?","Arabaya bindiği için","Sahte isimle yarıştığı için","Rakibini ittiği için","Yanlış yoldan koştuğu için","Tozlu ve kavurucu yarışı 32 koşucudan yalnızca 14'ü bitirdi.","Meet Me In St. Louis, Louis|Judy Garland|647367412"],
["Fosbury tekniği hangi branşta kullanılır?","Yüksek atlama","Sırıkla atlama","Gülle atma","Kule atlama","Dick Fosbury çıtayı sırtüstü geçerek 1968'de altın aldı.","Jump|Van Halen|97098410"],
["İlk Dünya Kupası'nı hangi ülke kazandı?","Uruguay","Arjantin","Brezilya","İtalya","1930'da kendi evinde, finalde Arjantin'i 4-2 yendi.","The Cup of Life|Ricky Martin|13111375"],
["Snooker'da serbest top olmadan yapılabilecek en yüksek seri kaçtır?","147","140","155","180","Serbest topla sınır 155'e çıkar. 180, dartta üç okla alınan en yüksek puandır.","Snooker Loopy|Chas & Dave|63440967"],
["Nadia Comăneci 1976'da 10 tam puan aldığında tabelada ne yazdı?","1.00","0.00","9.99","99.9","Tabela 10.00 yazamıyordu, çünkü kimsenin tam puan alacağı düşünülmemişti.","Nadia's Theme (The Young And The Restless)|Barry De Vorzon|4262365811"],
["1963'te Ballon d'Or kazanan kaleci kimdir?","Lev Yaşin","Dino Zoff","Gordon Banks","Sepp Maier","Koyu renk forması yüzünden ona Kara Panter ya da Kara Örümcek denirdi.","Three Lions (Football's Coming Home)|Baddiel, Skinner & Lightning Seeds|581041"],
["Antik Olimpiyatlarda kazanana ne verilirdi?","Zeytin dalından bir taç","Altın madalya","Defneden bir taç","Gümüş bir kupa","Defne tacı, Delfi'deki Pythia Oyunları'nın ödülüydü.","Zorba the Greek: Zorba's Dance|Mikis Theodorakis|15935606"],
["Ali ile Foreman'ın \"Rumble in the Jungle\" maçı nerede yapıldı?","Zaire","Filipinler","Jamaika","Nijerya","Bugünkü Kongo Demokratik Cumhuriyeti. Filipinler'deki maç Thrilla in Manila'dır.","In Zaire|Johnny Wakelin|1256359"],
["Süreyya Ayhan 2002'de hangi mesafede Avrupa şampiyonu oldu?","1500 metre","400 metre","5000 metre","Maraton","Bir yıl sonra Paris'te dünya ikincisi oldu.","Running Up That Hill (A Deal With God)|Kate Bush|2173954687"]
]]
};
