# MyCalculators / Мои калькуляторы

English | [Русский](#русский)

A small collection of standalone browser calculators. No build step or backend is required.

## Calculators

| File | Calculator | Description |
|---|---|---|
| [`British_Railways_Braking_Calculator.html`](British_Railways_Braking_Calculator.html) | British Railways Braking Calculator | Estimates braking distance from initial/target speed, deceleration, and service-brake steps. |
| [`War_Thunder_SP_Calculator.html`](War_Thunder_SP_Calculator.html) | War Thunder SP Calculator | Calculates Ground Realistic Battles aircraft/vehicle respawn points (SP) using War Thunder datamine files. |

Both calculators have English and Russian interfaces.

## Quick start

1. Download or clone the repository.
2. Open either HTML file in a modern browser.
3. No installation or build step is required.

For the War Thunder calculator, internet access to GitHub is required for the initial data download unless a valid cache is already available.

```bash
git clone https://github.com/WlaDD0S/MyCalculators.git
cd MyCalculators
```

Optional local preview:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/`.

## British Railways Braking Calculator

- Initial and target speeds in mph
- Base braking deceleration in m/s²
- 1–8 selectable service-brake steps
- Effective deceleration for the selected step
- Distance in metres below 0.1 miles; otherwise in miles
- Canvas speed-versus-distance chart
- Fully offline and no external dependencies

The braking distance is calculated as:

```text
d = (v0² - v1²) / (2a)
```

1. Open `British_Railways_Braking_Calculator.html`.
2. Enter the initial speed and target speed.
3. Enter the base deceleration for `Full Service`.
4. Choose the number of service-brake steps.
5. Move the brake-step slider.
6. Read the braking distance and effective deceleration.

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

## Калькуляторы

| Файл | Калькулятор | Описание |
|---|---|---|
| [`British_Railways_Braking_Calculator.html`](British_Railways_Braking_Calculator.html) | British Railways Braking Calculator | Оценивает тормозной путь по начальной и конечной скорости, замедлению и ступеням служебного тормоза. |
| [`War_Thunder_SP_Calculator.html`](War_Thunder_SP_Calculator.html) | War Thunder SP Calculator | Рассчитывает очки возрождения (SP) авиации в наземных РБ по файлам датамайна War Thunder. |

Оба калькулятора доступны на английском и русском языках.

## Быстрый старт

1. Скачайте или клонируйте репозиторий.
2. Откройте любой HTML-файл в современном браузере.
3. Установка и сборка не нужны.

Для загрузки данных первого запуска калькулятору War Thunder нужен доступ к GitHub. При наличии действующего кэша он может работать с сохранёнными данными.

```bash
git clone https://github.com/WlaDD0S/MyCalculators.git
cd MyCalculators
```

Для локального предпросмотра:

```bash
python -m http.server 8000
```

Затем откройте `http://localhost:8000/`.

## British Railways Braking Calculator

- Начальная и конечная скорости в mph
- Базовое тормозное замедление в м/с²
- 1–8 ступеней служебного тормоза
- Эффективное замедление выбранной ступени
- Расстояние в метрах до 0.1 мили; далее в милях
- График canvas «скорость — расстояние»
- Полностью офлайн без внешних зависимостей

Формула расчёта:

```text
d = (v0² - v1²) / (2a)
```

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
