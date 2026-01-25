import Link from "next/link";

const packages = [
  {
    title: "Pakiet CASUAL",
    price: "350 zł",
    description: [
      "5 profesjonalnie obrobionych zdjęć",
      "1 stylizacja",
      "Konsultacja przed sesją (pomysł, klimat, inspiracje)",
      "Wsparcie w pozowaniu",
      "Instrukcje i wskazówki podczas całej sesji",
      "2-godzinna sesja zdjęciowa",
      "Scenografia premium w studio",
    ],
    note:
      "Pakiet Casual to idealna propozycja dla osób, które chcą spróbować sesji studyjnej w wyjątkowym klimacie i poczuć magię bez presji i w komfortowej atmosferze.",
  },
  {
    title: "Pakiet PREMIUM",
    price: "400 zł",
    description: [
      "10 profesjonalnie obrobionych zdjęć",
      "1–2 stylizacje",
      "Konsultacja przed sesją (pomysł, klimat, inspiracje)",
      "Wsparcie w pozowaniu",
      "Instrukcje i wskazówki podczas całej sesji",
      "2-godzinna sesja zdjęciowa",
      "Sesja w studiu lub w plenerze",
      "Scenografia premium studyjna lub ustalana indywidualnie",
    ],
    note:
      "Pakiet Premium daje większą swobodę twórczą: możemy indywidualnie ustalić scenografię, dopasować klimat i formę sesji. To doskonały wybór, jeśli chcesz stworzyć bardziej rozbudowaną historię lub uzyskać jeszcze bardziej różnorodne ujęcia dzięki dwóm stylizacjom.",
  },
  {
    title: "Pakiet EXTRA",
    price: "450 zł",
    description: [
      "15 profesjonalnie obrobionych zdjęć",
      "2 lub więcej stylizacji",
      "Konsultacja przed sesją (pomysł, klimat, inspiracje)",
      "Wsparcie w pozowaniu",
      "Instrukcje i wskazówki podczas całej sesji",
      "Do 3 godzin sesji zdjęciowej",
      "Sesja w studiu lub w plenerze",
      "Scenografia premium studyjna lub ustalana indywidualnie",
    ],
    note:
      "Pakiet Extra to propozycja dla tych, którzy chcą wykorzystać jeszcze więcej stylizacji, skorzystać z dłuższego czasu w studiu i stworzyć bogaty, bajkowy materiał zdjęciowy.",
  },
];

const Cennik = () => {
  return (
    <div id="cennik"
     style={{ fontFamily: '"Poppins", sans-serif' }}
    className="min-h-screen flex flex-col bg-gradient-to-b from-black via-slate-950 to-slate-900 text-white py-5 px-15 lg:px-10 xl:px-50">
      {/* Logo */}
      <div className="flex w-full justify-center font-light pt-10 text-3xl">
          Cennik
    
      </div>

      {/* Opis */}
      <div className="flex flex-col items-center py-10 gap-6 font-light">
        <h2 className="text-2xl text-slate-100 text-center">
          Spełnij swoje marzenie o wyjątkowej sesji zdjęciowej
        </h2>
        <p className="leading-relaxed text-gray-300 max-w-4xl text-center">
          Czy kiedykolwiek marzyłeś/aś o tym, by wcielić się w wymarzoną postać,
          przenieść się do bajkowego świata i mieć zdjęcia jak z filmu fantasy?
          Jeśli tak, to jesteś w idealnym miejscu. Oferuję sesje studyjne i plenerowe,
          w których możesz stać się kim tylko zechcesz. Tworzę eteryczne, magiczne i
          niepowtarzalne kadry, oparte na scenografii premium, klimacie i indywidualnej
          koncepcji. To nie jest zwykła sesja zdjęciowa, to doświadczenie i spełnienie
          marzeń w komfortowej atmosferze.
        </p>
      </div>

      {/* Pakiety */}
      <div className="w-full mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
        {packages.map((pkg) => (
          <div
            key={pkg.title}
            className="bg-gradient-to-b from-slate-950 to-slate-900 border border-slate-700 p-6 rounded-2xl shadow-lg hover:shadow-xl hover:scale-102 transform transition duration-300"
          >
            <h3 className="text-2xl font-bold text-slate-100 mb-2">
              {pkg.title}
            </h3>
            <p className="text-lg font-semibold text-gray-200 mb-4">
              {pkg.price}
            </p>
            <ul className="list-inside text-gray-300 mb-4 space-y-1">
              {pkg.description.map((item) => (
                <li key={item}>✨ {item}</li>
              ))}
            </ul>
            <p className="text-sm text-gray-400">{pkg.note}</p>
          </div>
        ))}
      </div>

      {/* Dodatkowe usługi */}
      <div className="w-full mx-auto border border-slate-700 rounded-2xl p-8 mb-10 px-5 sm:px-8 bg-slate-950">
        <h3 className="text-2xl font-semibold text-slate-100 mb-4">
          Dodatkowe usługi
        </h3>
        <div className="space-y-4 text-gray-300 text-sm">
          <p>
            <strong>📸 Możliwość dokupienia ujęć:</strong> Jeśli po sesji poczujesz, że potrzebujesz więcej zdjęć,
            istnieje możliwość dokupienia dodatkowych ujęć. Ceny zaczynają się od 30 zł/odbitka.
          </p>
          <p>
            <strong>🎨 Wsparcie stylisty - 100 zł/godzina:</strong> Stylizacja pomaga stworzyć spójny outfit,
            przygotować dodatki i budować historię widoczną na zdjęciach, aby zdjęcia wyglądały filmowo i magicznie.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="w-full mx-auto border border-slate-700 rounded-2xl p-8 mb-16 px-5 sm:px-8 bg-slate-950">
        <h3 className="text-2xl font-semibold text-slate-100 mb-4">FAQ</h3>
        <div className="space-y-4 text-gray-300 text-sm">
          <div>
            <strong>Jak długo trwa sesja zdjęciowa?</strong>
            <p>Sesja trwa zazwyczaj około 2 godzin, w zależności od pakietu i liczby stylizacji.</p>
          </div>
          <div>
            <strong>Czy mogę zmienić stylizację w trakcie sesji?</strong>
            <p>Tak, zmiana stylizacji jest możliwa, dzięki czemu uzyskasz różnorodny materiał zdjęciowy.</p>
          </div>
          <div>
            <strong>Jak wygląda proces selekcji zdjęć?</strong>
            <p>Otrzymasz dostęp do miniatur w formie RAW. Możesz dokupić dodatkowe ujęcia według potrzeb.</p>
          </div>
          <div>
            <strong>Jak szybko otrzymam gotowe zdjęcia?</strong>
            <p>Do 14 dni od sesji, zawsze staram się przekazać je jak najszybciej przy zachowaniu jakości.</p>
          </div>
          <div>
            <strong>Czy robisz tylko zdjęcia w jednym studiu?</strong>
            <p>Większość sesji odbywa się w Anastage Studio, ale możemy również robić zdjęcia w innych studiach lub plenerze.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cennik;
