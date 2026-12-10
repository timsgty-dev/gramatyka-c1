/* Материалы для всех частей экзамена, кроме грамматики (она в bank.js).
   Все тексты оригинальные, написаны в формате заданий экзамена C1. */

/* ---------- Лексика в контексте (чтение, задание 5) — как банк заданий ---------- */
window.BANK.push({
 n:9, key:"lex", part:"read", title:"Слово в контексте", pl:"Kolokacje i dobór słów",
 fmt:"Чтение, задание 5: 10–16 пропусков × 0,5 балла. Из трёх слов выбрать то, которое сочетается.",
 rule:`
<p>Это задание проверяет <b>устойчивые сочетания</b>. Все три слова в скобках по смыслу подходят, но поляки говорят только одним способом. Логика не поможет, помогает только знание пар «глагол + существительное».</p>
<h4>Самые частые пары</h4>
<div class="scroll"><table class="tbl">
<tr><td>podjąć</td><td>decyzję, kroki, działania, próbę, ryzyko</td></tr>
<tr><td>ponieść</td><td>konsekwencje, straty, porażkę, koszty, odpowiedzialność</td></tr>
<tr><td>odnieść</td><td>sukces, zwycięstwo, wrażenie, korzyść</td></tr>
<tr><td>wywrzeć</td><td>wpływ, wrażenie, presję</td></tr>
<tr><td>zwrócić</td><td>uwagę na</td></tr>
<tr><td>postawić</td><td>diagnozę, pytanie, warunek, zarzut</td></tr>
<tr><td>udzielić</td><td>odpowiedzi, informacji, pomocy, kredytu, wywiadu</td></tr>
<tr><td>wzbudzić / budzić</td><td>zainteresowanie, kontrowersje, wątpliwości, niepokój</td></tr>
<tr><td>złożyć</td><td>wniosek, podanie, skargę, protest, wizytę, życzenia</td></tr>
<tr><td>wydać</td><td>wyrok, decyzję, opinię, książkę</td></tr>
<tr><td>wszcząć</td><td>śledztwo, postępowanie, alarm</td></tr>
<tr><td>dołożyć</td><td>starań</td></tr>
<tr><td>wejść</td><td>w życie (o prawie), w grę</td></tr>
</table></div>
<div class="trap"><b>Ловушка.</b> Русское «сделать / дать / взять» почти никогда не подходит: не <i>zrobić decyzję</i>, а <i>podjąć decyzję</i>; не <i>dać ответ</i>, а <i>udzielić odpowiedzi</i>. Учи пары целиком, в разделе «Слова» есть колода «Коллокации».</div>
`,
 items:[
 {id:"x01", q:"Po długiej dyskusji rząd ___ decyzję o podniesieniu podatków.", o:["podjął","zrobił","wziął"], a:["podjął"], e:"podjąć decyzję — принять решение."},
 {id:"x02", q:"W ubiegłym roku firma ___ ogromne straty.", o:["poniosła","zrobiła","dostała"], a:["poniosła"], e:"ponieść straty — понести убытки."},
 {id:"x03", q:"Jego wystąpienie ___ ogromne wrażenie na słuchaczach.", o:["wywarło","dało","postawiło"], a:["wywarło"], e:"wywrzeć wrażenie / wpływ — произвести впечатление, оказать влияние."},
 {id:"x04", q:"Chciałbym ___ uwagę na jeszcze jeden problem.", o:["zwrócić","dać","położyć"], a:["zwrócić"], e:"zwrócić uwagę na — обратить внимание на."},
 {id:"x05", q:"Nasz projekt ___ sukces na skalę międzynarodową.", o:["odniósł","zrobił","wziął"], a:["odniósł"], e:"odnieść sukces — добиться успеха."},
 {id:"x06", q:"Nie chcę ___ się na niepotrzebne ryzyko.", o:["narażać","stawiać","dawać"], a:["narażać"], e:"narażać się na ryzyko — подвергать себя риску."},
 {id:"x07", q:"Nowe badania ___ światło na przyczyny tej choroby.", o:["rzucają","dają","kładą"], a:["rzucają"], e:"rzucić światło na — пролить свет на."},
 {id:"x08", q:"Po aferze minister ___ do dymisji.", o:["podał się","dał się","zrobił się"], a:["podał się"], e:"podać się do dymisji — подать в отставку."},
 {id:"x09", q:"Nowa ustawa ___ w życie od pierwszego stycznia.", o:["wchodzi","idzie","przychodzi"], a:["wchodzi"], e:"wejść w życie — вступить в силу."},
 {id:"x10", q:"Każdy musi ___ konsekwencje swoich czynów.", o:["ponieść","wziąć","zrobić"], a:["ponieść"], e:"ponieść konsekwencje — понести последствия."},
 {id:"x11", q:"Kandydat ___ poparcie większości wyborców.", o:["zyskał","zrobił","dał"], a:["zyskał"], e:"zyskać poparcie — получить поддержку."},
 {id:"x12", q:"Prokuratura ___ śledztwo w tej sprawie.", o:["wszczęła","zrobiła","postawiła"], a:["wszczęła"], e:"wszcząć śledztwo — возбудить расследование."},
 {id:"x13", q:"Lekarz szybko ___ diagnozę.", o:["postawił","dał","zrobił"], a:["postawił"], e:"postawić diagnozę — поставить диагноз (как в русском)."},
 {id:"x14", q:"Bank nie chciał ___ mu kredytu.", o:["udzielić","zrobić","podać"], a:["udzielić"], e:"udzielić kredytu / odpowiedzi / pomocy — предоставить."},
 {id:"x15", q:"To pilna sprawa, która nie ___ zwłoki.", o:["cierpi","toleruje","czeka"], a:["cierpi"], e:"nie cierpieć zwłoki — не терпеть отлагательства."},
 {id:"x16", q:"Biegaczka ___ rekord świata.", o:["pobiła","zbiła","wygrała"], a:["pobiła"], e:"pobić rekord — побить рекорд."},
 {id:"x17", q:"W tej sytuacji ___ w grę tylko jedno rozwiązanie.", o:["wchodzi","idzie","przychodzi"], a:["wchodzi"], e:"wchodzić w grę — рассматриваться как вариант."},
 {id:"x18", q:"Organizatorzy ___ wszelkich starań, by festiwal się udał.", o:["dołożyli","dodali","dali"], a:["dołożyli"], e:"dołożyć starań — приложить усилия."},
 {id:"x19", q:"Jego słowa często ___ się z prawdą.", o:["mijają","rozchodzą","odchodzą"], a:["mijają"], e:"mijać się z prawdą — расходиться с правдой (вежливо: лгать)."},
 {id:"x20", q:"Wyniki sprzedaży ___ nasze oczekiwania.", o:["przerosły","dorosły","wyrosły"], a:["przerosły"], e:"przerosnąć oczekiwania — превзойти ожидания."},
 {id:"x21", q:"Decyzja sądu ___ szerokim echem w mediach.", o:["odbiła się","poszła","rozeszła się"], a:["odbiła się"], e:"odbić się szerokim echem — вызвать широкий резонанс."},
 {id:"x22", q:"Nie ___ sobie sprawy z zagrożenia.", o:["zdawał","dawał","robił"], a:["zdawał"], e:"zdawać sobie sprawę z — отдавать себе отчёт в."},
 {id:"x23", q:"Mieszkańcy ___ protest przeciwko budowie spalarni.", o:["złożyli","założyli","postawili"], a:["złożyli"], e:"złożyć protest / wniosek / skargę — подать."},
 {id:"x24", q:"Po trzech miesiącach sąd ___ wyrok.", o:["wydał","dał","zrobił"], a:["wydał"], e:"wydać wyrok — вынести приговор."},
 {id:"x25", q:"Obie strony muszą ___ kompromis.", o:["zawrzeć","postawić","dać"], a:["zawrzeć"], e:"zawrzeć kompromis / umowę — заключить."},
 {id:"x26", q:"Ta teoria nie ___ krytyki.", o:["wytrzymuje","znosi","przeżywa"], a:["wytrzymuje"], e:"nie wytrzymywać krytyki — не выдерживать критики."},
 {id:"x27", q:"Artykuł ___ wiele kontrowersji.", o:["wzbudził","zrobił","dał"], a:["wzbudził"], e:"wzbudzić kontrowersje / zainteresowanie — вызвать."},
 {id:"x28", q:"Nowa metoda nauczania dobrze ___ się w praktyce.", o:["sprawdziła","zrobiła","dała"], a:["sprawdziła"], e:"sprawdzić się — оправдать себя."},
 {id:"x29", q:"Wszyscy uczniowie ___ udział w konkursie.", o:["wzięli","zrobili","dali"], a:["wzięli"], e:"wziąć udział — принять участие."},
 {id:"x30", q:"Rząd ___ kroki, by ograniczyć inflację.", o:["podjął","postawił","dał"], a:["podjął"], e:"podjąć kroki / działania — предпринять шаги."},
 {id:"x31", q:"Ten zabytek ___ ważną rolę w historii miasta.", o:["odegrał","zagrał","zrobił"], a:["odegrał"], e:"odegrać rolę — сыграть роль (в переносном смысле)."},
 {id:"x32", q:"Kandydat nie ___ wszystkich warunków rekrutacji.", o:["spełnił","zrobił","zaspokoił"], a:["spełnił"], e:"spełnić warunki / oczekiwania — выполнить условия. «zaspokoić» сочетается с potrzeby, ciekawość, głód."}
 ]
});

/* ---------- Чтение ---------- */
window.READ_TYPES = {
 tnb: {name:"TAK / NIE / BI", tip:"<b>NIE</b>: текст говорит обратное. <b>BI</b> (brak informacji): текст об этом молчит. Не додумывай: если в тексте нет прямого подтверждения или опровержения, это BI. Самая частая ошибка: ставить NIE, когда информации просто нет."},
 mc: {name:"Множественный выбор", tip:"Сначала прочитай вопрос, потом найди место в тексте. Неверные варианты часто повторяют слова из текста, а верный говорит то же самое <b>другими словами</b>. Ищи перефразирование, а не совпадение слов."},
 gap: {name:"Вставка фрагментов", tip:"Смотри на стыки: местоимения (on, ten, takie), союзы (dlatego, jednak, bowiem), повтор слов. Фрагмент должен связаться и с предыдущим, и со следующим предложением. Лишние фрагменты обычно подходят по теме, но не по логике."},
 match: {name:"Сопоставление", tip:"Сначала подчеркни ключевое слово в утверждении, потом ищи его смысл (не слово!) в фрагментах. Один фрагмент может подходить к нескольким утверждениям. Начинай с самых конкретных утверждений."},
 lex: {name:"Слово в контексте", tip:"Выбор из трёх слов: проверяются устойчивые сочетания. Отдельный тренажёр с банком ошибок."}
};
window.TEXTS = [
{
 id:"r1", type:"tnb", title:"Koniec ery antybiotyków?", topic:"медицина",
 text:`Gdy w 1928 roku Aleksander Fleming zauważył, że pleśń hamuje wzrost bakterii, nikt nie przypuszczał, że jego odkrycie zmieni medycynę. Antybiotyki uratowały od tamtej pory miliony ludzi, jednak dziś coraz częściej mówi się o tym, że ich era może dobiegać końca. Bakterie bowiem potrafią się zmieniać: przy każdym kontakcie z lekiem przeżywają te, które są na niego odporne, i to one przekazują swoje cechy kolejnym pokoleniom.

Lekarze od lat ostrzegają, że do rozwoju oporności przyczyniamy się sami. Antybiotyki bywają przepisywane na infekcje wirusowe, na które w ogóle nie działają, a pacjenci często przerywają kurację, gdy tylko poczują się lepiej. Ogromne ilości tych leków trafiają również do hodowli zwierząt, gdzie przez długi czas podawano je nie tylko chorym, lecz także zdrowym sztukom – w celu przyspieszenia wzrostu. W Unii Europejskiej tę praktykę zakazano, w wielu krajach świata wciąż jest jednak powszechna.

Problem polega także na tym, że nowe antybiotyki powstają rzadko. Opracowanie leku trwa kilkanaście lat i pochłania ogromne sumy, a firmom farmaceutycznym inwestycja ta zwraca się słabo: nowy antybiotyk, właśnie po to, by bakterie nie zdążyły się na niego uodpornić, stosuje się jak najrzadziej, jako ostatnią deskę ratunku.

Naukowcy szukają więc innych rozwiązań. Jednym z nich są bakteriofagi, czyli wirusy atakujące wyłącznie bakterie. Terapia fagowa była stosowana już przed wojną, ale po upowszechnieniu się antybiotyków na Zachodzie niemal o niej zapomniano. Polska należy do nielicznych krajów, w których badania nad nią prowadzono nieprzerwanie – zajmuje się nimi m.in. instytut we Wrocławiu. Inni badacze wykorzystują sztuczną inteligencję, która w ciągu kilku dni potrafi przeanalizować miliony związków chemicznych i wskazać te, które mogą zabijać bakterie.

Nawet najlepsze laboratoria nie rozwiążą jednak problemu bez zmiany naszych nawyków. Jak podkreślają eksperci, antybiotyk powinien być lekiem stosowanym rozważnie, a nie pierwszym wyborem przy każdym przeziębieniu.`,
 qs:[
 {q:"Fleming od początku zdawał sobie sprawę z wagi swojego odkrycia.", a:"NIE", e:"«nikt nie przypuszczał, że jego odkrycie zmieni medycynę»."},
 {q:"Bakterie odporne na lek przekazują tę cechę kolejnym pokoleniom.", a:"TAK", e:"«to one przekazują swoje cechy kolejnym pokoleniom»."},
 {q:"Antybiotyki skutecznie leczą większość infekcji wirusowych.", a:"NIE", e:"«infekcje wirusowe, na które w ogóle nie działają»."},
 {q:"Pacjenci często kończą kurację antybiotykiem wcześniej, niż powinni.", a:"TAK", e:"«pacjenci często przerywają kurację, gdy tylko poczują się lepiej»."},
 {q:"W UE nie wolno podawać antybiotyków zdrowym zwierzętom, by szybciej rosły.", a:"TAK", e:"«W Unii Europejskiej tę praktykę zakazano»."},
 {q:"Firmy farmaceutyczne niechętnie inwestują w nowe antybiotyki, bo słabo na nich zarabiają.", a:"TAK", e:"«inwestycja ta zwraca się słabo» — перефразирование."},
 {q:"Większość nowych antybiotyków powstaje obecnie w Polsce.", a:"BI", e:"О Польше сказано только в связи с фагами. О том, где создают антибиотики, информации нет."},
 {q:"Terapię fagową wynaleziono w Polsce.", a:"BI", e:"Сказано, что в Польше исследования не прерывались, но не кто изобрёл метод."},
 {q:"Bakteriofagi atakują zarówno bakterie, jak i komórki człowieka.", a:"NIE", e:"«wirusy atakujące wyłącznie bakterie»."},
 {q:"Leczenie fagami jest w Polsce refundowane.", a:"BI", e:"О финансировании лечения в тексте ничего нет."}
 ]
},
{
 id:"r2", type:"mc", title:"Łąka zamiast trawnika", topic:"экология, город",
 text:`Jeszcze kilkadziesiąt lat temu trawnik w mieście miał być przede wszystkim równy i krótko przystrzyżony. Dziś coraz więcej samorządów rezygnuje z częstego koszenia i zamienia część trawników w łąki kwietne. Dla jednych to przejaw troski o przyrodę, dla innych – zwykłe zaniedbanie.

Zwolennicy zmian przekonują, że wysoka roślinność lepiej zatrzymuje wodę, obniża temperaturę powietrza w upalne dni i daje schronienie owadom zapylającym. Łąka nie wymaga też podlewania, a więc w dłuższej perspektywie jest tańsza w utrzymaniu niż tradycyjny trawnik. Nie oznacza to jednak, że można ją po prostu zostawić samej sobie. Założenie łąki wymaga przygotowania gleby i wysiewu odpowiednich gatunków, a raz lub dwa razy w roku trzeba ją skosić, by nie zarosła krzewami.

Przeciwnicy zwracają uwagę na kwestie praktyczne. Wysoka trawa przy ulicach ogranicza widoczność kierowców, a w parkach utrudnia odpoczynek i zabawę. Niektórzy mieszkańcy obawiają się kleszczy i alergii. Urbaniści odpowiadają, że nie chodzi o to, by zamienić w łąkę każdy skrawek zieleni. Rozsądne rozwiązanie polega na podziale przestrzeni: miejsca, w których ludzie spędzają czas, pozostają koszone, a łąki pojawiają się na skarpach, pasach między jezdniami czy na obrzeżach parków.

Spór o trawniki pokazuje, że zieleń miejska przestaje być jedynie dekoracją. Coraz częściej traktuje się ją jak element infrastruktury, który – podobnie jak kanalizacja czy oświetlenie – ma konkretne zadania do spełnienia. Zmienia się także język: urzędnicy mówią dziś o usługach ekosystemowych, a mieszkańcy pytają nie tylko o to, czy park jest ładny, ale też czy pomaga przetrwać upał.`,
 qs:[
 {q:"Według autora łąki kwietne w miastach:", o:["wszyscy uważają za korzystne","budzą skrajnie różne oceny","zastąpiły już większość trawników"], a:1, e:"«Dla jednych to przejaw troski o przyrodę, dla innych – zwykłe zaniedbanie»."},
 {q:"Łąka jest w dłuższym okresie tańsza od trawnika, ponieważ:", o:["nie trzeba jej podlewać","nie trzeba jej w ogóle kosić","nie wymaga przygotowania gleby"], a:0, e:"«nie wymaga też podlewania, a więc… jest tańsza». Косить её всё же надо, почву готовить тоже."},
 {q:"Które zdanie o zakładaniu łąki jest zgodne z tekstem?", o:["Wystarczy przestać kosić trawnik.","Wymaga to odpowiedniego przygotowania.","Łąkę trzeba kosić co miesiąc."], a:1, e:"«wymaga przygotowania gleby i wysiewu odpowiednich gatunków»."},
 {q:"Przeciwnicy łąk wskazują m.in. na:", o:["wysokie koszty utrzymania","zagrożenie bezpieczeństwa na drogach","brak owadów w mieście"], a:1, e:"«ogranicza widoczność kierowców» = угроза безопасности на дорогах."},
 {q:"Urbaniści proponują, by:", o:["zamienić w łąki wszystkie trawniki","całkowicie zrezygnować z łąk w parkach","dzielić przestrzeń według jej funkcji"], a:2, e:"«Rozsądne rozwiązanie polega na podziale przestrzeni»."},
 {q:"Z ostatniego akapitu wynika, że zieleń miejska:", o:["jest coraz częściej traktowana jak infrastruktura","przestała interesować mieszkańców","może zastąpić kanalizację"], a:0, e:"«Coraz częściej traktuje się ją jak element infrastruktury»."}
 ]
},
{
 id:"r3", type:"gap", title:"Drukarka, która drukuje tkanki", topic:"наука, технологии",
 text:`Jeszcze niedawno drukarki 3D kojarzyły się głównie z plastikowymi gadżetami. Dziś coraz śmielej wkraczają do medycyny. [1] Chirurdzy mogą dzięki temu dokładnie zaplanować skomplikowaną operację, zanim w ogóle dotkną pacjenta.

Znacznie ambitniejszym celem jest biodruk, czyli drukowanie struktur z żywych komórek. Zamiast plastiku drukarka nakłada warstwa po warstwie tzw. biotusz. [2] Po wydrukowaniu struktura trafia do inkubatora, gdzie komórki rosną i zaczynają ze sobą współpracować.

Największym wyzwaniem pozostaje unaczynienie. [3] Bez sieci naczyń krwionośnych komórki we wnętrzu większego narządu po prostu by obumarły. Dlatego na razie udaje się drukować głównie cienkie tkanki, takie jak fragmenty skóry czy chrząstki.

[4] Badacze przypominają, że od pierwszych eksperymentów do rutynowego przeszczepu wydrukowanej nerki może minąć jeszcze kilkadziesiąt lat. Nie brakuje jednak zastosowań już dziś: wydrukowane tkanki służą do testowania leków. [5] Zmniejsza to liczbę doświadczeń na zwierzętach i pozwala szybciej wykryć szkodliwe działanie substancji.`,
 frags:[
 "Składa się on z komórek pobranych od pacjenta oraz żelu, który utrzymuje je w odpowiednim kształcie.",
 "Na podstawie zdjęć z tomografu drukuje się na przykład dokładne modele serca czy kości konkretnego chorego.",
 "Każda tkanka potrzebuje bowiem stałego dopływu tlenu i składników odżywczych.",
 "Media chętnie piszą o drukowaniu narządów, jednak takie nagłówki są mocno na wyrost.",
 "Nową substancję można sprawdzić na ludzkiej tkance, zanim w ogóle trafi do badań klinicznych.",
 "Pierwszą drukarkę 3D skonstruowano w latach osiemdziesiątych w Stanach Zjednoczonych.",
 "Dlatego pacjenci mogą już dziś zamawiać wydrukowane narządy w wielu szpitalach."
 ],
 qs:[
 {a:1, e:"«dzięki temu» в следующем предложении отсылает к моделям органов, по которым планируют операцию."},
 {a:0, e:"«on» = biotusz из предыдущего предложения; дальше «komórki rosną» — клетки уже упомянуты."},
 {a:2, e:"«bowiem» объясняет, почему сосуды — главная проблема; следующее предложение продолжает мысль о кислороде."},
 {a:3, e:"Начало абзаца, который охлаждает ожидания: «Badacze przypominają, że… kilkadziesiąt lat»."},
 {a:4, e:"Продолжает мысль о тестировании лекарств и подводит к «Zmniejsza to liczbę doświadczeń na zwierzętach»."}
 ]
},
{
 id:"r4", type:"match", title:"Praca z domu: cztery głosy", topic:"общество, работа",
 parts:[
 {k:"A", who:"Marta, programistka", t:"Od trzech lat pracuję wyłącznie z domu i nie wyobrażam sobie powrotu do biura. Oszczędzam dwie godziny dziennie, które wcześniej traciłam w korkach. Owszem, czasem brakuje mi rozmów przy kawie, ale raz w miesiącu umawiam się z kolegami na wspólne wyjście i to mi wystarcza."},
 {k:"B", who:"Tomasz, kierownik działu", t:"Z perspektywy szefa praca zdalna ma swoje ciemne strony. Trudniej mi zauważyć, że ktoś z zespołu ma problem albo jest przeciążony. Nowe osoby uczą się wolniej, bo nie mogą po prostu podejść do bardziej doświadczonego kolegi. Dlatego wprowadziłem zasadę: dwa dni w tygodniu wszyscy spotykamy się w biurze."},
 {k:"C", who:"Agnieszka, psycholożka", t:"Do mojego gabinetu coraz częściej trafiają osoby, które, pracując w domu, przestały odróżniać czas pracy od czasu wolnego. Laptop leży na kuchennym stole, więc maile sprawdza się do późna w nocy. Zalecam proste rytuały: osobne miejsce do pracy i stałą godzinę, o której wyłącza się komputer."},
 {k:"D", who:"Paweł, absolwent", t:"Dla mnie możliwość pracy zdalnej była decydująca przy wyborze pierwszej pracy. Mieszkam w małym mieście, w którym trudno o dobrze płatne stanowisko w mojej branży. Gdyby nie praca zdalna, musiałbym przeprowadzić się do Warszawy, a na wynajem mieszkania po prostu nie byłoby mnie stać."}
 ],
 qs:[
 {q:"Ta osoba zwraca uwagę na trudności we wdrażaniu nowych pracowników.", a:"B", e:"«Nowe osoby uczą się wolniej»."},
 {q:"Dzięki pracy zdalnej ta osoba nie musiała zmieniać miejsca zamieszkania.", a:"D", e:"«musiałbym przeprowadzić się do Warszawy»."},
 {q:"Ta osoba radzi, jak oddzielić pracę od życia prywatnego.", a:"C", e:"«osobne miejsce do pracy i stałą godzinę»."},
 {q:"Ta osoba przyznaje, że praca zdalna ma minusy, choć sama ją wybiera.", a:"A", e:"«Owszem, czasem brakuje mi rozmów przy kawie»."},
 {q:"Ta osoba wprowadziła model mieszany.", a:"B", e:"«dwa dni w tygodniu wszyscy spotykamy się w biurze»."},
 {q:"Ta osoba podkreśla korzyści finansowe.", a:"D", e:"«na wynajem mieszkania… nie byłoby mnie stać»."},
 {q:"Ta osoba zyskała czas dzięki rezygnacji z dojazdów.", a:"A", e:"«Oszczędzam dwie godziny dziennie… w korkach»."},
 {q:"Ta osoba mówi o doświadczeniach innych ludzi, a nie o własnych.", a:"C", e:"Психолог говорит о своих пациентах."}
 ]
},
{
 id:"r5", type:"mc", title:"Prześpij się z tym", topic:"наука, мозг",
 text:`Wielu uczniów przed ważnym egzaminem zarywa noc, przekonanych, że każda dodatkowa godzina nauki zwiększa ich szanse. Badania nad pamięcią sugerują coś przeciwnego. Sen nie jest bowiem przerwą w pracy mózgu, lecz jednym z jej najważniejszych etapów.

W ciągu dnia nowe informacje trafiają najpierw do hipokampu, struktury, którą można porównać do tymczasowej skrzynki odbiorczej. Jej pojemność jest ograniczona. W nocy, zwłaszcza w fazie snu głębokiego, mózg odtwarza wydarzenia z minionego dnia i stopniowo przenosi je do kory mózgowej, gdzie mogą być przechowywane latami. Proces ten nazywa się konsolidacją. Jeśli go zabraknie, wiele z tego, czego się nauczyliśmy, po prostu przepada.

Sen nie tylko utrwala wspomnienia, lecz także je porządkuje. W eksperymentach uczestnicy, którzy przespali noc, częściej dostrzegali ukrytą regułę w zadaniu, z którym poprzedniego dnia sobie nie radzili. Popularne powiedzenie, że z ważną decyzją warto się przespać, ma więc naukowe uzasadnienie.

Co z tego wynika dla osób przygotowujących się do egzaminu? Przede wszystkim to, że naukę lepiej rozłożyć na wiele krótszych sesji, niż upychać ją w jedną długą. Każda noc między sesjami daje mózgowi szansę na konsolidację. Warto też powtarzać materiał wieczorem, a rano sprawdzać, co zostało w pamięci. Noc przed egzaminem najlepiej po prostu przespać: zmęczony mózg gorzej przypomina sobie nawet to, co dobrze umie.`,
 qs:[
 {q:"Według tekstu zarywanie nocy przed egzaminem:", o:["zwiększa szanse na sukces","jest sprzeczne z wynikami badań","pomaga tylko niektórym uczniom"], a:1, e:"«Badania nad pamięcią sugerują coś przeciwnego»."},
 {q:"Hipokamp porównano do skrzynki odbiorczej, ponieważ:", o:["przechowuje informacje przez lata","gromadzi informacje tymczasowo","odpowiada za podejmowanie decyzji"], a:1, e:"«tymczasowej skrzynki odbiorczej»; надолго информация хранится в коре."},
 {q:"Konsolidacja to:", o:["przenoszenie informacji do kory mózgowej","zapominanie zbędnych informacji","jedna z faz snu"], a:0, e:"«przenosi je do kory mózgowej… Proces ten nazywa się konsolidacją»."},
 {q:"Po przespanej nocy uczestnicy eksperymentów:", o:["pamiętali więcej szczegółów","łatwiej odkrywali regułę w zadaniu","szybciej zasypiali następnej nocy"], a:1, e:"«częściej dostrzegali ukrytą regułę»."},
 {q:"Autor radzi, by:", o:["uczyć się w jednej długiej sesji","rozłożyć naukę na kilka krótszych sesji","powtarzać materiał wyłącznie rano"], a:1, e:"«naukę lepiej rozłożyć na wiele krótszych sesji»."},
 {q:"Noc przed egzaminem autor zaleca:", o:["przeznaczyć na powtórkę","przespać","spędzić na rozwiązywaniu testów"], a:1, e:"«Noc przed egzaminem najlepiej po prostu przespać»."}
 ]
},
{
 id:"r6", type:"tnb", title:"Miasto piętnastominutowe", topic:"урбанистика",
 text:`Koncepcja miasta piętnastominutowego zakłada, że mieszkaniec powinien móc załatwić większość codziennych spraw – zrobić zakupy, dotrzeć do lekarza, szkoły czy parku – w ciągu kwadransa pieszo lub rowerem. Pomysł spopularyzował francusko-kolumbijski naukowiec Carlos Moreno, a jednym z pierwszych miast, które uczyniły go elementem swojej polityki, był Paryż.

Idea nie jest całkowicie nowa. Przed epoką masowej motoryzacji większość miast i tak funkcjonowała w ten sposób, ponieważ ludzie nie mieli innego wyboru. Dopiero w drugiej połowie XX wieku zaczęto projektować osiedla, w których mieszka się w jednym miejscu, pracuje w drugim, a zakupy robi w centrum handlowym na obrzeżach.

Zwolennicy podkreślają, że krótsze dojazdy oznaczają mniej spalin, mniej hałasu i więcej czasu dla rodziny. Ożywiają się też lokalne ulice: małe sklepy i kawiarnie zyskują klientów, którzy wcześniej przejeżdżali obok nich samochodem.

Koncepcja ma jednak także krytyków. Część z nich obawia się, że posłuży jako pretekst do ograniczania ruchu samochodowego. Inni zwracają uwagę, że w dzielnicach, które staną się bardzo atrakcyjne, wzrosną ceny mieszkań, a mniej zamożni mieszkańcy będą musieli się wyprowadzić. Urbaniści odpowiadają, że nie chodzi o zakazy, lecz o to, by samochód był jedną z możliwości, a nie koniecznością.`,
 qs:[
 {q:"W mieście piętnastominutowym codzienne sprawy załatwia się głównie samochodem.", a:"NIE", e:"«pieszo lub rowerem»."},
 {q:"Paryż był jednym z pierwszych miast, które przyjęły tę koncepcję.", a:"TAK", e:"«jednym z pierwszych miast… był Paryż»."},
 {q:"Carlos Moreno jest z wykształcenia architektem.", a:"BI", e:"Сказано только «naukowiec»; о его профессии подробностей нет."},
 {q:"Przed epoką masowej motoryzacji miasta często działały podobnie.", a:"TAK", e:"«większość miast i tak funkcjonowała w ten sposób»."},
 {q:"Osiedla oddzielające mieszkanie od pracy projektowano już w XIX wieku.", a:"NIE", e:"«Dopiero w drugiej połowie XX wieku»."},
 {q:"Na koncepcji zyskują małe lokalne sklepy.", a:"TAK", e:"«małe sklepy i kawiarnie zyskują klientów»."},
 {q:"Krytycy obawiają się wzrostu cen mieszkań.", a:"TAK", e:"«wzrosną ceny mieszkań»."},
 {q:"W Paryżu wprowadzono całkowity zakaz ruchu samochodów w centrum.", a:"BI", e:"О конкретных запретах в Париже в тексте ничего нет."},
 {q:"Urbaniści chcą, by samochód przestał być koniecznością.", a:"TAK", e:"«by samochód był jedną z możliwości, a nie koniecznością»."}
 ]
}
];

/* ---------- Слушание (озвучивается голосом телефона) ---------- */
window.LISTEN = [
 {id:"l1", text:"Od przyszłego miesiąca biblioteki miejskie będą otwarte także w niedziele. Jak poinformował rzecznik urzędu, decyzja jest odpowiedzią na prośby mieszkańców, którzy w ciągu tygodnia nie mają czasu na wizytę. W niedziele czynne będą jednak tylko trzy największe placówki, w godzinach od dziesiątej do szesnastej.",
  q:"Co się zmieni?", o:["Wszystkie biblioteki będą otwarte w niedziele.","Niektóre biblioteki będą otwarte w niedziele.","Biblioteki będą dłużej otwarte w dni robocze."], a:1, e:"«czynne będą jednak tylko trzy największe placówki»."},
 {id:"l2", text:"Z powodu remontu torów pociągi między dwoma największymi miastami regionu będą w weekend kursować rzadziej. Pasażerowie muszą liczyć się z wydłużeniem podróży o około czterdzieści minut. Przewoźnik zapewnia, że bilety kupione wcześniej zachowują ważność, a osoby, które zrezygnują z podróży, otrzymają pełny zwrot pieniędzy.",
  q:"Co obiecuje przewoźnik?", o:["Bezpłatne autobusy zastępcze.","Zwrot pieniędzy osobom, które nie pojadą.","Krótszy czas podróży po remoncie."], a:1, e:"«osoby, które zrezygnują z podróży, otrzymają pełny zwrot pieniędzy»."},
 {id:"l3", text:"Naukowcy z jednej z polskich uczelni opracowali aplikację, która na podstawie nagrania kaszlu ma pomagać we wczesnym wykrywaniu chorób płuc. Autorzy podkreślają, że program nie zastąpi wizyty u lekarza. Ma raczej skłonić osoby z niepokojącymi objawami do szybszego zgłoszenia się na badania.",
  q:"Jaki jest cel aplikacji?", o:["Zastąpienie wizyty u lekarza.","Zachęcenie do wcześniejszych badań.","Leczenie chorób płuc."], a:1, e:"«skłonić… do szybszego zgłoszenia się na badania»."},
 {id:"l4", text:"Coraz więcej osób spędza urlop poza sezonem. Według biura podróży, które przeprowadziło ankietę wśród swoich klientów, głównym powodem są niższe ceny. Na drugim miejscu ankietowani wymieniali mniejsze tłumy, a dopiero na trzecim łagodniejszą pogodę.",
  q:"Jaki jest najczęstszy powód wyjazdów poza sezonem?", o:["Mniejsze tłumy.","Łagodniejsza pogoda.","Niższe ceny."], a:2, e:"«głównym powodem są niższe ceny»."},
 {id:"l5", text:"W przyszłym tygodniu rozpocznie się festiwal filmów dokumentalnych. W programie znalazło się ponad sześćdziesiąt produkcji z dwudziestu krajów. Organizatorzy po raz pierwszy przygotowali też pokazy w małych miejscowościach, do których kino przyjedzie specjalnym autobusem.",
  q:"Co jest nowością tegorocznego festiwalu?", o:["Filmy z dwudziestu krajów.","Pokazy w małych miejscowościach.","Ponad sześćdziesiąt filmów w programie."], a:1, e:"«po raz pierwszy przygotowali też pokazy w małych miejscowościach»."},
 {id:"l6", text:"Synoptycy ostrzegają przed silnym wiatrem, który w nocy z piątku na sobotę może osiągać w porywach nawet dziewięćdziesiąt kilometrów na godzinę. Mieszkańcy powinni zabezpieczyć przedmioty na balkonach i unikać parkowania pod drzewami. W niedzielę pogoda ma się uspokoić.",
  q:"Kiedy wiatr będzie najsilniejszy?", o:["W nocy z piątku na sobotę.","W niedzielę.","W piątek rano."], a:0, e:"«w nocy z piątku na sobotę»."},
 {id:"l7", long:true, title:"Wywiad: dorośli i języki obce",
  text:"Często słyszę, że dorośli uczą się języków gorzej niż dzieci. To tylko częściowa prawda. Dzieci rzeczywiście łatwiej opanowują wymowę i rzadziej się wstydzą, ale dorośli mają inne atuty: potrafią świadomie korzystać z reguł gramatycznych i planować naukę. W mojej pracy widzę, że największą przeszkodą nie jest wiek, lecz brak regularności. Lepiej uczyć się dwadzieścia minut codziennie niż trzy godziny raz w tygodniu. Druga sprawa to strach przed błędami. Uczniowie, którzy boją się mówić, robią wolniejsze postępy niż ci, którzy mówią dużo, nawet z błędami. Polecam też uczenie się całych zwrotów zamiast pojedynczych słów, bo łatwiej je potem wykorzystać w rozmowie.",
  tf:[
  {q:"Mówiąca uważa, że dzieci we wszystkim uczą się lepiej od dorosłych.", a:"NIE", e:"«To tylko częściowa prawda»."},
  {q:"Dorośli potrafią świadomie wykorzystywać reguły gramatyczne.", a:"TAK", e:"«potrafią świadomie korzystać z reguł gramatycznych»."},
  {q:"Według mówiącej wiek jest największą przeszkodą w nauce.", a:"NIE", e:"«największą przeszkodą nie jest wiek, lecz brak regularności»."},
  {q:"Mówiąca zaleca krótką, ale codzienną naukę.", a:"TAK", e:"«dwadzieścia minut codziennie»."},
  {q:"Uczniowie, którzy dużo mówią mimo błędów, robią szybsze postępy.", a:"TAK", e:"Те, кто боится говорить, продвигаются медленнее."},
  {q:"Mówiąca radzi uczyć się przede wszystkim pojedynczych słów.", a:"NIE", e:"«całych zwrotów zamiast pojedynczych słów»."}
  ]},
 {id:"l8", long:true, title:"Reportaż: kawiarnia naprawcza",
  text:"W każdą trzecią sobotę miesiąca do domu kultury na Ochocie przychodzą ludzie z zepsutymi tosterami, lampami i rowerami. Działa tu kawiarnia naprawcza, w której wolontariusze pomagają za darmo naprawić sprzęt. Pomysł przyszedł z Holandii. Pan Andrzej, emerytowany elektryk, mówi, że najważniejsze nie jest samo naprawianie, ale to, że ludzie uczą się, jak to zrobić. Właściciel sprzętu musi bowiem siedzieć obok i pomagać. Nie wszystko udaje się uratować: mniej więcej co trzecia rzecz wraca do domu zepsuta, najczęściej dlatego, że brakuje części. Organizatorzy chcą w przyszłym roku otworzyć drugi punkt, ale szukają jeszcze lokalu.",
  tf:[
  {q:"Kawiarnia naprawcza działa w każdą sobotę.", a:"NIE", e:"«W każdą trzecią sobotę miesiąca»."},
  {q:"Naprawy są bezpłatne.", a:"TAK", e:"«pomagają za darmo»."},
  {q:"Pomysł na kawiarnię pochodzi z Polski.", a:"NIE", e:"«Pomysł przyszedł z Holandii»."},
  {q:"Właściciel sprzętu musi uczestniczyć w naprawie.", a:"TAK", e:"«musi bowiem siedzieć obok i pomagać»."},
  {q:"Większości sprzętów nie udaje się naprawić.", a:"NIE", e:"Не удаётся примерно каждую третью вещь, то есть меньшинство."},
  {q:"Organizatorzy mają już lokal na drugi punkt.", a:"NIE", e:"«szukają jeszcze lokalu»."}
  ]}
];

window.LISTEN_MATCH = {
 id:"lm1", title:"Jak spędzasz wolny czas?",
 speakers:[
 {k:"A", text:"W weekendy prawie zawsze wyjeżdżam za miasto. Najbardziej lubię długie wędrówki po górach, nawet zimą. Po całym tygodniu przed komputerem po prostu muszę się porządnie zmęczyć fizycznie."},
 {k:"B", text:"Wolny czas spędzam głównie z dziećmi. Chodzimy do kina, na basen, czasem do muzeum. Na własne hobby prawie nie mam czasu, ale nie narzekam, bo to dla mnie najważniejsze."},
 {k:"C", text:"Od dwóch lat uczę się grać na wiolonczeli. Zaczęłam po pięćdziesiątce i wszyscy się dziwili, ale to była najlepsza decyzja ostatnich lat. Ćwiczę codziennie wieczorem."},
 {k:"D", text:"Szczerze mówiąc, najchętniej nic nie robię. Leżę na kanapie, czytam kryminały albo oglądam seriale. Uważam, że odpoczynek wcale nie musi być produktywny."}
 ],
 opts:["Ta osoba zaczęła nowe hobby w dojrzałym wieku.","Ta osoba potrzebuje ruchu jako przeciwwagi dla pracy.","Ta osoba podporządkowuje czas wolny rodzinie.","Ta osoba nie czuje potrzeby, by czas wolny był pożyteczny.","Ta osoba uprawia sport zawodowo.","Ta osoba najchętniej podróżuje za granicę."],
 key:{A:1, B:2, C:0, D:3},
 e:{A:"«po całym tygodniu przed komputerem… muszę się zmęczyć fizycznie».", B:"«spędzam głównie z dziećmi… to dla mnie najważniejsze».", C:"«zaczęłam po pięćdziesiątce».", D:"«odpoczynek wcale nie musi być produktywny»."}
};
window.LISTEN_SHORT = {
 id:"ls1", title:"Ogłoszenie muzeum",
 text:"Muzeum Narodowe zaprasza na nową wystawę poświęconą polskiemu plakatowi. Ekspozycję można oglądać od wtorku do niedzieli, w godzinach od dziesiątej do osiemnastej. W poniedziałki muzeum jest nieczynne. Bilet normalny kosztuje trzydzieści złotych, a ulgowy dwadzieścia. W czwartki wstęp na wystawę jest bezpłatny. Oprowadzanie z przewodnikiem odbywa się w soboty o dwunastej. Obowiązują wcześniejsze zapisy przez internet.",
 qs:[
 {q:"Czemu jest poświęcona wystawa?", a:["polskiemu plakatowi","plakatowi polskiemu","plakatowi"], e:"«Czemu?» требует Dat: polskiemu plakatowi. Ответ «polski plakat» на экзамене не засчитали бы."},
 {q:"Kiedy muzeum jest nieczynne?", a:["w poniedziałki","w poniedziałek"], e:"«W poniedziałki muzeum jest nieczynne»."},
 {q:"Ile kosztuje bilet ulgowy?", a:["dwadzieścia złotych","20 złotych","20 zł","dwadzieścia zł","dwadzieścia","20"], e:"«a ulgowy dwadzieścia» (złotych)."},
 {q:"W który dzień tygodnia można obejrzeć wystawę za darmo?", a:["w czwartek","w czwartki","czwartek"], e:"«W czwartki wstęp… jest bezpłatny». На «w który dzień» — w + Acc: w czwartek."},
 {q:"Jak trzeba się zapisać na oprowadzanie?", a:["przez internet","przez Internet","online","internetowo"], e:"«zapisy przez internet»."}
 ]
};

/* ---------- Карточки слов ---------- */
window.DECKS = [
 {key:"rek", name:"Управление глаголов", note:"Для трансформаций (задание 2) и для письма.", cards:[
 ["przyczyniać się","do + G — способствовать","Smog przyczynia się do chorób płuc."],
 ["wiązać się","z + I — быть связанным с","Zmiana pracy wiąże się z ryzykiem."],
 ["zawdzięczać","coś (A) komuś (D) — быть обязанным","Wszystko zawdzięczam rodzicom."],
 ["sprzyjać","+ D — благоприятствовать","Pogoda sprzyja turystyce."],
 ["polegać","na + L — заключаться в; полагаться на","Mogę na nim polegać."],
 ["spodziewać się","+ G — ожидать","Nie spodziewałem się takiego wyniku."],
 ["liczyć się","z + I — учитывать","Musisz liczyć się z kosztami."],
 ["zależeć","od + G — зависеть","To zależy od pogody."],
 ["zależy mi","na + L — мне важно","Zależy mi na tej pracy."],
 ["korzystać","z + G — пользоваться","Korzystam z biblioteki."],
 ["interesować się","+ I — интересоваться","Interesuje się historią."],
 ["dotyczyć","+ G — касаться","Pytanie dotyczy przyszłości."],
 ["uczestniczyć","w + L — участвовать","Uczestniczył w konferencji."],
 ["skarżyć się","na + A — жаловаться на","Sąsiedzi skarżą się na hałas."],
 ["oskarżyć","kogoś (A) o + A — обвинить в","Oskarżono go o kradzież."],
 ["dziękować","komuś (D) za + A — благодарить за","Dziękuję ci za pomoc."],
 ["przyglądać się","+ D — разглядывать","Przyglądał się obrazowi."],
 ["unikać","+ G — избегать","Unika trudnych tematów."],
 ["pozbyć się","+ G — избавиться","Pozbył się starych mebli."],
 ["domagać się","+ G — требовать","Pracownicy domagają się podwyżek."],
 ["obawiać się","+ G — опасаться","Obawiam się konsekwencji."],
 ["ożenić się","z + I — жениться на","Ożenił się z Polką."],
 ["wyjść za mąż","za + A — выйти замуж за","Wyszła za mąż za Czecha."],
 ["grozić komuś (D) czymś (I)","грозить кому-то чем-то; также: кому-то грозит что-то","Szef groził mu zwolnieniem. / Grozi mu kara więzienia."],
 ["zapobiegać","+ D — предотвращать","Szczepienia zapobiegają chorobom."],
 ["przeciwdziałać","+ D — противодействовать","Trzeba przeciwdziałać przemocy."],
 ["towarzyszyć","+ D — сопровождать","Towarzyszył mu strach."],
 ["służyć","do + G — служить для","To narzędzie służy do cięcia."],
 ["nawiązywać","do + G — отсылать к, ссылаться на","Autor nawiązuje do Mickiewicza."],
 ["odnosić się","do + G — относиться к","Jak odnosisz się do tej propozycji?"]
 ]},
 {key:"kol", name:"Коллокации C1", note:"Для чтения (задание 5) и для письма: что с чем сочетается.", cards:[
 ["podjąć decyzję","принять решение","Rząd podjął decyzję o reformie."],
 ["ponieść konsekwencje","понести последствия","Sprawca poniesie konsekwencje."],
 ["ponieść porażkę","потерпеть поражение","Partia poniosła porażkę w wyborach."],
 ["odnieść sukces","добиться успеха","Film odniósł sukces za granicą."],
 ["wywrzeć wpływ na","оказать влияние на","Ta książka wywarła na mnie wpływ."],
 ["zwrócić uwagę na","обратить внимание на","Zwróć uwagę na końcówki."],
 ["rzucić światło na","пролить свет на","Odkrycie rzuca światło na przeszłość."],
 ["zdać sobie sprawę z","осознать","Zdałem sobie sprawę z błędu."],
 ["wziąć pod uwagę","принять во внимание","Trzeba wziąć pod uwagę koszty."],
 ["wziąć udział w","принять участие в","Wziąłem udział w konkursie."],
 ["dołożyć starań","приложить усилия","Dołożymy wszelkich starań."],
 ["postawić pytanie","поставить вопрос","Autor stawia ważne pytanie."],
 ["udzielić odpowiedzi","дать ответ","Minister nie udzielił odpowiedzi."],
 ["wyciągnąć wnioski","сделать выводы","Musimy wyciągnąć wnioski z błędów."],
 ["wzbudzić zainteresowanie","вызвать интерес","Wystawa wzbudziła zainteresowanie."],
 ["budzić wątpliwości","вызывать сомнения","Te dane budzą wątpliwości."],
 ["złożyć wniosek","подать заявление","Złożyłem wniosek o stypendium."],
 ["spełnić oczekiwania","оправдать ожидания","Hotel nie spełnił oczekiwań."],
 ["pełnić funkcję","исполнять функцию","Pełni funkcję dyrektora."],
 ["odegrać rolę","сыграть роль","Internet odegrał tu kluczową rolę."],
 ["stawić czoła","противостоять, справиться","Musimy stawić czoła kryzysowi."],
 ["mieć na uwadze","иметь в виду","Miej na uwadze termin."],
 ["dojść do porozumienia","прийти к соглашению","Strony doszły do porozumienia."],
 ["zawrzeć umowę","заключить договор","Firmy zawarły umowę."],
 ["wejść w życie","вступить в силу","Przepisy wejdą w życie w maju."],
 ["podać się do dymisji","подать в отставку","Premier podał się do dymisji."],
 ["wyrazić zgodę","дать согласие","Rodzice wyrazili zgodę."],
 ["przywiązywać wagę do","придавать значение","Przywiązuję wagę do szczegółów."],
 ["stanowić zagrożenie","представлять угрозу","Smog stanowi zagrożenie dla zdrowia."],
 ["ulec zmianie","измениться (офиц.)","Plan może ulec zmianie."]
 ]},
 {key:"lac", name:"Связки для эссе и речи", note:"Для письма (языковые ресурсы — 18 баллов из 40) и говорения.", cards:[
 ["Na wstępie warto zaznaczyć, że…","Для начала стоит отметить, что…","Вступление"],
 ["Przytoczony cytat skłania do refleksji nad…","Приведённая цитата заставляет задуматься о…","Вступление к эссе по цитате"],
 ["W moim przekonaniu…","По моему убеждению…","Тезис"],
 ["Pragnę wykazać, że…","Я хочу доказать, что…","Тезис"],
 ["Przede wszystkim…","Прежде всего…","Первый аргумент"],
 ["Co więcej,…","Более того,…","Усиление"],
 ["Ponadto…","Кроме того…","Добавление"],
 ["Należy również podkreślić, że…","Следует также подчеркнуть, что…","Добавление"],
 ["Za przykład może posłużyć…","Примером может служить…","Пример"],
 ["Potwierdzeniem tej tezy jest…","Подтверждением этого тезиса является…","Пример"],
 ["Z jednej strony…, z drugiej strony…","С одной стороны…, с другой стороны…","Сопоставление"],
 ["Nie można jednak zapominać, że…","Нельзя, однако, забывать, что…","Контраргумент"],
 ["Przeciwnicy tego poglądu twierdzą, że…","Противники этой точки зрения утверждают, что…","Контраргумент"],
 ["Trudno się z tym zgodzić, ponieważ…","С этим трудно согласиться, поскольку…","Опровержение"],
 ["W związku z tym…","В связи с этим…","Следствие"],
 ["Wynika z tego, że…","Из этого следует, что…","Вывод"],
 ["Innymi słowy…","Другими словами…","Пояснение"],
 ["W przeciwieństwie do…","В отличие от…","Контраст"],
 ["Bez względu na…","Независимо от…","Уступка"],
 ["Nie ulega wątpliwości, że…","Не подлежит сомнению, что…","Утверждение"],
 ["Trudno nie zauważyć, że…","Трудно не заметить, что…","Утверждение"],
 ["Podsumowując,…","Подводя итог,…","Заключение"],
 ["Wszystko to prowadzi do wniosku, że…","Всё это приводит к выводу, что…","Заключение"],
 ["Jak starałem się wykazać,…","Как я старался показать,…","Заключение"],
 ["Reasumując,…","Резюмируя,…","Заключение"]
 ]},
 {key:"ff", name:"Ложные друзья", note:"Слова, где русский слух подводит.", cards:[
 ["dywan","ковёр (диван = kanapa)","Na podłodze leży stary dywan."],
 ["sklep","магазин (склеп = grobowiec)","Idę do sklepu po chleb."],
 ["uroda","красота (урод = brzydal)","Słynęła z urody."],
 ["pytać","спрашивать (пытаться = próbować)","Zapytał mnie o drogę."],
 ["zawód","профессия; разочарование (завод = fabryka)","Z zawodu jest lekarzem."],
 ["dworzec","вокзал (дворец = pałac)","Spotkajmy się na dworcu."],
 ["krzesło","стул (кресло = fotel)","Usiądź na krześle."],
 ["rodzina","семья (родина = ojczyzna)","Mam dużą rodzinę."],
 ["jutro","завтра (утро = rano)","Do zobaczenia jutro."],
 ["gruby","толстый (грубый = niegrzeczny)","Czyta grubą książkę."],
 ["uważać","считать; быть внимательным (уважать = szanować)","Uważam, że masz rację."],
 ["owszem","да, конечно (не «отнюдь»)","— Znasz go? — Owszem."],
 ["list","письмо (лист = liść, kartka)","Dostałem list z urzędu."],
 ["pokój","комната; мир (покой = spokój)","Mam własny pokój."],
 ["czaszka","череп (чашка = filiżanka)","Archeolodzy znaleźli ludzką czaszkę."],
 ["dynia","тыква (дыня = melon)","Zupa z dyni jest pyszna."]
 ]}
];

/* ---------- Письмо ---------- */
window.WRITING = {
 rule:`
<h4>Как оценивают (40 баллов)</h4>
<div class="scroll"><table class="tbl">
<tr><td><b>Выполнение задания</b></td><td>10</td><td>тема раскрыта, жанр соблюдён, объём ±10%</td></tr>
<tr><td><b>Языковые ресурсы</b></td><td>18</td><td>разнообразие лексики и конструкций: причастия, номинализация, связки</td></tr>
<tr><td><b>Языковая правильность</b></td><td>12</td><td>грамматика, орфография, пунктуация</td></tr>
</table></div>
<p>30 из 40 баллов за язык. Поэтому короткий, но чистый и разнообразный текст лучше длинного с ошибками.</p>
<h4>Rozprawka / эссе на 400 слов (набор III)</h4>
<ol>
<li><b>Wstęp</b> (60–80 слов): связь с цитатой или проблемой, <b>teza</b> одним предложением.</li>
<li><b>Argument 1</b> (90–110): утверждение → объяснение → пример.</li>
<li><b>Argument 2</b> (90–110): то же самое.</li>
<li><b>Kontrargument</b> (60–80): «Przeciwnicy… twierdzą, że…» и почему он слабее.</li>
<li><b>Zakończenie</b> (50–60): вывод, повтор тезиса другими словами.</li>
</ol>
<h4>Чтобы набрать «ресурсы»</h4>
<ul>
<li>В каждом абзаце хотя бы одна связка из колоды «Связки для эссе».</li>
<li>2–3 причастия и деепричастия: <i>Biorąc pod uwagę…</i>, <i>Zapoznawszy się z…</i></li>
<li>Номинализация вместо придаточных: <i>po powrocie</i> вместо <i>kiedy wrócił</i>.</li>
<li>Коллокации C1: <i>odegrać rolę, stawić czoła, wywrzeć wpływ</i>.</li>
</ul>
<h4>Проверка за 10 минут до конца</h4>
<p>Окончания после числительных и предлогов · мужско-личные формы · запятые перед że, który, ponieważ, aby, gdy · ą/ę в окончаниях · повтор одних и тех же слов.</p>
`,
 templates:[
 {name:"Sprawozdanie (отчёт)", body:`<p><b>Заголовок</b>: Sprawozdanie z… (wycieczki, konferencji, spotkania).</p><ol><li><b>Kiedy, gdzie, kto</b>: <i>W dniu 12 marca w auli szkoły odbyło się spotkanie z…</i></li><li><b>Przebieg</b> по порядку, прош. время: <i>Spotkanie rozpoczęło się od… Następnie… W dalszej części…</i></li><li><b>Najważniejsze punkty</b>: <i>Szczególne zainteresowanie wzbudziła…</i></li><li><b>Ocena</b> (коротко): <i>Spotkanie cieszyło się dużym zainteresowaniem.</i></li></ol><p>Безлично и объективно: минимум «я».</p>`},
 {name:"Przemówienie (речь)", body:`<ol><li><b>Обращение</b>: <i>Szanowni Państwo! Drodzy Koledzy!</i></li><li><b>Повод</b>: <i>Zebraliśmy się dziś, aby…</i></li><li><b>Основная часть</b>: 2–3 мысли, риторические вопросы, обращения к слушателям: <i>Czy zastanawialiście się kiedyś…?</i></li><li><b>Призыв / пожелание</b>: <i>Apeluję do Państwa… Życzę wszystkim…</i></li><li><b>Благодарность</b>: <i>Dziękuję za uwagę.</i></li></ol>`},
 {name:"Charakterystyka (характеристика)", body:`<ol><li><b>Кто это</b> и откуда ты его знаешь: <i>Osobą, która wywarła na mnie ogromny wpływ, jest…</i></li><li><b>Внешность</b> коротко, 2–3 предложения.</li><li><b>Черты характера с доказательствами</b>: черта → поступок. <i>Jest osobą niezwykle cierpliwą, o czym świadczy fakt, że… · Wyróżnia się… · Cechuje go/ją…</i></li><li><b>Оценка и твоё отношение</b>: <i>Imponuje mi… · Dzięki niej nauczyłem się…</i></li></ol><p>Не перечисляй прилагательные списком: каждое качество подтверди примером.</p>`},
 {name:"Tekst argumentacyjny (аргументация)", body:`<ol><li><b>Вступление</b>: проблема и твой <b>тезис</b> одним предложением.</li><li><b>2–3 аргумента</b>, каждый в своём абзаце: <i>Po pierwsze… Co więcej… Nie bez znaczenia jest także…</i> + пример.</li><li><b>Контраргумент</b> и ответ на него: <i>Zwolennicy przeciwnego poglądu twierdzą, że… Trudno się jednak z tym zgodzić, ponieważ…</i></li><li><b>Вывод</b>: <i>Wszystko to prowadzi do wniosku, że…</i></li></ol><p>Отличие от эссе по цитате: нет анализа цитаты, сразу к проблеме, короче.</p>`},
 {name:"List formalny (официальное письмо)", body:`<ol><li>Место и дата справа: <i>Gdańsk, 10 kwietnia 2027 r.</i></li><li>Обращение: <i>Szanowni Państwo,</i> / <i>Szanowny Panie Dyrektorze,</i> (после запятой с маленькой буквы)</li><li>Цель в первом предложении: <i>zwracam się z prośbą o…</i> / <i>piszę w sprawie…</i></li><li>Обоснование, факты.</li><li>Ожидание: <i>Liczę na pozytywne rozpatrzenie mojej prośby.</i></li><li>Прощание: <i>Z wyrazami szacunku</i> + подпись.</li></ol>`}
 ],
 short:[
 {s:"I", g:"Ogłoszenie", n:100, t:"Twoja szkoła organizuje zbiórkę książek dla biblioteki w małej miejscowości. Napisz ogłoszenie, które zachęci uczniów do udziału."},
 {s:"I", g:"Tekst argumentacyjny", n:300, t:"Czy szkoły powinny zrezygnować z ocen na rzecz opisowej informacji zwrotnej? Przedstaw i uzasadnij swoje stanowisko."},
 {s:"I", g:"Przemówienie", n:150, t:"Jako przedstawiciel uczniów otwierasz szkolny festiwal nauki. Przygotuj krótkie przemówienie powitalne."},
 {s:"I", g:"Tekst argumentacyjny", n:300, t:"Czy miasta powinny wprowadzić opłaty za wjazd samochodem do centrum? Przedstaw argumenty za i przeciw oraz własne zdanie."},
 {s:"II", g:"Charakterystyka", n:180, t:"Opisz osobę, która miała duży wpływ na Twoje życie: jaka jest, po czym to widać i czego się od niej nauczyłeś."},
 {s:"II", g:"Sprawozdanie", n:220, t:"Napisz do gazetki szkolnej sprawozdanie z wydarzenia kulturalnego lub sportowego, w którym niedawno uczestniczyłeś."},
 {s:"II", g:"Recenzja", n:220, t:"Napisz recenzję filmu lub książki, którą poleciłbyś rówieśnikom."},
 {s:"II", g:"Opowiadanie", n:180, t:"Napisz opowiadanie, które zaczyna się od zdania: „Tego dnia wszystko poszło inaczej, niż planowałem”."},
 {s:"II", g:"Reklamacja", n:180, t:"Laptop kupiony w sklepie internetowym przestał działać po tygodniu. Napisz reklamację do sklepu."}
 ],
 topics:[
 "„Człowiek jest tym, co czyta.” Czy zgadzasz się z tą opinią? Uzasadnij swoje stanowisko.",
 "Czy media społecznościowe zbliżają ludzi, czy raczej ich od siebie oddalają?",
 "Czy w dobie internetu szkoła w obecnym kształcie jest jeszcze potrzebna?",
 "„Podróże kształcą.” Czy to powiedzenie jest nadal aktualne?",
 "Czy każdy młody człowiek powinien znać co najmniej dwa języki obce?",
 "Czy praca zdalna to przyszłość rynku pracy?",
 "Sztuczna inteligencja: szansa czy zagrożenie dla młodego pokolenia?",
 "Czy turystyka masowa niszczy miejsca, które odwiedzamy?",
 "„Kto nie szanuje przeszłości, nie zasługuje na przyszłość” (popularne powiedzenie). Rozważ, czy pamięć o historii jest potrzebna współczesnemu człowiekowi.",
 "Czy warto mieszkać w dużym mieście?",
 "Czy sukces zależy bardziej od talentu, czy od ciężkiej pracy?",
 "Czy pieniądze dają szczęście?"
 ]
};

/* ---------- Говорение ---------- */
window.SPEAKING = {
 rule:`
<h4>Как устроено (до 20 минут + ~10 минут подготовки)</h4>
<ul>
<li><b>Разминка</b>: пара вопросов о тебе. Не оценивается отдельно, но задаёт тон.</li>
<li><b>Задание 1</b>: монолог по стимулу (фото, заметка, график) на общественную тему, 4–5 минут. Комиссия может задавать вопросы.</li>
<li><b>Задание 2</b>: прочитать текст, <b>пересказать</b> его своими словами и <b>высказать мнение</b>.</li>
</ul>
<h4>Оценка (40 баллов)</h4>
<div class="scroll"><table class="tbl">
<tr><td>Выполнение заданий</td><td>20</td><td>задание 1: 10; задание 2: пересказ 5 + мнение 5</td></tr>
<tr><td>Грамматика</td><td>8</td><td></td></tr>
<tr><td>Лексика и стиль</td><td>8</td><td></td></tr>
<tr><td>Произношение и интонация</td><td>4</td><td></td></tr>
</table></div>
<h4>Схема монолога</h4>
<p><b>Тезис</b> (что я думаю) → <b>2 аргумента</b> с примерами из жизни Польши/лицея → <b>другая сторона</b> → <b>вывод</b>. Говори медленнее, чем хочется: ошибки от спешки стоят баллов за грамматику.</p>
<h4>Пересказ (задание 2)</h4>
<p><i>Tekst dotyczy… · Autor zwraca uwagę na… · Według autora… · Z tekstu wynika, że… · Na koniec autor stwierdza, że…</i> Не читай фразы из текста дословно: пересказ своими словами — это и есть баллы.</p>
`,
 phrases:["Moim zdaniem… / Uważam, że…","Trudno jednoznacznie odpowiedzieć na to pytanie, ponieważ…","Z jednej strony…, z drugiej jednak…","Weźmy na przykład…","Z mojego doświadczenia wynika, że…","Muszę przyznać, że…","Nie do końca się z tym zgadzam, ponieważ…","Warto również wspomnieć o…","Chodzi mi o to, że… (если запутался — перефразируй)","Podsumowując, chciałbym powiedzieć, że…"],
 task1:[
 "Coraz więcej młodych ludzi rezygnuje z prawa jazdy. Jak oceniasz to zjawisko?",
 "Czy szkoła powinna zakazać używania telefonów na przerwach?",
 "Wiele osób kupuje dziś ubrania z drugiej ręki. Z czego to wynika i czy to dobry trend?",
 "Czy influencerzy mają większy wpływ na młodzież niż nauczyciele?",
 "Czy wolontariat powinien być obowiązkowy w szkołach średnich?",
 "Coraz więcej Polaków pracuje za granicą, a coraz więcej cudzoziemców w Polsce. Jakie są tego skutki?",
 "Czy zakazać ruchu samochodów w centrach miast?",
 "Czy książka papierowa przetrwa w epoce smartfonów?",
 "Czy egzaminy to dobry sposób sprawdzania wiedzy?",
 "Jak zmieni się praca ludzi w ciągu najbliższych dwudziestu lat?"
 ],
 task2:[
 {t:"Według danych z ostatnich lat młodzi Polacy coraz później wyprowadzają się z domu rodzinnego. Wśród przyczyn eksperci wymieniają przede wszystkim wysokie ceny mieszkań i niestabilne umowy o pracę. Część socjologów zwraca jednak uwagę, że zmieniły się także relacje w rodzinie: rodzice i dorosłe dzieci częściej traktują się jak partnerzy, a wspólne mieszkanie nie jest już powodem do wstydu. Krytycy ostrzegają, że późne usamodzielnienie się może opóźniać decyzje o założeniu własnej rodziny.", q:"Czy późne wyprowadzanie się z domu to problem?"},
 {t:"Wiele szkół w Europie testuje czterodniowy tydzień nauki. Zwolennicy przekonują, że uczniowie są mniej zmęczeni, a dodatkowy dzień można przeznaczyć na rozwijanie zainteresowań lub pracę własną. Przeciwnicy zwracają uwagę, że lekcje w pozostałe dni trwają dłużej, a rodzice pracujących dzieci muszą zorganizować opiekę w piątki. Wyniki pierwszych badań są niejednoznaczne: w niektórych szkołach oceny się poprawiły, w innych – pogorszyły.", q:"Czy chciałbyś uczyć się cztery dni w tygodniu?"},
 {t:"Coraz więcej muzeów rezygnuje z tradycyjnych gablot na rzecz wystaw interaktywnych: ekranów dotykowych, gier i rzeczywistości wirtualnej. Dzięki temu przyciągają młodszą publiczność, która dotąd omijała je szerokim łukiem. Niektórzy historycy sztuki obawiają się jednak, że technologia przesłania same eksponaty, a zwiedzający zapamiętują efekty specjalne zamiast wiedzy.", q:"Jakie muzeum wolisz: tradycyjne czy interaktywne?"}
 ]
};

/* ---------- План (20 недель, из карты «Путь к C1») ----------
   p: подтемы недели, идут в запрос для Claude.
   Прогресс хранится по номеру недели: новые недели вставлять только после уже пройденных.
   s: [грамматика, чтение, письмо/слушание/говорение]; каждое: [название, что делать, чему научишься, ссылка в приложении] */
window.PLAN = [
{d:'2026-12-07',t:'Диагностика',g:'Узнать стартовый уровень по всем частям',s:[
['Грамматика образца 2017','60 минут по таймеру, 8 заданий, без словаря. Проверь по ключу и запиши баллы.','Увидишь, какие из 8 типов заданий проседают.','https://certyfikatpolski.pl/wp-content/uploads/2017/03/5_C1_test.pdf'],
['Чтение образца 2017','60 минут, 5 заданий. Отмечай, сколько минут ушло на каждое.','Поймёшь, на каком типе теряешь время.','https://certyfikatpolski.pl/wp-content/uploads/2017/03/5_C1_test.pdf'],
['Тетрадь ошибок','В приложении она ведётся сама: банк ошибок. Впиши баллы диагностики в «Мои пробные».','Система, по которой повторяем только твои ошибки.','#mocks']]},
{d:'2026-12-14',p:'ksiądz, książę, przyjaciel, tydzień, ręka, oko и ucho, muzeum и другие слова на -um, Włochy (только мн. ч.)',t:'Склонение 1',g:'Трудные существительные (задание 8)',s:[
['Трудные существительные','ksiądz, książę, przyjaciel, tydzień, ręka, oko/ucho, muzeum, Włochy. Pyzik + задание 8 из образца 2019.','Склонять там, где слух подводит: muzeów, książęta, przyjaciół.','#m8'],
['TAK / NIE / BI','NIE: текст говорит обратное. BI: текст об этом молчит. Задание из образца 2019.','Перестанешь путать NIE и BI.','#read-r1'],
['Слушание: диагностика','Слушание образца 2017 целиком, 30 минут.','Стартовый балл слушания.','https://certyfikatpolski.pl/wp-content/uploads/2017/03/5_C1_test.pdf']]},
{d:'2026-12-21',p:'местоимения który, jakikolwiek, wszelki, niektóry, one; мужско-личные формы (Węgrzy, Polacy)',t:'Склонение 2',g:'Местоимения и мужско-личные формы',s:[
['Местоимения и мужско-личные формы','który, jakikolwiek, wszelki, niektóry, one; Węgrzy, Polacy. Задание 8 из мая 2021.','Безошибочные формы местоимений и мужско-личного рода.','#m8'],
null,
['Как оценивают письмо','Критерии 10 / 18 / 12. Структура эссе: вступление с тезисом, 2–3 аргумента, вывод.','Знаешь, за что дают баллы в письме.','#write']]},
{d:'2026-12-28',p:'количественные и порядковые числительные в падежах; даты; годы; rocznica',t:'Числительные 1',g:'Числа словами в любом падеже (задание 1)',s:[
['Количественные и порядковые','Даты, годы, rocznica, порядковые в падежах. Задание 1 из образца 2019.','Пишешь числа словами в нужном падеже.','#m1'],
null,
['Диагностическое эссе','Набор III, 400 слов, 90 минут. Присылаешь мне, оцениваю по критериям.','Стартовый балл письма и список типичных ошибок.','#write-pad']]},
{d:'2027-01-04',p:'dwa, dwie, dwóch, dwoma, dwu; oba; собирательные dwoje, kilkoro; półtora; kilkanaście, kilkadziesiąt',t:'Числительные 2',g:'Собирательные и dwa/dwie/dwoma',s:[
['Самое трудное в числительных','dwa, dwie, dwóch, dwoma, dwu; oba; dwoje, kilkoro; półtora; kilkanaście, kilkadziesiąt. Задание 1 из мая и июня 2021.','Закрываешь самое коварное задание грамматики.','#m1'],
['Множественный выбор','Сначала вопрос, потом место в тексте. Неверные варианты часто повторяют слова текста.','Распознаёшь перефразирование.','#read-r2'],
['Слушание: новости','Новости на одно прослушивание + TAK/NIE из образца 2019.','Ловишь главное с первого раза.','#listen']]},
{d:'2027-01-11',p:'суффиксы -nie/-cie, -acja, -stwo, -ota (tęsknić → tęsknota); исполнители на -acz и -ca (badać → badacz)',t:'Отглагольные сущ.',g:'Существительные от глаголов (задание 3)',s:[
['Отглагольные существительные','-nie/-cie, -acja, -stwo, -ota, -acz, -ca. Задание 3 из образца 2019, мая и июня 2021.','unikać → uniknięcie, tęsknić → tęsknota, badać → badacz.','#m3'],
['Вставка фрагментов','Ищи связки на стыках: местоимения, союзы, повтор слов. Задание из марта 2022.','Видишь, как сшит текст.','#read-r3'],
['Каркас эссе','Тезис, вступление, вывод и связки для аргументации.','Готовые рамки для любого эссе.','#vocab-lac']]},
{d:'2027-01-18',t:'Пробный 1',g:'Вариант ноября 2022, все письменные части',mock:1,s:[
['Пробный экзамен: ноябрь 2022','Слушание, чтение, грамматика, письмо по таймеру. Можно в 2 дня.','Первый честный срез уровня.','https://certyfikatpolski.pl/wp-content/uploads/2026/01/2022.11.5-6_C1_Arkusz_egzaminacyjny.pdf'],
['Проверка по ключу','Посчитай баллы по частям и впиши в «Мои пробные».','Видишь, какая часть ближе всего к 24.','#mocks'],
['Эссе на проверку','Пришли мне эссе из пробного.','Балл письма по официальным критериям.','#write-pad']]},
{d:'2027-01-25',p:'суффиксы -owy, -ny, -ski/-cki, -iczny; приставки bez-, nad-, przed-, wielo- (nad morzem → nadmorski, bez troski → beztroski)',t:'Прилагательные',g:'Образование прилагательных (задание 4)',s:[
['Прилагательные от существительных','-owy, -ny, -ski/-cki, -iczny; bez-, nad-, przed-, wielo-. Задание 4 из образца 2019, мая и июня 2021.','nad morzem → nadmorski, bez troski → beztroski.','#m4'],
['Заголовки и утверждения','Сопоставление с фрагментами: сначала ключевые слова утверждения, потом поиск.','Находишь нужный фрагмент за 1–2 минуты.','#read-r4'],
['Разбор пробного 1','Разбираем ошибки вместе и подстраиваем план.','План сдвигается к твоей слабой части.','#mocks']]},
{d:'2027-02-01',p:'причастия на -ący, -ny, -ty, -ony и их склонение',t:'Причастия 1',g:'Причастия -ący и -ny/-ty (задание 6)',s:[
['Действительные и страдательные причастия','-ący, -ny, -ty, -ony и их склонение. Задание 6 из образца 2019 и мая 2021.','rosnący, przełożony, dostrzeżone.','#m6'],
['Слово в скобках','Коллокации: учи пары целиком.','Чувствуешь, какое слово «сочетается».','#m9'],
['Эссе № 1','400 слов на цитату из прошлого варианта.','Первое полное эссе с моей проверкой.','#write-pad']]},
{d:'2027-02-08',p:'деепричастия на -ąc и -wszy/-łszy; правило одного подлежащего',t:'Причастия 2',g:'Деепричастия -ąc и -wszy',s:[
['Деепричастия','-ąc и -wszy/-łszy, правило одного подлежащего. Задание 6 из июня 2021.','zapoznawszy się, odnalazłszy, odpowiadając.','#m6'],
['Скорость: чтение мая 2021','Весь раздел за 60 минут.','Укладываешься в 12 минут на задание.','https://certyfikatpolski.pl/wp-content/uploads/2026/07/2021.05.8-9_C1_Arkusz_egzaminacyjny.pdf'],
['Слушание: краткие ответы','Сопоставление говорящих и ответы в форме, согласованной с вопросом (май 2021).','Не теряешь баллы на форме ответа.','#listen']]},
{d:'2027-02-15',p:'одно завершённое действие против процесса и повтора; zacząć/przestać + несовершенный вид; nie + императив',t:'Вид глагола 1',g:'Когда совершенный, когда несовершенный (задание 7)',s:[
['Правила вида','Одно завершённое действие против процесса и повтора; zacząć/przestać + несов.; nie + императив. Задание 7 из образца 2019 и мая 2021.','Выбираешь вид по правилу, а не наугад.','#m7'],
['Скорость: чтение июня 2021','Весь раздел за 60 минут.','Стабильная скорость.','https://certyfikatpolski.pl/wp-content/uploads/2026/07/2021.06.19-20_C1_Arkusz_egzaminacyjny.pdf'],
['Говорение: задание 1','Монолог по картинке или заметке, 4–5 минут, запись на телефон.','Говоришь структурно: тезис, примеры, вывод.','#speak']]},
{d:'2027-02-22',t:'Пробный 2',g:'Вариант апреля 2023 + устная часть',mock:1,s:[
['Пробный экзамен: апрель 2023','Все 4 письменные части по таймеру.','Проверка после половины пути.','https://certyfikatpolski.pl/wp-content/uploads/2025/07/2023_04_15_16_C1_arkusz_egzaminacyjny.pdf'],
['Устная часть','Задания образца 2019: 10 минут подготовки, запись.','Балл говорения.','#speak'],
['Таблица баллов','Сравни с пробным 1.','Видишь рост по каждой части.','#mocks']]},
{d:'2027-03-01',p:'трудные пары ulegać/ulec, dowodzić/dowieść, stawać się/stać się; формы на -no/-to; страдательный залог',t:'Вид глагола 2',g:'Трудные пары и формы -no/-to',s:[
['Трудные видовые пары','ulegać/ulec, dowodzić/dowieść, stawać się/stać się; формы -no/-to; страдательный залог. Задание 7 из июня 2021.','Справляешься с самыми неочевидными парами.','#m7'],
['Разбор чтения пробного 2','Каждую ошибку объясни: почему правильный ответ правильный.','Закрываешь свои типичные ловушки.','#mocks'],
['Эссе № 2','400 слов, с учётом замечаний к эссе № 1.','Меньше ошибок в языке.','#write-pad']]},
{d:'2027-03-08',p:'wprawdzie… ale, nie tylko… lecz także, место bowiem и zaś, jakoby, chyba że, skoro',t:'Союзы и частицы',g:'Связки и частицы (задание 5)',s:[
['Союзы и частицы','wprawdzie… ale, nie tylko… lecz także, место bowiem и zaś, jakoby, chyba że, skoro. Задание 5 из 3 вариантов.','Различаешь похожие связки по смыслу и позиции.','#m5'],
['Скорость: чтение ноября 2023','Весь раздел за 60 минут.','Читаешь быстрее, чем в декабре.','https://certyfikatpolski.pl/wp-content/uploads/2025/07/2023_11_18_19_C1_arkusz_egzaminacyjny.pdf'],
['Говорение: задание 2','Пересказ текста и своё мнение, запись.','Пересказ без пересказа «слово в слово».','#speak']]},
{d:'2027-03-15',p:'управление глаголов przyczyniać się do, zawdzięczać, sprzyjać, polegać na, liczyć się z',t:'Трансформации 1',g:'Управление глаголов (задание 2)',s:[
['Управление глаголов','Список из всех вариантов: przyczyniać się do, zawdzięczać, sprzyjać, polegać na, liczyć się z. Задание 2 из 3 вариантов.','Перестраиваешь предложение без потери смысла.','#m2'],
['Запас сложности: C2','2 задания чтения из варианта C2.','На C1 после этого легче.','https://certyfikatpolski.pl/wp-content/uploads/2025/07/2023_11_18_19_C2_arkusz_egzaminacyjny.pdf'],
['Эссе № 3 + запасные жанры','Финальное эссе и шаблоны sprawozdanie и przemówienie.','Готов к любому набору в письме.','#write']]},
{d:'2027-03-22',p:'номинализация, то есть сложное предложение → простое через существительное (kiedy wrócił → po powrocie)',t:'Трансформации 2',g:'Номинализация, сложное → простое',s:[
['Номинализация','Сложное предложение → простое через существительное. Задания 2 из марта 2022 и ноября 2023.','Самое «дорогое» задание: 1 балл за предложение.','#m2'],
null,
['Слушание: ноябрь 2023','Весь раздел, как на экзамене.','Уверенный балл слушания.','https://certyfikatpolski.pl/wp-content/uploads/2025/07/2023_11_18_19_C1_arkusz_egzaminacyjny.pdf']]},
{d:'2027-03-29',t:'Запас 1',g:'Самая слабая часть после двух пробных',s:[
['Самая слабая часть','Сравни баллы пробных 1 и 2 и отдай неделю части с худшим результатом.','Слабая часть поднимается выше 24.','#mocks'],
['Текст на время','Один текст того типа, где больше ошибок.','Держишь темп перед пробным 3.','#read'],
null]},
{d:'2027-04-05',t:'Запас 2',g:'Вторая слабая часть и долги',s:[
['Вторая слабая часть','То же самое для следующей по слабости части. Сюда же переноси пропущенные занятия.','К пробному 3 не остаётся долгов.','#mocks'],
null,
['Эссе или монолог','Письмо или говорение: то, где балл ниже.','Ещё одна работа с разбором.','#write-pad']]},
{d:'2027-04-12',t:'Пробный 3',g:'Генеральная репетиция: апрель 2024',mock:1,s:[
['Пробный экзамен: апрель 2024','Все части за один день, в реальном порядке и времени.','Последняя проверка перед экзаменом.','https://certyfikatpolski.pl/wp-content/uploads/2025/02/20-21.04.2024-C1_arkusz_egzaminacyjny.pdf'],
['Устная часть','Две темы, запись, моя оценка.','Знаешь свой балл говорения.','#speak'],
['Итоговая таблица','Определяем одну самую слабую часть.','Знаешь, чем заняться в последнюю неделю.','#mocks']]},
{d:'2027-04-19',t:'Финиш',g:'Точечная доработка и отдых',s:[
['Банк ошибок','Пройди все ошибки ещё раз.','Свежие в памяти ловушки.','#review'],
['Слабая часть','Одно занятие по итогам пробного 3.','Запас по самой слабой части.','#check'],
['Отдых','Накануне ничего нового. Паспорт, ручки, сон.','На экзамен приходишь отдохнувшим.','']]}
];
