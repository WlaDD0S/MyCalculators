# MyCalculators / Мои калькуляторы

English | [Русский](#русский)

A small collection of standalone browser calculators. No build step or backend is required.

## Script guide / Описание скриптов

| Script | English description | Описание на русском |
|---|---|---|
| [`British_Railways_Braking_Calculator.html`](British_Railways_Braking_Calculator.html) | [Braking calculator](#braking-calculator-en) | [Калькулятор тормозного пути](#braking-calculator-ru) |
| [`War_Thunder_SP_Calculator.html`](War_Thunder_SP_Calculator.html) | [War Thunder SP calculator](#war-thunder-sp-calculator-en) | [Калькулятор SP War Thunder](#war-thunder-sp-calculator-ru) |

Both calculators have English and Russian interfaces. / Оба калькулятора доступны на английском и русском языках.

## Quick start

1. Download or clone the repository.
2. Open either HTML file in a modern browser.
3. No installation or build step is required.

For the War Thunder calculator, internet access to GitHub is required for the initial data download unless a valid cache is already available.
The braking calculator loads train names from Fandom; its emergency calculation remains available if the list cannot be loaded.

## GitHub Pages

The site is deployed from the repository root by the GitHub Actions workflow on pushes to `main`. In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source. The site URL is <https://wladd0s.github.io/MyCalculators/>.

```bash
git clone https://github.com/WlaDD0S/MyCalculators.git
cd MyCalculators
```

<a id="braking-calculator-en"></a>
## British Railways Braking Calculator

- Initial and target speeds in mph
- Train selection loaded from British Railway Wiki (Roblox) via the Fandom API
- Table-based service braking with train-specific deceleration, brake steps, and build-up delay
- Locomotive consist length selection (4–10 coaches)
- Weather adjustment for service braking
- Emergency braking uses the selected train's Wiki braking value with the weather multiplier
- Distance in metres below 0.1 miles; otherwise in miles
- Canvas speed-versus-distance chart

For service braking, the calculator uses the values in the supplied table:

```text
a_emergency = a_wiki × k_weather
d_emergency = (v0² - v1²) / (2 × a_emergency)
a_service = a_max × k_length × k_step × k_weather
k_step = selected_step / total_steps
d_service = v0 × t_build + (v0² - v1²) / (2 × a_service)
```

Weather uses a multiplier of 1.00 for dry weather or rain with sanding, and 0.75 for rain without sanding, for both emergency and service braking. The build-up time is modelled as a speed-preserving delay before constant deceleration, not as a linear brake-force ramp. The supplied service-braking table is approximate and is not verified against the game's physics. Train names and emergency deceleration values come from Fandom; service-braking parameters come from the supplied table. If a Wiki braking value is missing or cannot be loaded, the input falls back to 0.90 m/s² and the label indicates the lookup status. If the Fandom list cannot be loaded or a train has no table profile, emergency calculation remains available and service calculation displays a warning. Class 43 uses four service steps; Classes 47 and 90 use eight, following the detailed table's ranges.

1. Open `British_Railways_Braking_Calculator.html`.
2. Enter the initial speed and target speed.
3. Select a train and, for locomotive consists, the coach count.
4. Choose the weather.
5. Move the brake control to choose a service step or `Emergency`.
6. Read the braking distance and effective deceleration.

<a id="war-thunder-sp-calculator-en"></a>
## War Thunder SP Calculator

- English and Russian interface
- Aircraft and helicopter search
- BR difference control
- Pylon/hardpoint loadout selection
- Weapon search, filtering, sorting, and mass display
- Standard datamine weapon presets
- Custom presets stored in `localStorage`
- GitHub refresh button
- IndexedDB cache with stale-cache fallback
- Breakdown of the respawn-cost calculation

The calculator loads datamine data from:

<https://github.com/gszabi99/War-Thunder-Datamine>

Main files it uses include:

- `char.vromfs.bin_u/config/wpcost.blkx`
- `lang.vromfs.bin_u/lang/units.csv`
- `lang.vromfs.bin_u/lang/units_weaponry.csv`
- `aces.vromfs.bin_u/gamedata/flightmodels/<aircraft>.blkx`
- `aces.vromfs.bin_u/gamedata/flightmodels/weaponpresets/<preset>.blkx`
- `aces.vromfs.bin_u/gamedata/weapons/`

### Limitations

- Calculation rules are based on community datamine files and are not an official Gaijin calculator.
- If GitHub is unavailable, the application may use a cached copy when present.
- Weapon mass is shown only when present in the selected datamine files.
- This project is not affiliated with or endorsed by Gaijin Entertainment.

## License

The original source code in this repository is licensed under the [MIT License](LICENSE).

The MIT license does **not** cover War Thunder data, datamine files, vehicle names, weapon names, images, trademarks, or other third-party content.
Rights to those materials belong to their respective owners, including Gaijin Entertainment and the author of the War Thunder Datamine repository.

## Disclaimer

This is an unofficial fan-made tool. It is provided for informational and entertainment purposes; braking and respawn calculations may be approximate.

---

# Русский

Небольшая коллекция standalone-калькуляторов для браузера. Сборка и серверная часть не требуются.

## Быстрый старт

1. Скачайте или клонируйте репозиторий.
2. Откройте любой HTML-файл в современном браузере.
3. Установка и сборка не нужны.

Для загрузки данных первого запуска калькулятору War Thunder нужен доступ к GitHub. При наличии действующего кэша он может работать с сохранёнными данными.
Калькулятор тормозного пути загружает названия поездов из Fandom; экстренный расчёт доступен и при ошибке загрузки списка.

## GitHub Pages

Сайт публикуется из корня репозитория GitHub Actions при push в `main`. В **Settings → Pages** выберите **GitHub Actions** как источник сборки и публикации. Адрес сайта: <https://wladd0s.github.io/MyCalculators/>.

```bash
git clone https://github.com/WlaDD0S/MyCalculators.git
cd MyCalculators
```

<a id="braking-calculator-ru"></a>
## British Railways Braking Calculator

- Начальная и конечная скорости в mph
- Выбор поезда из British Railway Wiki (Roblox) через Fandom API
- Табличный расчёт служебного торможения с параметрами поезда, ступенями и задержкой нарастания
- Выбор длины локомотивного состава (4–10 вагонов)
- Учёт погоды при служебном торможении
- Экстренное торможение использует значение замедления из Wiki выбранного поезда с погодным коэффициентом
- Расстояние в метрах до 0.1 мили; далее в милях
- График canvas «скорость — расстояние»

Для служебного торможения используются значения из предоставленной таблицы:

```text
a_экстренное = a_wiki × k_weather
d_экстренное = (v0² - v1²) / (2 × a_экстренное)
a_служебное = a_max × k_length × k_step × k_weather
k_step = выбранная_ступень / всего_ступеней
d_служебное = v0 × t_build + (v0² - v1²) / (2 × a_служебное)
```

Множитель погоды: 1.00 при сухой погоде или дожде с песком и 0.75 при дожде без песка; он применяется к обоим режимам торможения. Время нарастания моделируется как задержка до начала постоянного замедления, в течение которой скорость не меняется; это не линейное нарастание тормозного усилия. Таблица служебного торможения приблизительная и не сверена с физикой игры. Названия поездов и значение экстренного замедления загружаются из Fandom, параметры служебного торможения берутся из таблицы пользователя. Если значение замедления в Wiki отсутствует или недоступно, поле получает значение по умолчанию 0.90 м/с², а метка показывает состояние загрузки. Если список Fandom недоступен или для поезда нет профиля, экстренный расчёт остаётся доступен, а для служебного показывается предупреждение. Для Class 43 выбрано четыре ступени, для Classes 47 и 90 — восемь, согласно диапазонам в подробной таблице.

1. Откройте `British_Railways_Braking_Calculator.html`.
2. Введите начальную и целевую скорости.
3. Выберите поезд и, для локомотивного состава, число вагонов.
4. Выберите погоду.
5. Переместите тормозной регулятор на нужную служебную ступень или `Экстренное`.
6. Проверьте тормозной путь и эффективное замедление.

<a id="war-thunder-sp-calculator-ru"></a>
## War Thunder SP Calculator

- Интерфейс на английском и русском
- Поиск техники
- Управление разницей БР
- Выбор вооружения по точкам подвески
- Поиск, фильтрация и сортировка оружия
- Стандартные пресеты датамайна
- Пользовательские пресеты в `localStorage`
- Обновление данных через GitHub
- Кэширование в IndexedDB и резервное использование устаревшего кэша
- Расшифровка расчёта стоимости возрождения

Источник данных: <https://github.com/gszabi99/War-Thunder-Datamine>

### Ограничения

- Расчёт основан на данных датамайна сообщества и не является официальным калькулятором Gaijin.
- При недоступном GitHub приложение может использовать сохранённый кэш.
- Масса оружия показывается только если найдена в выбранных файлах датамайна.
- Проект не связан с Gaijin Entertainment и не одобрён компанией.

## Лицензия

Исходный код этого репозитория распространяется по [лицензии MIT](LICENSE).

Лицензия MIT **не распространяется** на данные War Thunder, файлы датамайна, названия техники и оружия, изображения, товарные знаки и другой сторонний контент.
Права на эти материалы принадлежат соответствующим правообладателям, включая Gaijin Entertainment и автора репозитория War Thunder Datamine.

## Дисклеймер

Это неофициальный фанатский инструмент. Расчёты тормозного пути и очков возрождения могут быть приблизительными.
