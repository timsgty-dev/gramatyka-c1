/* Банк заданий C1: 8 типов грамматических заданий экзамена.
   Поля: id, q (предложение, пропуск = ___), a (верные ответы), s (допустимо с замечанием),
   e (объяснение), o (варианты для задания 5), src/w (исходное предложение и слово для задания 2). */
window.BANK = [
{
 n:1, key:"num", title:"Числительные", pl:"Liczebniki i rzeczowniki",
 fmt:"10 пропусков × 0,5 балла. Пишешь числительное прописью и существительное в нужном падеже.",
 rule:`
<p>На экзамене дано число цифрой и существительное в скобках. Ответ: <b>оба слова в нужной форме</b>. Ошибка в любой букве = 0.</p>
<h4>Какая форма у существительного</h4>
<ul>
<li><b>2, 3, 4</b> (и 22–24, 32–34…) в Nom/Acc + <b>Nom pl</b>: dwa lata, trzy kobiety, dwadzieścia dwa samochody. Глагол во мн. ч.: <i>stały dwa samochody</i>.</li>
<li><b>5 и больше, а также 12–14</b> в Nom/Acc + <b>Gen pl</b>: pięć lat, dwanaście języków. Глагол в ед. ч. ср. р.: <i>stało pięć samochodów</i>.</li>
<li>В остальных падежах числительное склоняется, существительное стоит <b>в том же падеже</b>: z pięcioma studentami, o pięciu studentach, od dwudziestu pięciu lat.</li>
<li><b>Мужчины (м.-личный род)</b>: dwóch/trzech/pięciu studentów + глагол в ед. ч. ср. р.: <i>przyszło trzech profesorów</i>. Для 2–4 ещё есть dwaj/trzej/czterej studenci przyszli.</li>
<li>Числа на 1 (21, 31…): «jeden» в конце не меняется: dwadzieścia jeden lat, z dwudziestoma jeden uczniami.</li>
</ul>
<h4>Склонение</h4>
<div class="scroll"><table class="tbl"><tr><th></th><th>2</th><th>3 / 4</th><th>5</th><th>kilka</th><th>kilkanaście</th><th>kilkadziesiąt</th></tr>
<tr><td>N</td><td>dwa, dwie, dwaj</td><td>trzy</td><td>pięć</td><td>kilka</td><td>kilkanaście</td><td>kilkadziesiąt</td></tr>
<tr><td>G</td><td>dwóch (dwu)</td><td>trzech</td><td>pięciu</td><td>kilku</td><td>kilkunastu</td><td>kilkudziesięciu</td></tr>
<tr><td>D</td><td>dwóm (dwu)</td><td>trzem</td><td>pięciu</td><td>kilku</td><td>kilkunastu</td><td>kilkudziesięciu</td></tr>
<tr><td>I</td><td>dwoma, <b>ж. dwiema</b></td><td>trzema</td><td>pięcioma</td><td>kilkoma</td><td>kilkunastoma</td><td>kilkudziesięcioma</td></tr>
<tr><td>L</td><td>dwóch (dwu)</td><td>trzech</td><td>pięciu</td><td>kilku</td><td>kilkunastu</td><td>kilkudziesięciu</td></tr></table></div>
<p>Так же: dwadzieścia → dwudziestu, dwudziestoma; sto → stu, stoma. <b>Tysiąc, milion</b> это существительные: kilku tysięcy, sto tysięcy.</p>
<h4>Собирательные: dwoje, troje, czworo, pięcioro</h4>
<p>С <i>dzieci</i>, с парой «он и она» (dwoje studentów), с детёнышами (kocięta) и словами только во мн. ч. (dwoje drzwi). Падежи: dwoje → dwojga → dwojgu → dwojgiem; troje → trojga, trojgiem; czworo → czworga, czworgiem.</p>
<h4>Ещё</h4>
<ul>
<li><b>półtora</b> (м., ср. р.) / <b>półtorej</b> (ж. р.) + Gen ед. ч.: półtora roku, półtorej godziny. Почти не склоняется.</li>
<li><b>oba/obie/obaj</b>: G, D, L obu; I obydwoma/oboma, ж. obiema.</li>
<li><b>Даты</b>: порядковое в Gen: dziewiętnastego lutego. <b>Годы</b>: склоняется только конец: w tysiąc dziewięćset osiemnastym roku, dwa tysiące siódmego roku. <b>Часы</b>: o piętnastej.</li>
</ul>
<div class="trap"><b>Ловушки для русского слуха.</b> «С двумя подругами» в польском имеет отдельную женскую форму: <i>dwiema koleżankami</i>. 12–14 ведут себя как 5+, а не как 2–4: <i>dwanaście języków</i>. «Пришли три профессора» по-польски <i>przyszło trzech profesorów</i>.</div>
`,
 items:[
 {id:"n01", q:"Ta firma działa na rynku od ___ (25, rok).", a:["dwudziestu pięciu lat"], e:"«od» требует Gen: dwudziestu pięciu + Gen pl «lat»."},
 {id:"n02", q:"Rozmawiałam z ___ (2, koleżanka) z klasy.", a:["dwiema koleżankami"], s:{"dwoma koleżankami":"Словари допускают «dwoma», но на экзамене безопаснее норма для женского рода: dwiema."}, e:"«z» + Instr. Женский род: dwiema koleżankami."},
 {id:"n03", q:"Na konferencję przyjechało ___ (3, profesor) z Krakowa.", a:["trzech profesorów"], e:"Мужско-личный род: trzech + Gen pl, поэтому глагол «przyjechało» стоит в ед. ч. ср. р."},
 {id:"n04", q:"Książka liczy ponad ___ (400, strona).", a:["czterysta stron"], e:"«ponad» здесь + Acc; 400 как 5+: Nom/Acc «czterysta» + Gen pl «stron»."},
 {id:"n05", q:"Przed ___ (4, rok) zmieniłem szkołę.", a:["czterema latami","czterema laty"], e:"«przed» во временном значении + Instr: czterema latami (книжн. laty). Это значит «четыре года назад»."},
 {id:"n06", q:"Spotkanie odbędzie się ___ (19.02).", a:["dziewiętnastego lutego"], e:"Дата: порядковое числительное и месяц в Gen: dziewiętnastego lutego."},
 {id:"n07", q:"Polska odzyskała niepodległość w ___ (1918, rok).", a:["tysiąc dziewięćset osiemnastym roku"], e:"«w» + Loc. В годе склоняются только последнее числительное и «rok»: tysiąc dziewięćset osiemnastym roku."},
 {id:"n08", q:"Mieszkam w Gdańsku od ___ (1,5, rok).", a:["półtora roku"], e:"«półtora» для м. и ср. р. + Gen ед. ч.: półtora roku."},
 {id:"n09", q:"Czekaliśmy na autobus ponad ___ (1,5, godzina).", a:["półtorej godziny"], e:"С женским родом: półtorej + Gen ед. ч.: półtorej godziny."},
 {id:"n10", q:"Państwo Nowakowie mają ___ (2, dziecko).", a:["dwoje dzieci"], e:"С «dzieci» используется собирательное числительное: dwoje dzieci."},
 {id:"n11", q:"Sąsiadka opiekuje się ___ (3, dziecko).", a:["trojgiem dzieci"], e:"«opiekować się» + Instr. Собирательное troje в Instr: trojgiem, существительное остаётся в Gen pl: dzieci."},
 {id:"n12", q:"Wycieczka składała się z ___ (kilkanaście, uczeń).", a:["kilkunastu uczniów"], e:"«z» + Gen: kilkunastu uczniów."},
 {id:"n13", q:"W konkursie wzięło udział ___ (kilkadziesiąt, osoba).", a:["kilkadziesiąt osób"], e:"Подлежащее в Nom: kilkadziesiąt + Gen pl osób; глагол в ед. ч. ср. р. «wzięło»."},
 {id:"n14", q:"Nowa ustawa dotyczy ___ (kilka, tysiąc) przedsiębiorstw.", a:["kilku tysięcy"], e:"«dotyczyć» + Gen: kilku. «Tysiąc» это существительное, после kilku стоит в Gen pl: tysięcy."},
 {id:"n15", q:"Nagrody otrzymało ___ (22, uczestnik).", a:["dwudziestu dwóch uczestników"], e:"Мужско-личный род, поэтому форма «dwudziestu dwóch» + Gen pl, глагол в ед. ч. ср. р."},
 {id:"n16", q:"Na parkingu stały ___ (22, samochód).", a:["dwadzieścia dwa samochody"], e:"Окончание на 2 (кроме 12): Nom pl samochody, глагол во мн. ч. «stały»."},
 {id:"n17", q:"Na parkingu stało ___ (25, samochód).", a:["dwadzieścia pięć samochodów"], e:"Окончание на 5: Gen pl samochodów, глагол в ед. ч. ср. р. «stało»."},
 {id:"n18", q:"Rozmawiałem z ___ (2, brat).", a:["dwoma braćmi"], e:"«z» + Instr: dwoma braćmi. Instr pl от brat: braćmi (не bratami)."},
 {id:"n19", q:"Przez ___ (2, tydzień) nie było cię w szkole.", a:["dwa tygodnie"], e:"«przez» + Acc: dwa tygodnie."},
 {id:"n20", q:"W ciągu ___ (2, rok) ceny wzrosły dwukrotnie.", a:["dwóch lat","dwu lat"], e:"«w ciągu» + Gen: dwóch (dwu) lat."},
 {id:"n21", q:"Książkę przetłumaczono na ___ (12, język).", a:["dwanaście języków"], e:"12–14 ведут себя как 5+: Acc dwanaście + Gen pl języków."},
 {id:"n22", q:"Muzeum odwiedziło w tym roku ponad ___ (100, tysiąc) osób.", a:["sto tysięcy"], e:"sto + Gen pl существительного «tysiąc»: sto tysięcy."},
 {id:"n23", q:"O ___ (5, kandydat) wiemy niewiele.", a:["pięciu kandydatach"], e:"«o» + Loc: pięciu kandydatach."},
 {id:"n24", q:"Długo przyglądał się ___ (4, obraz).", a:["czterem obrazom"], e:"«przyglądać się» + Dat: czterem obrazom."},
 {id:"n25", q:"Szukają mieszkania z ___ (3, pokój).", a:["trzema pokojami"], e:"«z» + Instr: trzema pokojami."},
 {id:"n26", q:"W tym roku obchodzimy ___ (100, rocznica) urodzin poety.", a:["setną rocznicę"], e:"Порядковое числительное в Acc ж. р.: setną rocznicę."},
 {id:"n27", q:"Urodziłem się ___ (3 maja 2007 r.).", a:["trzeciego maja dwa tysiące siódmego roku"], e:"Дата в Gen: trzeciego maja; в годе склоняется только «siódmego roku», «dwa tysiące» не меняется."},
 {id:"n28", q:"Pociąg do Warszawy odjeżdża o ___ (15:00).", a:["piętnastej"], e:"Час: «o» + Loc порядкового ж. р. (godzinie): o piętnastej."},
 {id:"n29", q:"Grupa liczyła ___ (21, student).", a:["dwudziestu jeden studentów"], e:"Мужско-личный род: dwudziestu jeden + Gen pl studentów; «jeden» на конце не меняется."},
 {id:"n30", q:"Do pokoju weszły ___ (2, kobieta).", a:["dwie kobiety"], e:"Женский род, Nom: dwie kobiety; глагол во мн. ч. ж.-вещ. «weszły»."},
 {id:"n31", q:"Pomógł ___ (2, osoba) wysiąść z autobusu.", a:["dwóm osobom","dwu osobom"], e:"«pomóc» + Dat: dwóm (dwu) osobom."},
 {id:"n32", q:"Dyskutowaliśmy o ___ (oba, projekt).", a:["obu projektach","obydwu projektach"], e:"«o» + Loc: obu projektach."},
 {id:"n33", q:"Zajęcia odbywają się dla ___ (5, grupa) studentów.", a:["pięciu grup"], e:"«dla» + Gen: pięciu grup."},
 {id:"n34", q:"Zdjęcie przedstawia matkę z ___ (2, dziecko).", a:["dwojgiem dzieci"], e:"«z» + Instr; с «dzieci» собирательное: dwojgiem dzieci."}
 ]
},
{
 n:2, key:"tr", title:"Трансформации", pl:"Transformacje zdań",
 fmt:"5 предложений × 1 балл. Перестроить предложение с данным словом, сохранив смысл. Здесь теряют больше всего.",
 rule:`
<p>Дано предложение и слово. Нужно написать новое предложение с этим словом и тем же смыслом. Обычно придаточное превращается в <b>существительное</b>, а глагол требует <b>свой падеж</b>. Балл даётся только за полностью правильное предложение.</p>
<h4>Алгоритм</h4>
<ol><li>Найди, какой падеж требует данное слово (таблица ниже).</li><li>Преврати глагол из придаточного в существительное: wrócił → <i>po powrocie</i>, zdał → <i>przed zdaniem</i>, był zmęczony → <i>mimo zmęczenia</i>.</li><li>Проверь, что смысл и время не изменились.</li></ol>
<h4>Управление, которое было на экзаменах</h4>
<div class="scroll"><table class="tbl">
<tr><td>przyczyniać się</td><td><b>do</b> + G</td><td>способствовать</td></tr>
<tr><td>wiązać się</td><td><b>z</b> + I</td><td>быть связанным</td></tr>
<tr><td>zawdzięczać</td><td>co + <b>komu</b> (A + D)</td><td>быть обязанным</td></tr>
<tr><td>sprzyjać</td><td>+ D</td><td>благоприятствовать</td></tr>
<tr><td>polegać</td><td><b>na</b> + L</td><td>заключаться в / полагаться на</td></tr>
<tr><td>być świadomym</td><td>+ G</td><td>осознавать</td></tr>
<tr><td>spodziewać się</td><td>+ G</td><td>ожидать</td></tr>
<tr><td>liczyć się</td><td><b>z</b> + I</td><td>учитывать</td></tr>
<tr><td>zależeć</td><td><b>od</b> + G</td><td>зависеть</td></tr>
<tr><td>zależy mi</td><td><b>na</b> + L</td><td>мне важно</td></tr>
<tr><td>skarżyć się</td><td><b>na</b> + A</td><td>жаловаться на</td></tr>
<tr><td>oskarżyć kogoś</td><td><b>o</b> + A</td><td>обвинить в</td></tr>
<tr><td>protestować</td><td><b>przeciwko</b> + D</td><td>протестовать против</td></tr>
<tr><td>zgoda / pozwolenie</td><td><b>na</b> + A</td><td>согласие на</td></tr>
<tr><td>decyzja</td><td><b>o</b> + L</td><td>решение о</td></tr>
<tr><td>dotyczyć</td><td>+ G</td><td>касаться</td></tr>
<tr><td>ze względu</td><td><b>na</b> + A</td><td>ввиду</td></tr>
<tr><td>z powodu / mimo / podczas</td><td>+ G</td><td>из-за / несмотря на / во время</td></tr>
<tr><td>dzięki</td><td>+ D</td><td>благодаря</td></tr>
<tr><td>po / przy</td><td>+ L</td><td>после / при</td></tr>
<tr><td>przed</td><td>+ I</td><td>перед</td></tr>
</table></div>
<div class="trap"><b>Ловушки для русского слуха.</b> «Пользоваться чем» = <i>korzystać z</i> + G. «Мне важно» = <i>zależy mi na</i> + L, а не «od». «Интересоваться» = <i>interesować się</i> + I. «Жениться на» = <i>ożenić się z</i>. «Благодаря» требует D, как и в русском, но «несмотря на» = <i>mimo</i> + G без предлога «na».</div>
`,
 items:[
 {id:"t01", src:"Zanieczyszczenie powietrza powoduje wzrost liczby chorób płuc.", w:"przyczyniać się", q:"Zanieczyszczenie powietrza przyczynia się ___", a:["do wzrostu liczby chorób płuc"], e:"przyczyniać się do + Gen: do wzrostu."},
 {id:"t02", src:"Sukces firmy był możliwy dzięki pracownikom.", w:"zawdzięczać", q:"Firma ___", a:["zawdzięcza sukces pracownikom","zawdzięcza swój sukces pracownikom","sukces zawdzięcza pracownikom","swój sukces zawdzięcza pracownikom","zawdzięcza pracownikom sukces","zawdzięcza pracownikom swój sukces"], e:"zawdzięczać coś (Acc) komuś (Dat): zawdzięcza sukces pracownikom."},
 {id:"t03", src:"Ciepły klimat pomaga rozwijać się turystyce.", w:"sprzyjać", q:"Ciepły klimat ___", a:["sprzyja rozwojowi turystyki"], e:"sprzyjać + Dat: rozwojowi (от rozwój); turystyki в Gen как дополнение."},
 {id:"t04", src:"W tej pracy chodzi o to, żeby sprawdzać dane.", w:"polegać", q:"Ta praca ___", a:["polega na sprawdzaniu danych"], e:"polegać na + Loc: na sprawdzaniu (отглагольное от sprawdzać)."},
 {id:"t05", src:"Wiedział, że ryzyko jest duże.", w:"świadomy", q:"Był ___", a:["świadomy dużego ryzyka","świadomy tego, że ryzyko jest duże"], e:"być świadomym + Gen: świadomy dużego ryzyka."},
 {id:"t06", src:"Nikt nie przypuszczał, że przyjdzie tylu gości.", w:"spodziewać się", q:"Nikt nie ___", a:["spodziewał się tylu gości","spodziewał się, że przyjdzie tylu gości"], e:"spodziewać się + Gen: tylu gości. Отрицание здесь не меняет падеж: и так Gen."},
 {id:"t07", src:"Trzeba brać pod uwagę, że ceny wzrosną.", w:"liczyć się", q:"Trzeba liczyć się ___", a:["ze wzrostem cen","z tym, że ceny wzrosną","z tym że ceny wzrosną"], e:"liczyć się z + Instr: ze wzrostem cen. Перед «wz-» предлог z становится ze."},
 {id:"t08", src:"Kiedy się wyjeżdża za granicę, trzeba ponieść duże koszty.", w:"wiązać się", q:"Wyjazd za granicę wiąże się ___", a:["z dużymi kosztami"], e:"wiązać się z + Instr: z dużymi kosztami."},
 {id:"t09", src:"Kiedy wrócił do domu, zadzwonił do matki.", w:"po", q:"Po ___", a:["powrocie do domu zadzwonił do matki","powrocie do domu zadzwonił do mamy"], e:"po + Loc: powrót → po powrocie (ó→o, t→c)."},
 {id:"t10", src:"Ponieważ padał deszcz, mecz odwołano.", w:"z powodu", q:"Z powodu ___", a:["deszczu mecz odwołano","deszczu odwołano mecz","padającego deszczu mecz odwołano"], e:"z powodu + Gen: deszczu. Причастие «padającego» здесь лишнее, но не ошибка."},
 {id:"t11", src:"Chociaż był zmęczony, pracował dalej.", w:"mimo", q:"Mimo ___", a:["zmęczenia pracował dalej"], e:"mimo + Gen: zmęczenia (отглагольное от zmęczyć)."},
 {id:"t12", src:"Zanim zdał egzamin, uczył się przez rok.", w:"przed", q:"Przed ___", a:["zdaniem egzaminu uczył się przez rok","egzaminem uczył się przez rok"], e:"przed + Instr: przed zdaniem egzaminu."},
 {id:"t13", src:"Ministerstwo zdecydowało, że szkoła zostanie zamknięta.", w:"decyzja", q:"Ministerstwo podjęło ___", a:["decyzję o zamknięciu szkoły"], e:"podjąć decyzję (Acc) o + Loc: o zamknięciu szkoły."},
 {id:"t14", src:"Uczniowie narzekają, że mają za dużo zadań domowych.", w:"skarżyć się", q:"Uczniowie skarżą się ___", a:["na nadmiar zadań domowych","na zbyt dużą liczbę zadań domowych","na zbyt wiele zadań domowych","na to, że mają za dużo zadań domowych","na za dużą liczbę zadań domowych"], e:"skarżyć się na + Acc: na nadmiar zadań domowych."},
 {id:"t15", src:"Nie wiadomo, kiedy otworzą nowy most.", w:"termin", q:"Nie jest znany ___", a:["termin otwarcia nowego mostu"], e:"termin + Gen отглагольного: otwarcia (от otworzyć) + mostu."},
 {id:"t16", src:"Ojciec bardzo się martwi o zdrowie syna.", w:"niepokój", q:"Zdrowie syna budzi ___", a:["niepokój ojca","duży niepokój ojca","wielki niepokój ojca"], e:"budzić niepokój (Acc) kogo (Gen): niepokój ojca."},
 {id:"t17", src:"Rząd chce, żeby ludzie mniej palili.", w:"ograniczenie", q:"Rządowi zależy ___", a:["na ograniczeniu palenia","na ograniczeniu palenia papierosów"], e:"zależy komuś na + Loc: na ograniczeniu palenia."},
 {id:"t18", src:"Badacze odkryli nowy gatunek ryby, co wszystkich zaskoczyło.", w:"odkrycie", q:"Wszystkich zaskoczyło ___", a:["odkrycie nowego gatunku ryby","odkrycie przez badaczy nowego gatunku ryby","odkrycie nowego gatunku ryby przez badaczy"], e:"odkrycie + Gen: nowego gatunku; исполнитель через «przez badaczy»."},
 {id:"t19", src:"Od dzieciństwa interesuje się historią.", w:"zainteresowanie", q:"Od dzieciństwa przejawia ___", a:["zainteresowanie historią"], e:"zainteresowanie + Instr, как и interesować się: historią."},
 {id:"t20", src:"Mieszkańcy protestowali, bo chciano wyciąć park.", w:"przeciwko", q:"Mieszkańcy protestowali przeciwko ___", a:["wycięciu parku","wycince parku"], e:"przeciwko + Dat: wycięciu (wycięcie) или wycince (wycinka)."},
 {id:"t21", src:"Nauczyciel pozwolił nam wyjść wcześniej.", w:"zgoda", q:"Nauczyciel wyraził ___", a:["zgodę na nasze wcześniejsze wyjście","zgodę na wcześniejsze wyjście"], e:"wyrazić zgodę na + Acc: na wcześniejsze wyjście."},
 {id:"t22", src:"Powodzenie projektu jest możliwe tylko wtedy, gdy wszyscy będą współpracować.", w:"zależeć", q:"Powodzenie projektu zależy ___", a:["od współpracy wszystkich","od współpracy wszystkich uczestników","od tego, czy wszyscy będą współpracować","od współpracy wszystkich osób"], e:"zależeć od + Gen: od współpracy."},
 {id:"t23", src:"Kobieta twierdziła, że sąsiad ukradł jej rower.", w:"oskarżyć", q:"Kobieta oskarżyła sąsiada ___", a:["o kradzież roweru","o kradzież jej roweru","o kradzież swojego roweru"], e:"oskarżyć kogoś (Acc) o + Acc: o kradzież."},
 {id:"t24", src:"Wszyscy się dziwili, że tak szybko wrócił.", w:"zdziwienie", q:"Jego szybki powrót wywołał ___", a:["zdziwienie wszystkich","ogólne zdziwienie","powszechne zdziwienie"], e:"wywołać zdziwienie (Acc) kogo (Gen): zdziwienie wszystkich."},
 {id:"t25", src:"Udało mu się, bo ciężko pracował.", w:"dzięki", q:"Udało mu się dzięki ___", a:["ciężkiej pracy"], e:"dzięki + Dat: ciężkiej pracy."},
 {id:"t26", src:"Ludzie coraz częściej jeżdżą rowerem, bo chcą chronić środowisko.", w:"ochrona", q:"Ludzie coraz częściej jeżdżą rowerem ze względu na ___", a:["ochronę środowiska"], e:"ze względu na + Acc: ochronę środowiska."},
 {id:"t27", src:"Dyrektor zabronił uczniom używać telefonów.", w:"zakaz", q:"Dyrektor wprowadził ___", a:["zakaz używania telefonów","zakaz używania telefonów przez uczniów","zakaz używania telefonów dla uczniów"], e:"zakaz + Gen отглагольного: zakaz używania telefonów."},
 {id:"t28", src:"Musisz pamiętać, o której zaczyna się egzamin.", w:"rozpoczęcie", q:"Musisz pamiętać godzinę ___", a:["rozpoczęcia egzaminu"], e:"pamiętać + Acc (godzinę) + Gen отглагольного: rozpoczęcia egzaminu."}
 ]
},
{
 n:3, key:"rz", title:"Отглагольные существительные", pl:"Rzeczowniki odczasownikowe",
 fmt:"10 пропусков × 0,5 балла. Образовать существительное от глагола и поставить в нужный падеж.",
 rule:`
<p>Нужно сделать <b>две вещи</b>: образовать существительное и просклонять его под предложение. Чаще всего теряют балл на втором шаге.</p>
<h4>Действие</h4>
<ul>
<li><b>-nie / -cie</b>: czytać → czytanie, zrozumieć → zrozumienie, uniknąć → uniknięcie, zaginąć → zaginięcie, wejść → wejście, powstać → powstanie. Чередования: ogłosić → ogłoszenie, zalesić → zalesienie, obniżyć → obniżenie.</li>
<li><b>Короткие формы</b> (их надо знать наизусть): wybrać → wybór, pomóc → pomoc, odpocząć → odpoczynek, wrócić → powrót, zmienić → zmiana, krytykować → krytyka, sprzedać → sprzedaż, obniżyć → obniżka, ukraść → kradzież.</li>
<li><b>-acja / -encja</b>: migrować → migracja, organizować → organizacja, но konkurować → <b>konkurencja</b>.</li>
<li><b>-stwo</b>: kłamać → kłamstwo, zwyciężyć → zwycięstwo. <b>-ota</b>: tęsknić → tęsknota.</li>
</ul>
<h4>Кто делает</h4>
<ul><li><b>-acz</b>: badać → badacz, palić → palacz (но tłumaczyć → tłumacz). Мн. ч. Gen: badaczy.</li>
<li><b>-ca</b>: sprzedawać → sprzedawca, kierować → kierowca, obronić → obrońca. Склоняется как ж. р. в ед. ч.: z kierowcą.</li>
<li><b>-ik / -nik</b>: uczestniczyć → uczestnik, pracować → pracownik.</li></ul>
<h4>Склонение на -nie / -cie</h4>
<p>Как ср. р.: N zrozumienie, G zrozumienia, D zrozumieniu, I zrozumieniem, L zrozumieniu; мн. ч. G -ń: ogłoszeń.</p>
<div class="trap"><b>Ловушка.</b> Русский слух подсказывает «-ование» и «-ение» везде. Но <i>pomoc</i>, <i>wybór</i>, <i>odpoczynek</i>, <i>powrót</i>, <i>zmiana</i> на экзамене засчитываются именно так. После «po» + Loc меняется и корень: po wyborze, po powrocie.</div>
`,
 items:[
 {id:"r01", q:"___ (powstać) Unii Europejskiej zmieniło mapę kontynentu.", a:["powstanie"], e:"Подлежащее, Nom: powstanie."},
 {id:"r02", q:"Kluczem do sukcesu jest ___ (uniknąć) błędów.", a:["uniknięcie"], e:"uniknąć → uniknięcie (-cie); Nom после «jest»."},
 {id:"r03", q:"Nie znosi ___ (kłamać).", a:["kłamstwa"], s:{"kłamania":"Форма грамматически возможна, но на экзамене ожидают существительное kłamstwo."}, e:"nie znosić + Gen: kłamstwa."},
 {id:"r04", q:"Po latach na emigracji czuł ogromną ___ (tęsknić) za krajem.", a:["tęsknotę"], e:"tęsknić → tęsknota; Acc ж. р.: tęsknotę."},
 {id:"r05", q:"Zespół ___ (badać) z Poznania opublikował wyniki.", a:["badaczy"], e:"badać → badacz; zespół + Gen pl: badaczy (не badaczów)."},
 {id:"r06", q:"Mała firma nie wytrzymała ___ (konkurować) z zagranicznymi sieciami.", a:["konkurencji"], e:"konkurować → konkurencja; nie wytrzymać + Gen: konkurencji."},
 {id:"r07", q:"Zjawisko ___ (migrować) ptaków od dawna fascynuje naukowców.", a:["migracji"], e:"migrować → migracja; zjawisko + Gen: migracji."},
 {id:"r08", q:"Gmina planuje ___ (zalesić) nieużytków.", a:["zalesienie"], e:"zalesić → zalesienie; planować + Acc."},
 {id:"r09", q:"Bez ___ (zrozumieć) tekstu nie odpowiesz na pytania.", a:["zrozumienia"], e:"bez + Gen: zrozumienia."},
 {id:"r10", q:"Wszyscy czekali na ___ (ogłosić) wyników.", a:["ogłoszenie"], e:"ogłosić → ogłoszenie (ś→sz); czekać na + Acc."},
 {id:"r11", q:"Lekarz zalecił mu kilkudniowy ___ (odpocząć).", a:["odpoczynek"], e:"odpocząć → odpoczynek (м. р.); Acc = Nom."},
 {id:"r12", q:"Z ___ (wychować) dzieci wiąże się wiele obowiązków.", a:["wychowaniem"], e:"wiązać się z + Instr: z wychowaniem."},
 {id:"r13", q:"Nauczyciel pochwalił ją za staranne ___ (przygotować się) do lekcji.", a:["przygotowanie"], e:"za + Acc: przygotowanie (się уходит в существительном)."},
 {id:"r14", q:"___ (sprzedawać) zapytał, czego szukamy.", a:["sprzedawca"], e:"Деятель: sprzedawać → sprzedawca."},
 {id:"r15", q:"Organizatorzy podziękowali wszystkim ___ (uczestniczyć) konferencji.", a:["uczestnikom"], e:"podziękować + Dat: uczestnikom."},
 {id:"r16", q:"Od lat zajmuje się ___ (tłumaczyć) literatury angielskiej.", a:["tłumaczeniem"], s:{"przekładem":"Верно по смыслу, но образовано не от данного глагола."}, e:"zajmować się + Instr: tłumaczeniem."},
 {id:"r17", q:"W czasie ___ (zwiedzać) muzeum nie wolno robić zdjęć.", a:["zwiedzania"], e:"w czasie + Gen: zwiedzania."},
 {id:"r18", q:"Rząd zapowiedział ___ (obniżyć) podatków.", a:["obniżkę","obniżenie"], e:"zapowiedzieć + Acc: obniżkę (или obniżenie)."},
 {id:"r19", q:"Jego ___ (zachowywać się) na lekcji było skandaliczne.", a:["zachowanie"], e:"Подлежащее, Nom: zachowanie."},
 {id:"r20", q:"Każdy ___ (palić) wie, że papierosy szkodzą zdrowiu.", a:["palacz"], e:"Деятель: palić → palacz."},
 {id:"r21", q:"Kibice wierzyli w ___ (zwyciężyć) swojej drużyny.", a:["zwycięstwo"], e:"wierzyć w + Acc: zwycięstwo (zwyciężyć → zwycięstwo)."},
 {id:"r22", q:"Za okazaną ___ (pomóc) dziękujemy wszystkim wolontariuszom.", a:["pomoc"], e:"pomóc → pomoc (ж. р.); za + Acc = pomoc."},
 {id:"r23", q:"Po ___ (wybrać) nowego prezydenta nastroje się poprawiły.", a:["wyborze"], e:"wybrać → wybór; po + Loc: po wyborze (ó→o)."},
 {id:"r24", q:"Wciąż szukamy ___ (rozwiązać) tego problemu.", a:["rozwiązania"], e:"szukać + Gen: rozwiązania."},
 {id:"r25", q:"Policja prowadzi śledztwo w sprawie ___ (zaginąć) nastolatka.", a:["zaginięcia"], e:"w sprawie + Gen: zaginięcia."},
 {id:"r26", q:"Nie wyobrażam sobie życia bez ___ (czytać).", a:["czytania"], e:"bez + Gen: czytania."},
 {id:"r27", q:"___ (kierować) muszą zachować szczególną ostrożność.", a:["kierowcy"], e:"kierować → kierowca; Nom pl: kierowcy."},
 {id:"r28", q:"Konferencja dotyczyła ___ (zmienić) klimatu.", a:["zmian","zmiany"], e:"dotyczyć + Gen: zmian (pl) / zmiany (sg)."},
 {id:"r29", q:"Przy ___ (wejść) do muzeum trzeba okazać bilet.", a:["wejściu"], e:"przy + Loc: przy wejściu."},
 {id:"r30", q:"Decyzja rządu spotkała się z ostrą ___ (krytykować) opozycji.", a:["krytyką"], e:"spotkać się z + Instr: z krytyką."},
 {id:"r31", q:"Sąsiad został oskarżony o ___ (ukraść) samochodu.", a:["kradzież"], e:"ukraść → kradzież (ж. р.); oskarżyć o + Acc = kradzież."},
 {id:"r32", q:"Po ___ (wrócić) z wakacji zaczął szukać pracy.", a:["powrocie"], e:"wrócić → powrót; po + Loc: po powrocie."}
 ]
},
{
 n:4, key:"adj", title:"Прилагательные", pl:"Przymiotniki",
 fmt:"10 пропусков × 0,5 балла. Образовать прилагательное от слова или сочетания и согласовать с существительным.",
 rule:`
<p>Снова два шага: <b>образовать</b> прилагательное и <b>согласовать</b> его по роду, числу и падежу с существительным. Прилагательные от названий мест пишутся с маленькой буквы.</p>
<h4>Основные суффиксы</h4>
<ul>
<li><b>-ski / -cki / -dzki</b> (места, народы): Gdańsk → gdański, Kraków → krakowski, Warszawa → warszawski, wieś → wiejski, Włochy → włoski, Niemcy → niemiecki, Łódź → łódzki.</li>
<li><b>-owy</b>: nauka → naukowy, świat → światowy, środowisko → środowiskowy, ubezpieczenie → ubezpieczeniowy, wyjątek → wyjątkowy.</li>
<li><b>-czy</b>: gospodarka → gospodarczy.</li>
<li><b>-ny / -any</b>: pismo → pisemny, skóra → skórzany, szkło → szklany, drewno → drewniany.</li>
<li><b>-iczny / -yczny</b>: historia → historyczny, polityka → polityczny, magia → magiczny, architektura → <b>architektoniczny</b>.</li>
<li><b>-cja → -cyjny</b>: cywilizacja → cywilizacyjny, tradycja → tradycyjny.</li>
</ul>
<h4>Из сочетаний (часто на экзамене)</h4>
<p>nad morzem → <b>nadmorski</b>, przy szkole → przyszkolny, przed wojną → przedwojenny, między narodami → międzynarodowy, bez trosk → <b>beztroski</b>, bez awarii → <b>bezawaryjny</b>, bez pracy → bezrobotny, wiele pięter → <b>wielopiętrowy</b>, jeden dzień → jednodniowy, dla dwóch osób → dwuosobowy, średni wiek → średniowieczny.</p>
<div class="trap"><b>Ловушки для русского слуха.</b> «Архитектурный» = architektoniczny, «научный» = naukowy, «экономический» = gospodarczy/ekonomiczny. Не забывай про мужско-личную форму мн. ч.: naukowi pracownicy, но naukowe badania.</div>
`,
 items:[
 {id:"p01", q:"Mieszkamy w ___ (Gdańsk) dzielnicy Oliwa.", a:["gdańskiej"], e:"Gdańsk → gdański; w + Loc ж. р.: gdańskiej."},
 {id:"p02", q:"Wakacje spędziliśmy w małej ___ (nad morzem) miejscowości.", a:["nadmorskiej"], e:"nad morzem → nadmorski; Loc ж. р.: nadmorskiej."},
 {id:"p03", q:"Często wspominał swoje ___ (bez trosk) dzieciństwo.", a:["beztroskie"], e:"bez trosk → beztroski; Acc ср. р.: beztroskie."},
 {id:"p04", q:"Mieszkają na ostatnim piętrze ___ (wiele pięter) bloku.", a:["wielopiętrowego"], e:"wielopiętrowy; Gen м. р.: wielopiętrowego."},
 {id:"p05", q:"Kościół ma niezwykłe walory ___ (architektura).", a:["architektoniczne"], e:"architektura → architektoniczny; мн. ч. не м.-личн.: architektoniczne."},
 {id:"p06", q:"To jedno z największych osiągnięć ___ (cywilizacja).", a:["cywilizacyjnych"], e:"cywilizacja → cywilizacyjny; Gen pl: cywilizacyjnych."},
 {id:"p07", q:"Producent gwarantuje ___ (bez awarii) działanie urządzenia.", a:["bezawaryjne"], e:"bez awarii → bezawaryjny; Acc ср. р.: bezawaryjne."},
 {id:"p08", q:"Kupiła sobie ___ (skóra) kurtkę.", a:["skórzaną"], e:"skóra → skórzany; Acc ж. р.: skórzaną."},
 {id:"p09", q:"Zjedliśmy kolację w ___ (Włochy) restauracji.", a:["włoskiej"], e:"Włochy → włoski (с маленькой буквы); Loc ж. р.: włoskiej."},
 {id:"p10", q:"To był zupełnie ___ (wyjątek) przypadek.", a:["wyjątkowy"], e:"wyjątek → wyjątkowy; Nom м. р."},
 {id:"p11", q:"Problemy ___ (środowisko) dotyczą nas wszystkich.", a:["środowiskowe"], s:{"ekologiczne":"Верно по смыслу, но образовано не от данного слова."}, e:"środowisko → środowiskowy; Nom pl не м.-личн.: środowiskowe."},
 {id:"p12", q:"Coraz więcej młodych ludzi wyjeżdża z terenów ___ (wieś).", a:["wiejskich"], e:"wieś → wiejski; Gen pl: wiejskich."},
 {id:"p13", q:"Profesor prowadzi badania ___ (nauka) nad pamięcią.", a:["naukowe"], e:"nauka → naukowy; Acc pl не м.-личн.: naukowe."},
 {id:"p14", q:"Pracuje jako agent w firmie ___ (ubezpieczenie).", a:["ubezpieczeniowej"], e:"ubezpieczenie → ubezpieczeniowy; Loc ж. р."},
 {id:"p15", q:"Skargę trzeba złożyć w formie ___ (pismo).", a:["pisemnej"], e:"pismo → pisemny; Gen ж. р. (formy): pisemnej."},
 {id:"p16", q:"Był to wieczór o ___ (magia) atmosferze.", a:["magicznej"], e:"magia → magiczny; o + Loc ж. р.: magicznej."},
 {id:"p17", q:"Dzieci bawiły się na ___ (przy szkole) boisku.", a:["przyszkolnym"], e:"przy szkole → przyszkolny (не przedszkolny = детсадовский); Loc ср. р."},
 {id:"p18", q:"Mieszkamy w ___ (przed wojną) kamienicy.", a:["przedwojennej"], e:"przed wojną → przedwojenny; Loc ж. р."},
 {id:"p19", q:"Wziął udział w ___ (między narodami) konferencji.", a:["międzynarodowej"], e:"między narodami → międzynarodowy; Loc ж. р."},
 {id:"p20", q:"Zarezerwowaliśmy pokój ___ (dla dwóch osób).", a:["dwuosobowy"], e:"dla dwóch osób → dwuosobowy; Acc м. неодуш. = Nom."},
 {id:"p21", q:"Firma szuka pracowników ___ (odpowiedzialność) i samodzielnych.", a:["odpowiedzialnych"], e:"odpowiedzialność → odpowiedzialny; Gen pl: odpowiedzialnych."},
 {id:"p22", q:"Upadek muru berlińskiego był ___ (historia) chwilą dla Europy.", a:["historyczną"], e:"historia → historyczny; Instr ж. р. после «był»: historyczną."},
 {id:"p23", q:"Na stole stał ___ (szkło) wazon.", a:["szklany"], e:"szkło → szklany; Nom м. р."},
 {id:"p24", q:"Ekonomiści mówili o ___ (gospodarka) skutkach kryzysu.", a:["gospodarczych"], e:"gospodarka → gospodarczy; o + Loc pl: gospodarczych."},
 {id:"p25", q:"W regionie wzrosła liczba osób ___ (bez pracy).", a:["bezrobotnych"], e:"bez pracy → bezrobotny; Gen pl: bezrobotnych."},
 {id:"p26", q:"Zamek wpisano na listę ___ (świat) dziedzictwa UNESCO.", a:["światowego"], e:"świat → światowy; Gen ср. р.: światowego."},
 {id:"p27", q:"Zwiedzaliśmy ___ (średni wiek) zamek nad Wisłą.", a:["średniowieczny"], e:"średni wiek → średniowieczny; Acc м. неодуш."},
 {id:"p28", q:"Kraj przeżywa poważny kryzys ___ (polityka).", a:["polityczny"], e:"polityka → polityczny; Acc м. неодуш."},
 {id:"p29", q:"Szkoła zorganizowała ___ (jeden dzień) wycieczkę do Torunia.", a:["jednodniową"], e:"jeden dzień → jednodniowy; Acc ж. р.: jednodniową."},
 {id:"p30", q:"Pracownicy ___ (nauka) uczelni protestowali.", a:["naukowi"], e:"Мужско-личный Nom pl: naukowi (-owy → -owi)."},
 {id:"p31", q:"Zatrzymaliśmy się w ___ (drewno) domku w górach.", a:["drewnianym"], e:"drewno → drewniany; Loc м. р.: drewnianym."},
 {id:"p32", q:"Na święta przygotowujemy potrawy ___ (tradycja).", a:["tradycyjne"], e:"tradycja → tradycyjny; Acc pl не м.-личн.: tradycyjne."}
 ]
},
{
 n:5, key:"conj", title:"Союзы и частицы", pl:"Spójniki i partykuły",
 fmt:"10 пропусков × 0,5 балла. В рамке 12 слов, 2 лишних. Здесь каждый пропуск с вариантами.",
 rule:`
<p>На экзамене слова даны в рамке. Начинай с <b>парных</b> союзов: вторая часть (ale, jak i, lecz także, to) видна в тексте и сразу подсказывает первую.</p>
<div class="scroll"><table class="tbl">
<tr><td><b>wprawdzie…, ale / lecz / jednak</b></td><td>правда…, но</td></tr>
<tr><td><b>zarówno… jak (i)</b></td><td>как…, так и</td></tr>
<tr><td><b>nie tylko…, lecz / ale także / również</b></td><td>не только…, но и</td></tr>
<tr><td><b>nie dość, że…, to jeszcze</b></td><td>мало того что…, так ещё</td></tr>
<tr><td><b>im…, tym</b></td><td>чем…, тем</td></tr>
<tr><td><b>ani… ani</b></td><td>ни… ни</td></tr>
<tr><td><b>bowiem</b></td><td>так как; не стоит первым: <i>był bowiem chory</i></td></tr>
<tr><td><b>zaś / natomiast</b></td><td>а, же; противопоставление. zaś обычно после первого слова</td></tr>
<tr><td><b>skoro</b></td><td>раз уж</td></tr>
<tr><td><b>chyba że</b></td><td>разве что, если только не</td></tr>
<tr><td><b>jakoby</b></td><td>будто бы (автор сомневается)</td></tr>
<tr><td><b>mianowicie</b></td><td>а именно</td></tr>
<tr><td><b>zresztą</b></td><td>впрочем, к тому же</td></tr>
<tr><td><b>czyli</b></td><td>то есть</td></tr>
<tr><td><b>zatem / więc</b></td><td>значит, поэтому</td></tr>
<tr><td><b>mimo że / chociaż / choć</b></td><td>хотя</td></tr>
<tr><td><b>gdyby</b> + -m, -ś…</td><td>если бы: gdybym, gdybyś</td></tr>
<tr><td><b>dopiero</b></td><td>только (не раньше чем), всего лишь</td></tr>
<tr><td><b>wręcz</b></td><td>прямо-таки, даже</td></tr>
<tr><td><b>nawet</b></td><td>даже</td></tr>
<tr><td><b>oby</b></td><td>хоть бы, дай бог</td></tr>
<tr><td><b>czyżby</b></td><td>неужели</td></tr>
</table></div>
<div class="trap"><b>Ловушка.</b> «Он пришёл только в полночь» = <i>przyszedł dopiero o północy</i>, а не «tylko». «Мой брат же любит море» = <i>mój brat zaś</i>, а не «zaś mój brat».</div>
`,
 items:[
 {id:"s01", q:"___ nie znam go dobrze, ale wydaje się sympatyczny.", o:["Wprawdzie","Mianowicie","Skoro","Zatem"], a:["wprawdzie"], e:"wprawdzie…, ale = правда…, но. Вторая часть «ale» подсказывает ответ."},
 {id:"s02", q:"Na wycieczkę pojadą ___ uczniowie, jak i nauczyciele.", o:["zarówno","nie tylko","zaś","bądź"], a:["zarówno"], e:"zarówno… jak i = как…, так и."},
 {id:"s03", q:"Ten projekt jest ___ drogi, lecz także trudny w realizacji.", o:["nie tylko","zarówno","wprawdzie","chyba"], a:["nie tylko"], e:"nie tylko…, lecz także = не только…, но и."},
 {id:"s04", q:"Nie przyszedł na spotkanie, był ___ chory.", o:["bowiem","zatem","mianowicie","jakoby"], a:["bowiem"], e:"bowiem = так как; стоит не в начале, а после первого слова части."},
 {id:"s05", q:"Ja lubię góry, moja siostra ___ woli morze.", o:["zaś","bowiem","zatem","mianowicie"], a:["zaś"], e:"zaś = а, же (противопоставление), после первого элемента: «moja siostra zaś»."},
 {id:"s06", q:"___ już przyszedłeś, pomóż mi z tym stołem.", o:["Skoro","Chyba że","Mianowicie","Wprawdzie"], a:["skoro"], e:"skoro = раз уж."},
 {id:"s07", q:"Przyjdę na pewno, ___ coś mi wypadnie.", o:["chyba że","skoro","zatem","czyli"], a:["chyba że"], e:"chyba że = если только не."},
 {id:"s08", q:"W szkole krążą plotki, ___ dyrektor miał odejść.", o:["jakoby","bowiem","zaś","dopiero"], a:["jakoby"], e:"jakoby = будто бы; говорящий не уверен в правде."},
 {id:"s09", q:"Brakuje nam tylko jednego, ___ czasu.", o:["mianowicie","zresztą","jakoby","skoro"], a:["mianowicie"], e:"mianowicie = а именно; уточнение."},
 {id:"s10", q:"Nie chce mi się iść do kina, ___ nie mam pieniędzy.", o:["zresztą","mianowicie","chyba że","jakoby"], a:["zresztą"], e:"zresztą = впрочем, к тому же; добавляет ещё одну причину."},
 {id:"s11", q:"Wrócił do domu ___ o północy.", o:["dopiero","tylko że","zaś","wręcz"], a:["dopiero"], e:"dopiero = только (позже ожиданий). Русское «только» тут не tylko."},
 {id:"s12", q:"Ta propozycja jest nie tylko zła, ale ___ absurdalna.", o:["wręcz","dopiero","zatem","czyli"], a:["wręcz"], e:"wręcz = прямо-таки, даже; усиливает."},
 {id:"s13", q:"Spóźniliśmy się na pociąg, ___ musieliśmy wziąć taksówkę.", o:["zatem","bowiem","jakoby","chyba że"], a:["zatem"], e:"zatem = поэтому, значит; следствие."},
 {id:"s14", q:"Był bardzo zmęczony, ___ nie przestał pracować.", o:["jednak","bowiem","skoro","jakoby"], a:["jednak"], e:"jednak = однако."},
 {id:"s15", q:"___ się starał, nie zdał egzaminu.", o:["Mimo że","Skoro","Ponieważ","Jeżeli"], a:["mimo że"], e:"mimo że = хотя, несмотря на то что."},
 {id:"s16", q:"Uczę się codziennie, ___ zdać egzamin na C1.", o:["aby","bowiem","zaś","jakoby"], a:["aby"], e:"aby = чтобы (цель)."},
 {id:"s17", q:"Im więcej czytasz, ___ lepiej piszesz.", o:["tym","tak","to","zatem"], a:["tym"], e:"im…, tym = чем…, тем."},
 {id:"s18", q:"Pomógł mi, ___ wcale nie musiał.", o:["choć","skoro","zatem","czyli"], a:["choć"], e:"choć = хотя."},
 {id:"s19", q:"Przyjechał w niedzielę, ___ dzień przed egzaminem.", o:["czyli","zatem","bowiem","zaś"], a:["czyli"], e:"czyli = то есть; уточняет."},
 {id:"s20", q:"Nie lubi ___ kawy, ani herbaty.", o:["ani","albo","zarówno","nawet"], a:["ani"], e:"ani… ani = ни… ни."},
 {id:"s21", q:"Zadzwoń do mnie, ___ tylko dojedziesz na miejsce.", o:["jak","czy","zaś","ani"], a:["jak"], e:"jak tylko = как только."},
 {id:"s22", q:"___ mnie posłuchał, nie miałbyś teraz problemów.", o:["Gdybyś","Jeśli","Skoro","Chociaż"], a:["gdybyś"], e:"Нереальное условие: gdyby + личное окончание: gdybyś."},
 {id:"s23", q:"Nie dość, że się spóźnił, ___ jeszcze zapomniał książki.", o:["to","lecz także","zaś","więc"], a:["to"], e:"nie dość, że…, to jeszcze = мало того что…, так ещё."},
 {id:"s24", q:"Ten film zachwycił ___ najbardziej wymagających krytyków.", o:["nawet","dopiero","zatem","czyli"], a:["nawet"], e:"nawet = даже."},
 {id:"s25", q:"___ znowu się spóźnił? Nie wierzę!", o:["Czyżby","Oby","Niech","Skoro"], a:["czyżby"], e:"czyżby = неужели; удивление, сомнение."},
 {id:"s26", q:"___ jutro była ładna pogoda!", o:["Oby","Czyżby","Niech","Gdyby"], a:["oby"], e:"oby = хоть бы, дай бог; пожелание с формой на -ła/-ł."},
 {id:"s27", q:"Sprawa wydaje się prosta, ___ w rzeczywistości jest bardzo skomplikowana.", o:["natomiast","bowiem","jakoby","zatem"], a:["natomiast"], e:"natomiast = а, однако; противопоставление."},
 {id:"s28", q:"Nie wiem, ___ zdążę przed ósmą.", o:["czy","że","aby","oby"], a:["czy"], e:"Косвенный вопрос: czy = ли."}
 ]
},
{
 n:6, key:"part", title:"Причастия и деепричастия", pl:"Imiesłowy",
 fmt:"10 пропусков × 0,5 балла. Образовать нужное причастие от глагола в скобках и согласовать.",
 rule:`
<div class="scroll"><table class="tbl">
<tr><th>Тип</th><th>Вид</th><th>Как образовать</th><th>Пример</th></tr>
<tr><td><b>-ący</b> (действительное)</td><td>только несов.</td><td>3 л. мн. ч. + -cy</td><td>czytają → czytający, bawiące się dzieci</td></tr>
<tr><td><b>-ny / -ony / -ty</b> (страдательное)</td><td>переходные, оба вида</td><td>от основы</td><td>przeczytany, zrobiony, przyniesiony, zamknięty, otwarty</td></tr>
<tr><td><b>-ąc</b> (деепр. одновременное)</td><td>только несов.</td><td>3 л. мн. ч. + -c</td><td>czytając, wiedząc, będąc</td></tr>
<tr><td><b>-wszy / -łszy</b> (деепр. предшествующее)</td><td>только сов.</td><td>от прош. вр.: -ł → -wszy; согласный + ł → -łszy</td><td>przeczytawszy, wróciwszy; przyszedłszy, zjadłszy, odnalazłszy</td></tr>
</table></div>
<ul>
<li><b>-ący</b> и <b>-ny/-ty</b> склоняются как прилагательные: o kobiecie siedzącej obok, w zamkniętym pokoju. Мужско-личное мн. ч.: zrobieni, zamknięci, przyniesieni.</li>
<li><b>-ąc</b> и <b>-wszy</b> не склоняются. «się» остаётся: zapoznawszy się.</li>
<li>Чередования в страдательных: przynieść → przyniesiony, dostrzec → dostrzeżony, przełożyć → przełożony.</li>
<li><b>Правило одного подлежащего</b>: деепричастие можно, только если действия выполняет тот же человек. <i>Wracając do domu, spotkałem kolegę</i> ✓. <i>Wracając do domu, zaczął padać deszcz</i> ✗.</li>
</ul>
<div class="trap"><b>Ловушки.</b> «Прочитав» по-польски <i>przeczytawszy</i>, а не «przeczytając». -ąc образуется только от несовершенного вида, -wszy только от совершенного. «Съев» = <i>zjadłszy</i>.</div>
`,
 items:[
 {id:"i01", q:"Policja zatrzymała mężczyznę ___ (ukrywać się) przed wymiarem sprawiedliwości.", a:["ukrywającego się"], e:"Действительное -ący, Acc м.-личн. = Gen: ukrywającego się."},
 {id:"i02", q:"Książka ___ (przełożyć) na trzydzieści języków stała się bestsellerem.", a:["przełożona"], e:"Страдательное от przełożyć: przełożony; Nom ж. р.: przełożona."},
 {id:"i03", q:"Zmiany ___ (dostrzec) przez badaczy okazały się trwałe.", a:["dostrzeżone"], e:"dostrzec → dostrzeżony (c→ż); Nom pl не м.-личн.: dostrzeżone."},
 {id:"i04", q:"___ (odpowiadać) na pytania, patrzył w okno.", a:["odpowiadając"], e:"Одновременное действие, несов. вид: odpowiadając."},
 {id:"i05", q:"___ (odnaleźć) dokumenty, archiwista natychmiast zawiadomił dyrektora.", a:["odnalazłszy"], e:"Сначала нашёл, потом сообщил: сов. вид, odnalazł → odnalazłszy."},
 {id:"i06", q:"___ (zapoznać się) z regulaminem, podpisał umowę.", a:["zapoznawszy się"], e:"Предшествующее: zapoznał się → zapoznawszy się."},
 {id:"i07", q:"___ (zarazić się) od brata, przez tydzień leżał w łóżku.", a:["zaraziwszy się"], e:"Предшествующее: zaraził się → zaraziwszy się."},
 {id:"i08", q:"Dzieci ___ (bawić się) na podwórku były bardzo głośne.", a:["bawiące się"], e:"-ący от bawią się; Nom pl не м.-личн.: bawiące się."},
 {id:"i09", q:"Wszystkie ___ (zgłosić) prace zostaną ocenione.", a:["zgłoszone"], e:"zgłosić → zgłoszony (s→sz); Nom pl: zgłoszone."},
 {id:"i10", q:"Wczoraj obejrzałam film ___ (nakręcić) w Łodzi.", a:["nakręcony"], e:"Страдательное: nakręcony; Acc м. неодуш."},
 {id:"i11", q:"Rozmawiał z kobietą ___ (siedzieć) obok.", a:["siedzącą"], e:"-ący от siedzą; z + Instr ж. р.: siedzącą."},
 {id:"i12", q:"___ (wrócić) do domu, od razu poszedł spać.", a:["wróciwszy"], e:"wrócił → wróciwszy."},
 {id:"i13", q:"___ (przyjść) do pracy, włączył komputer.", a:["przyszedłszy"], e:"Основа на согласный: przyszedł → przyszedłszy."},
 {id:"i14", q:"___ (zjeść) śniadanie, wyszła z domu.", a:["zjadłszy"], e:"zjadł → zjadłszy."},
 {id:"i15", q:"W ___ (zamknąć) pokoju było duszno.", a:["zamkniętym"], e:"zamknąć → zamknięty; w + Loc м. р.: zamkniętym."},
 {id:"i16", q:"Pracownicy ___ (mieszkać) poza miastem dostają dodatek.", a:["mieszkający"], e:"-ący, Nom pl м.-личн.: mieszkający."},
 {id:"i17", q:"Przeczytaj uważnie ___ (zaznaczyć) fragmenty.", a:["zaznaczone"], e:"zaznaczony; Acc pl не м.-личн.: zaznaczone."},
 {id:"i18", q:"Uczniów ___ (pisać) test poproszono o ciszę.", a:["piszących"], e:"piszą → piszący; Acc м.-личн. pl = Gen: piszących."},
 {id:"i19", q:"To najczęściej ___ (czytać) polski autor.", a:["czytany"], e:"Страдательное от несов.: czytany."},
 {id:"i20", q:"Nie lubię ludzi ___ (narzekać) na wszystko.", a:["narzekających"], e:"narzekają → narzekający; Gen pl: narzekających."},
 {id:"i21", q:"Przy ___ (otworzyć) oknie nie mogę zasnąć.", a:["otwartym"], e:"otworzyć → otwarty (особая форма); przy + Loc: otwartym."},
 {id:"i22", q:"___ (wiedzieć), że nie zdąży, zadzwonił do szefa.", a:["wiedząc"], e:"wiedzą → wiedząc."},
 {id:"i23", q:"___ (być) zmęczonym, poszedł wcześniej spać.", a:["będąc"], e:"От «być» деепричастие: będąc."},
 {id:"i24", q:"Mówił o problemach ___ (dotyczyć) młodzieży.", a:["dotyczących"], e:"dotyczą → dotyczący; o + Loc pl: dotyczących."},
 {id:"i25", q:"List ___ (napisać) odręcznie trudno było odczytać.", a:["napisany"], e:"napisany; Nom/Acc м. р."},
 {id:"i26", q:"___ (przeczytać) list, schowała go do szuflady.", a:["przeczytawszy"], e:"przeczytał → przeczytawszy."},
 {id:"i27", q:"Dom ___ (zbudować) w XIX wieku wymaga remontu.", a:["zbudowany"], e:"zbudowany; Nom м. р."},
 {id:"i28", q:"Obserwowaliśmy ptaki ___ (odlatywać) na południe.", a:["odlatujące"], e:"odlatują → odlatujący; Acc pl не м.-личн.: odlatujące."},
 {id:"i29", q:"Nie było tam nikogo ___ (znać) odpowiedź.", a:["znającego"], e:"znają → znający; Gen м. р. после «nikogo»: znającego."},
 {id:"i30", q:"W ___ (przynieść) przez niego torbie były stare listy.", a:["przyniesionej"], e:"przynieść → przyniesiony; w + Loc ж. р.: przyniesionej."},
 {id:"i31", q:"Wszyscy ___ (zaprosić) goście już przyszli.", a:["zaproszeni"], e:"zaprosić → zaproszony; Nom pl м.-личн.: zaproszeni."}
 ]
},
{
 n:7, key:"asp", title:"Вид и формы глагола", pl:"Aspekt i formy czasownika",
 fmt:"10 пропусков × 0,5 балла. Выбрать глагол из пары и поставить в нужную форму.",
 rule:`
<h4>Когда какой вид</h4>
<ul>
<li><b>Несовершенный</b>: процесс, фон, повтор, привычка (codziennie, często, przez cały dzień, podczas gdy).</li>
<li><b>Совершенный</b>: результат, однократное действие, последовательность (nagle, w końcu, już, w ciągu godziny).</li>
<li>После <b>zaczynać/zacząć, przestawać/przestać, kończyć/skończyć</b> только несов. инфинитив: <i>Przestań krzyczeć</i>, <i>Zaczął pisać</i>.</li>
<li>После <b>udało się, zdążyć, musieć</b> (о результате) обычно сов.: <i>udało mi się zdać</i>.</li>
<li><b>Отрицательный императив</b>: обычно несов. <i>Nie otwieraj okna!</i> Совершенный только как предупреждение о нечаянном: <i>Nie zapomnij kluczy!</i></li>
<li><b>Будущее</b>: сов. простое (przeczytam), несов. сложное (będę czytać / będę czytał).</li>
</ul>
<h4>Безличные формы на -no / -to</h4>
<p>Значат «сделали» без указания, кто: zbudowano, sprzedano, wystrzelono, otwarto, zamknięto. Только прошедшее время. Страдательный залог: <b>zostać</b> + сов. (umowa została podpisana), <b>być</b> + несов. (most był budowany).</p>
<h4>Трудные пары</h4>
<p>ulegać/ulec (uległ, ulegnie) · dowodzić/dowieść (dowiódł, dowiedli) · stawać się/stać się (stał się, stanie się) · następować/nastąpić (nastąpi) · zasypiać/zasnąć (zasnął) · uznawać/uznać (uznał) · rosnąć/wzrosnąć (wzrósł).</p>
<div class="trap"><b>Ловушка.</b> <i>zdawać egzamin</i> значит «сдавать» (можно и не сдать), <i>zdać</i> значит «сдать успешно». «Он три раза сдавал и не сдал» = <i>trzy razy zdawał, ale nie zdał</i>.</div>
`,
 items:[
 {id:"a01", q:"Sąd ___ (uznawać/uznać) wczoraj oskarżonego za winnego.", a:["uznał"], e:"Однократный результат вчера: сов. uznał."},
 {id:"a02", q:"Pod wpływem kolegów często ___ (ulegać/ulec) pokusom.", a:["ulega"], e:"«często» = повтор: несов., наст. вр.: ulega."},
 {id:"a03", q:"W 2020 roku badacze ostatecznie ___ (dowodzić/dowieść), że sen wpływa na pamięć.", a:["dowiedli","dowiedli tego"], e:"«ostatecznie» = результат: сов. dowieść; прош. м.-личн. мн.: dowiedli."},
 {id:"a04", q:"Po jednym występie w telewizji z dnia na dzień ___ (stawać się/stać się) sławny.", a:["stał się"], e:"Резкий результат: сов. stał się."},
 {id:"a05", q:"Rakietę ___ (wystrzeliwać/wystrzelić) wczoraj o dziesiątej.", a:["wystrzelono"], e:"Безличная форма прош. вр. от сов.: wystrzelono."},
 {id:"a06", q:"Zmiana przepisów ___ (następować/nastąpić) w przyszłym roku.", a:["nastąpi"], e:"Однократное событие в будущем: сов. nastąpi."},
 {id:"a07", q:"Nie ___ (otwierać/otworzyć) okna, jest zimno!", a:["otwieraj"], e:"Отрицательный императив, просьба/запрет: несов. otwieraj."},
 {id:"a08", q:"Kiedy ___ (czytać/przeczytać) tę książkę, oddam ci ją.", a:["przeczytam"], e:"Сначала дочитаю, потом отдам: сов. будущее przeczytam."},
 {id:"a09", q:"Zaczął ___ (pisać/napisać) powieść w wieku czterdziestu lat.", a:["pisać"], e:"После zacząć только несов. инфинитив."},
 {id:"a10", q:"Codziennie ___ (wstawać/wstać) o szóstej.", a:["wstaję"], e:"Привычка: несов., 1 л. ед. ч.: wstaję."},
 {id:"a11", q:"Przestań ___ (krzyczeć/krzyknąć)!", a:["krzyczeć"], e:"После przestać только несов."},
 {id:"a12", q:"Ten most ___ (budować/zbudować) przez trzy lata.", a:["budowano"], e:"«przez trzy lata» = процесс: несов.; безлично: budowano."},
 {id:"a13", q:"Gdybyś mnie wtedy ___ (słuchać/posłuchać), nie byłoby problemu.", a:["posłuchał"], s:{"słuchał":"Возможно, но речь об одном совете в прошлом, поэтому лучше сов. posłuchał."}, e:"Один конкретный совет: сов. posłuchał."},
 {id:"a14", q:"Nagle ktoś ___ (pukać/zapukać) do drzwi.", a:["zapukał"], e:"«nagle» = однократно: сов. zapukał."},
 {id:"a15", q:"Podczas gdy on ___ (gotować/ugotować) obiad, ona sprzątała mieszkanie.", a:["gotował"], e:"Два параллельных процесса: несов. gotował."},
 {id:"a16", q:"Udało mu się ___ (zdawać/zdać) egzamin za pierwszym razem.", a:["zdać"], e:"Успешный результат: сов. zdać."},
 {id:"a17", q:"Egzamin na prawo jazdy ___ (zdawać/zdać) trzy razy, ale bez skutku.", a:["zdawał"], e:"Попытки без результата: несов. zdawał."},
 {id:"a18", q:"Obiecuję, że więcej się nie ___ (spóźniać/spóźnić).", a:["spóźnię"], e:"Обещание об одном случае в будущем: сов. spóźnię się."},
 {id:"a19", q:"Tylko nie ___ (zapominać/zapomnieć) o kluczach!", a:["zapomnij"], e:"Предупреждение о нечаянном действии: сов. в отрицательном императиве: zapomnij."},
 {id:"a20", q:"Wszystkie bilety ___ (sprzedawać/sprzedać) w ciągu godziny.", a:["sprzedano"], e:"«w ciągu godziny» = результат: сов.; безлично: sprzedano."},
 {id:"a21", q:"Wczoraj lekarz ___ (zalecać/zalecić) mi odpoczynek.", a:["zalecił"], e:"Однократное действие: zalecił."},
 {id:"a22", q:"Od rana ___ (próbować/spróbować) się do ciebie dodzwonić i nic!", a:["próbuję"], e:"Действие длится до сих пор: несов., наст. вр. próbuję."},
 {id:"a23", q:"Kiedy wróciłem, dzieci już ___ (zasypiać/zasnąć).", a:["zasnęły"], e:"«już» = результат: zasnęły (ж.-вещ. мн. ч.)."},
 {id:"a24", q:"Od przyszłego roku uczniowie sami ___ (decydować/zdecydować) o wyborze przedmiotów.", a:["będą decydować","będą decydowali"], e:"Регулярно в будущем: несов. сложное будущее."},
 {id:"a25", q:"Musisz ___ (odpowiadać/odpowiedzieć) na ten list do piątku.", a:["odpowiedzieć"], e:"Одно действие с результатом к сроку: сов. odpowiedzieć."},
 {id:"a26", q:"Ceny paliw wciąż ___ (rosnąć/wzrosnąć).", a:["rosną"], e:"«wciąż» = процесс: несов. rosną."},
 {id:"a27", q:"Umowa została ___ (podpisywać/podpisać) wczoraj w południe.", a:["podpisana"], e:"zostać + страдательное от сов.: podpisana."},
 {id:"a28", q:"Przez cały wieczór ___ (rozmawiać/porozmawiać) o polityce.", a:["rozmawialiśmy","rozmawiali","rozmawiały","rozmawiałem","rozmawiałam","rozmawiał","rozmawiała"], e:"«przez cały wieczór» = процесс: несов. rozmawialiśmy."},
 {id:"a29", q:"W ubiegłym roku liczba turystów ___ (rosnąć/wzrosnąć) o dziesięć procent.", a:["wzrosła"], e:"Итог за год: сов. wzrosła."}
 ]
},
{
 n:8, key:"decl", title:"Трудное склонение", pl:"Odmiana rzeczowników i zaimków",
 fmt:"10 пропусков × 0,5 балла. Поставить слово в нужную форму.",
 rule:`
<h4>Слова, которые надо выучить</h4>
<div class="scroll"><table class="tbl">
<tr><th></th><th>ед. ч.</th><th>мн. ч.</th></tr>
<tr><td>książę</td><td>księcia, księciu, księciem, o księciu</td><td>książęta, książąt, książętom, książętami</td></tr>
<tr><td>ksiądz</td><td>księdza, księdzu, księdzem</td><td>księża, księży, księżom, księżmi</td></tr>
<tr><td>przyjaciel</td><td>przyjaciela</td><td>przyjaciele, przyjaciół, przyjaciołom, przyjaciółmi</td></tr>
<tr><td>koń</td><td>konia</td><td>konie, koni, koniom, <b>końmi</b>, koniach</td></tr>
<tr><td>tydzień</td><td>tygodnia</td><td>tygodnie, tygodni</td></tr>
<tr><td>ręka</td><td>ręki, ręce, ręką</td><td>ręce, rąk, rękom, rękami/rękoma, rękach</td></tr>
<tr><td>oko / ucho</td><td>oka / ucha</td><td>oczy, oczu, oczom · uszy, uszu, uszom</td></tr>
<tr><td>muzeum, liceum, trofeum</td><td>не склоняется</td><td>muzea, <b>muzeów</b>, muzeom, muzeami, muzeach</td></tr>
<tr><td>poeta, sędzia</td><td>poety, poecie, poetą · sędziego, sędziemu, sędzią</td><td>poeci · sędziowie</td></tr>
</table></div>
<h4>Страны во мн. ч.</h4>
<p>Włochy → we Włoszech, z Włoch · Niemcy → w Niemczech, z Niemiec · Węgry → na Węgrzech, z Węgier · Czechy → w Czechach.</p>
<h4>Жители</h4>
<p>Węgier → Węgrzy (Gen Węgrów) · Polak → Polacy · Francuz → Francuzi. В Acc мн. ч. мужчин = Gen: widzę Polaków.</p>
<h4>Местоимения</h4>
<ul><li>oni/one: G, A ich (но A от one: <b>je</b>), D im, I nimi, L nich. После предлога n-: do nich, z nimi.</li>
<li>którykolwiek, jakikolwiek: склоняется только первая часть: o którejkolwiek godzinie.</li>
<li>wszelki, żaden как прилагательные: wszelkich starań, żadnych wątpliwości.</li></ul>
<h4>Gen pl без окончания</h4>
<p>krzesło → krzeseł, córka → córek, willa → willi, lekcja → lekcji, Maria → Marii (и в ед. ч. G/D/L).</p>
<div class="trap"><b>Ловушка.</b> В русском «музеев», в польском <i>muzeów</i>, но в ед. ч. «в музее» = <i>w muzeum</i> (без изменений). «С друзьями» = <i>z przyjaciółmi</i>, «с конями» = <i>z końmi</i>.</div>
`,
 items:[
 {id:"d01", q:"Dziennikarze rozmawiali z ___ (książę) Williamem.", a:["księciem"], e:"z + Instr: księciem."},
 {id:"d02", q:"W XVII wieku tym regionem rządzili ___ (książę, l.mn.).", a:["książęta"], e:"Nom pl: książęta."},
 {id:"d03", q:"Przyjechali powozem zaprzężonym w cztery ___ (koń).", a:["konie"], e:"w + Acc pl: konie."},
 {id:"d04", q:"Opiekuje się ___ (koń, l.mn.) w stadninie.", a:["końmi"], e:"opiekować się + Instr pl: końmi."},
 {id:"d05", q:"W Krakowie jest wiele ciekawych ___ (muzeum).", a:["muzeów"], e:"wiele + Gen pl: muzeów."},
 {id:"d06", q:"Mieszkają w jednej z tych nowoczesnych ___ (willa).", a:["willi"], e:"z + Gen pl: willi."},
 {id:"d07", q:"Zawodnik z dumą pokazał swoje ___ (trofeum, l.mn.).", a:["trofea"], e:"Acc pl: trofea."},
 {id:"d08", q:"Na nagrobku poety wyryto krótkie ___ (epitafium).", a:["epitafium"], e:"Ед. ч. слов на -um не склоняется."},
 {id:"d09", q:"Wakacje spędziliśmy we ___ (Włochy).", a:["Włoszech"], e:"we + Loc: Włoszech (ch→sz)."},
 {id:"d10", q:"___ (Węgier, l.mn.) słyną z gościnności.", a:["Węgrzy"], e:"Nom pl м.-личн.: Węgrzy."},
 {id:"d11", q:"Możesz do mnie zadzwonić o ___ (którykolwiek) godzinie.", a:["którejkolwiek"], e:"Склоняется первая часть: o którejkolwiek (Loc ж. р.)."},
 {id:"d12", q:"Dołożymy ___ (wszelki) starań, żeby zdążyć.", a:["wszelkich"], e:"dołożyć + Gen pl: wszelkich."},
 {id:"d13", q:"Nie widziałem ___ (one) od tygodnia.", a:["ich"], e:"Отрицание + Gen: ich."},
 {id:"d14", q:"Często rozmawiamy z ___ (oni) o przyszłości.", a:["nimi"], e:"После предлога: z nimi."},
 {id:"d15", q:"Lubię te piosenki i często ___ (one) słucham.", a:["ich"], e:"słuchać + Gen: ich."},
 {id:"d16", q:"Mam dwie siostry i bardzo ___ (one) kocham.", a:["je"], e:"kochać + Acc; для «one» (не м.-личн.) Acc = je."},
 {id:"d17", q:"Poszli do ___ (ksiądz) po radę.", a:["księdza"], e:"do + Gen: księdza."},
 {id:"d18", q:"W sobotę spotykam się z ___ (przyjaciel, l.mn.).", a:["przyjaciółmi"], e:"z + Instr pl: przyjaciółmi."},
 {id:"d19", q:"Od dwóch ___ (tydzień) jestem chory.", a:["tygodni"], e:"Gen pl: tygodni."},
 {id:"d20", q:"Trzymał w ___ (ręka, l.mn.) ciężką torbę.", a:["rękach"], s:{"ręku":"Старая форма двойственного числа, в речи встречается, но ответ по норме: rękach."}, e:"w + Loc pl: rękach."},
 {id:"d21", q:"Nie wierzył własnym ___ (oko, l.mn.).", a:["oczom"], e:"wierzyć + Dat pl: oczom."},
 {id:"d22", q:"Szepnął jej coś do ___ (ucho).", a:["ucha"], e:"do + Gen: ucha."},
 {id:"d23", q:"W ___ (Niemcy) mieszka ponad dwa miliony Polaków.", a:["Niemczech"], e:"w + Loc: Niemczech."},
 {id:"d24", q:"Mój brat studiuje na ___ (Węgry).", a:["Węgrzech"], e:"na + Loc: Węgrzech."},
 {id:"d25", q:"Wszyscy ___ (Polak, l.mn.) znają tę piosenkę.", a:["Polacy"], e:"Nom pl м.-личн.: Polacy."},
 {id:"d26", q:"W centrum miasta jest kilka ___ (liceum).", a:["liceów"], e:"kilka + Gen pl: liceów."},
 {id:"d27", q:"Adwokat długo rozmawiał z ___ (sędzia).", a:["sędzią"], e:"Instr: sędzią."},
 {id:"d28", q:"Zaproszono nas na spotkanie z ___ (poeta) z Wrocławia.", a:["poetą"], e:"z + Instr: poetą."},
 {id:"d29", q:"Ta książka należy do ___ (Maria).", a:["Marii"], e:"do + Gen: Marii."},
 {id:"d30", q:"Kupił prezenty dla obu ___ (córka).", a:["córek"], e:"dla + Gen pl: córek."},
 {id:"d31", q:"Nie mam ___ (żaden) wątpliwości.", a:["żadnych"], e:"Отрицание + Gen pl: żadnych."},
 {id:"d32", q:"W sali stało kilkanaście ___ (krzesło).", a:["krzeseł"], e:"Gen pl: krzeseł."},
 {id:"d33", q:"Często opowiadał o swoich ___ (przodek).", a:["przodkach"], e:"o + Loc pl: przodkach (e выпадает)."},
 {id:"d34", q:"Na koronację przybyło wielu ___ (książę).", a:["książąt"], e:"wielu + Gen pl: książąt."}
 ]
}
];
