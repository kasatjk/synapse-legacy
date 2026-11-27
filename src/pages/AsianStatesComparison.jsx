import WorkShell from '../components/WorkShell.jsx';
import Summary from '../components/Summary.jsx';
import busan from '../assets/AsianStatesComparison/busan.jpg';
import pyongyang from '../assets/AsianStatesComparison/pyongyang.jpg';
import '../styles/EuropeanStatesComparison.css';

const countries = ['Південна Корея', 'Північна Корея'];

const generalFacts = [
  'Назва держави',
  'Площа території',
  'Кількість населення',
  'Форма правління',
  'Державний устрій',
];

const countrySections = [
  {
    id: 'economic-geographical-position',
    title: 'Економіко-географічне положення',
    fields: ['Оцінка вигідності економіко-географічного положення'],
  },
  {
    id: 'natural-conditions-resources',
    title: 'Природні умови та ресурси',
    fields: ['Переважаючі ресурси'],
  },
  {
    id: 'population',
    title: 'Населення',
    fields: ['Чисельність і густота населення', 'Природний рух', 'Рівень урбанізації'],
  },
  {
    id: 'economy',
    title: 'Господарство',
    fields: ['Загальний рівень економічного розвитку'],
  },
  {
    id: 'foreign-economic-relations',
    title: 'Зовнішньоекономічні зв’язки',
    fields: ['Участь у міжнародних організаціях'],
  },
];

const comparisonQuestions = [
  'Що є спільного між державами?',
  'У чому полягають головні відмінності?',
  'Яка держава має вигідніше географічне положення?',
  'Яка має більший природно-ресурсний та економічний потенціал?',
];

const countryData = {
  'Південна Корея': {
    'Назва держави': 'Республіка Корея',
    'Площа території': '100 363 км²',
    'Кількість населення': '~51,7 млн осіб',
    'Форма правління': 'Президентська республіка',
    'Державний устрій': 'Унітарна держава',
    'Оцінка вигідності економіко-географічного положення':
      'Приморське положення на півдні Корейського півострова. Вихід до Жовтого та Японського морів забезпечує сприятливі умови для глобальної морської торгівлі, але сухопутно ізольована через КНДР.',
    'Переважаючі ресурси':
      'Бідна на мінеральні ресурси; обмежені поклади вольфраму, залізної руди й вапняку. Потужний гідроенергетичний та морський біопотенціал.',
    'Чисельність і густота населення': '51,7 млн осіб, висока густота — понад 515 осіб/км².',
    'Природний рух':
      'Вкрай низька народжуваність, від’ємний природний приріст, швидке демографічне старіння.',
    'Рівень урбанізації': 'Близько 81%.',
    'Загальний рівень економічного розвитку':
      'Високорозвинена постіндустріальна держава ("азійський тигр"). Лідер у сфері електроніки, суднобудування, автопрому та ІТ.',
    'Участь у міжнародних організаціях': 'ООН, G20, ОЕСР, АТЕС, СОТ.',
    imageAlt: 'Пусан, Південна Корея - портове місто та узбережжя',
    imageCaption: 'Пусан — найбільший морський порт Південної Кореї',
    imageSrc: busan,
  },
  'Північна Корея': {
    'Назва держави': 'Корейська Народно-Демократична Республіка (КНДР)',
    'Площа території': '120 540 км²',
    'Кількість населення': '~26 млн осіб',
    'Форма правління': 'Тоталітарна диктатура (однопартійна республіка)',
    'Державний устрій': 'Унітарна держава',
    'Оцінка вигідності економіко-географічного положення':
      'Північ Корейського півострова, межує з Китаєм і РФ, має вихід до морів. Проте вигідне положення нівельоване самоізоляцією та закритими кордонами.',
    'Переважаючі ресурси':
      'Значні поклади вугілля, залізної руди, магнезиту, графіту, вольфраму й цинку; великий гідроенергетичний потенціал гірських річок.',
    'Чисельність і густота населення': '26 млн осіб, густота — близько 215 осіб/км².',
    'Природний рух':
      'Низький позитивний природний приріст, відносно висока смертність, низька тривалість життя.',
    'Рівень урбанізації': 'Близько 63%.',
    'Загальний рівень економічного розвитку':
      'Країна, що розвивається; планова командно-адміністративна економіка з мілітаризацією (ідеологія чучхе), занепадом цивільних галузей і залежністю від гуманітарної допомоги.',
    'Участь у міжнародних організаціях': 'ООН, Рух неприєднання.',
    imageAlt: 'Пхеньян, Північна Корея - монументальна архітектура міста',
    imageCaption: 'Пхеньян — столиця та головний центр КНДР',
    imageSrc: pyongyang,
  },
};

const comparisonAnswers = {
  'Що є спільного між державами?':
    'Спільна історія, культура, мова, географічне розташування на півострові та високий ступінь етнічної однорідності населення.',
  'У чому полягають головні відмінності?':
    'Полярні політичні та економічні системи: Південна Корея — демократична капіталістична держава з ринковою інноваційною економікою; Північна Корея — тоталітарна закрита держава з командною економікою та мілітаризмом.',
  'Яка держава має вигідніше географічне положення?':
    'Південна Корея завдяки відкритим світовим морським шляхам і хабам. КНДР має сухопутний вихід до Китаю та РФ, але блокує його переваги політичною ізоляцією.',
  'Яка має більший природно-ресурсний та економічний потенціал?':
    'За природно-ресурсним потенціалом (мінерали, корисні копалини) переважає Північна Корея, тоді як за економічним, інноваційним та науковим потенціалом безумовно лідирує Південна Корея.',
};

const conclusionsData = {
  overall:
    'Південна та Північна Корея демонструють різкий контраст: успішна високотехнологічна світова економіка проти ізольованої мілітаризованої держави на спільній історичній основі.',
  'Південна Корея': {
    prosCons:
      'Переваги: технологічний розвиток, глобальна експортна інтеграція, потужні корпорації. Проблеми: ресурсна бідність, демографічна криза, безпекова загроза від КНДР.',
    prospects:
      'Розвиток штучного інтелекту, біотехнологій, зеленої енергетики та подолання демографічного спаду.',
  },
  'Північна Корея': {
    prosCons:
      'Переваги: багаті мінеральні ресурси, розвинений ВПК. Проблеми: тотальна ізоляція, дефіцит продовольства, енергетична криза й міжнародні санкції.',
    prospects:
      'Залежать від можливої лібералізації економіки, зняття санкцій та міжнародного діалогу.',
  },
};

function CountryImagesGrid() {
  return (
    <div className="states-comparison-images-grid">
      {countries.map((country) => (
        <figure className="states-comparison-image" key={country}>
          <div className="states-comparison-image-wrapper">
            <img
              src={countryData[country].imageSrc}
              alt={countryData[country].imageAlt}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>{countryData[country].imageCaption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function CountryComparisonTable({ fields }) {
  return (
    <div className="states-table-responsive">
      <table className="states-comparison-table">
        <thead>
          <tr>
            <th scope="col" className="states-comparison-th states-comparison-th--feature">
              Показник
            </th>
            {countries.map((country) => (
              <th scope="col" key={country} className="states-comparison-th">
                {country}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {fields.map((field) => (
            <tr key={field}>
              <th scope="row" className="states-comparison-feature-cell">
                {field}
              </th>
              {countries.map((country) => (
                <td key={country} data-label={country} className="states-comparison-val-cell">
                  {countryData[country][field]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CountrySection({ id, title, fields }) {
  return (
    <section className="states-comparison-section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <CountryComparisonTable fields={fields} />
    </section>
  );
}

export default function AsianStatesComparison() {
  return (
    <WorkShell
      title="Практична робота"
      subtitle="Порівняльна характеристика двох держав Азії"
      bodyClassName="states-comparison-body"
    >
      <section className="states-comparison-section" aria-labelledby="country-images-title">
        <h2 id="country-images-title">Держави для порівняння</h2>
        <CountryImagesGrid />
      </section>

      <section className="states-comparison-section" aria-labelledby="general-facts-title">
        <h2 id="general-facts-title">Загальні відомості</h2>
        <CountryComparisonTable fields={generalFacts} />
      </section>

      {countrySections.map((section) => (
        <CountrySection key={section.id} {...section} />
      ))}

      <section className="states-comparison-section" aria-labelledby="similarities-differences-title">
        <h2 id="similarities-differences-title">Спільні та відмінні риси</h2>
        <div className="states-comparison-questions">
          {comparisonQuestions.map((question) => (
            <article className="states-comparison-question" key={question}>
              <h3>{question}</h3>
              <p>{comparisonAnswers[question]}</p>
            </article>
          ))}
        </div>
      </section>

      <Summary title="Висновок">
        <div className="states-comparison-conclusion">
          <p>
            <strong>Загальна оцінка двох держав:</strong> <span>{conclusionsData.overall}</span>
          </p>
          {countries.map((country) => (
            <div className="states-comparison-conclusion-country" key={country}>
              <h3>{country}</h3>
              <p>
                <strong>Основні переваги й проблеми:</strong> <span>{conclusionsData[country].prosCons}</span>
              </p>
              <p>
                <strong>Перспективи подальшого розвитку:</strong> <span>{conclusionsData[country].prospects}</span>
              </p>
            </div>
          ))}
        </div>
      </Summary>
    </WorkShell>
  );
}
