[English](#mycalculators) | [Русский](#МоиКалькуляторы)

# MyCalculators

Two standalone browser calculators. No installation, build step, or backend is required.


## Quick start

Open [MyCalculators](https://wladd0s.github.io/MyCalculators/) to use the single catalog and calculator pages. The first visit selects Russian when the browser's primary language starts with `ru`, and English otherwise. A manual RU/EN choice is remembered across pages. You can also open the [braking calculator](British_Railways_Braking_Calculator.html) or [War Thunder SP calculator](War_Thunder_SP_Calculator.html) directly.

<a id="braking-calculator-en"></a>
## British Railways Braking Calculator

Estimate service and emergency braking distance in mph, metres, and miles.

- Select a train; names and emergency braking values come from British Railway Wiki (Fandom).
- Service braking uses the supplied approximate table, brake steps, and locomotive coach count (4–10).
- Weather applies to both modes: multiplier `1.00` for dry weather/rain with sanding, `0.75` for rain without sanding.
- The service build-up time is modelled as a speed-preserving delay, not a gradual brake-force ramp.

If a Wiki value is unavailable, emergency deceleration falls back to `0.90 m/s²`. Unsupported trains cannot use the service-table calculation.

<a id="war-thunder-sp-calculator-en"></a>
## War Thunder SP Calculator

Calculate aircraft respawn points for Ground Realistic Battles using community datamine data.

- Search aircraft and weapons, configure loadouts, and view weapon mass and SP breakdowns.
- Save custom presets locally; cached data can be used when GitHub is unavailable.
- Data source: <https://github.com/gszabi99/War-Thunder-Datamine>

This is an unofficial fan-made tool and is not affiliated with Gaijin Entertainment.

## License

Original source code is licensed under the [MIT License](LICENSE). The license does not cover War Thunder data, names, images, trademarks, or other third-party content.

---

# МоиКалькуляторы

Два самостоятельных калькулятора для браузера. Установка, сборка и сервер не требуются.

## Быстрый запуск

Откройте [МоиКалькуляторы](https://wladd0s.github.io/MyCalculators/) — при первом посещении русский выберется, если основной язык браузера начинается с `ru`, иначе английский. Выбор RU/EN запоминается и применяется на всех страницах. Калькуляторы можно открыть напрямую: [тормозной путь](British_Railways_Braking_Calculator.html) и [SP War Thunder](War_Thunder_SP_Calculator.html).

<a id="braking-calculator-ru"></a>
## British Railways Braking Calculator

Оценивает служебный и экстренный тормозной путь по скорости в mph, с выводом расстояния в метрах или милях.

- Поезда и значения замедления загружаются из British Railway Wiki (Fandom).
- Служебный режим использует приблизительную таблицу, ступени тормоза и число вагонов локомотивного состава (4–10).
- Погода учитывается в обоих режимах: коэффициент `1.00` для сухой погоды/дождя с песком и `0.75` для дождя без песка.
- Время нарастания служебного тормоза моделируется как задержка без изменения скорости, а не как плавное нарастание усилия.


<a id="war-thunder-sp-calculator-ru"></a>
## War Thunder SP Calculator

Рассчитывает очки возрождения для авиации в наземных реалистичных боях по данным сообщества.

- Поиск авиации и оружия, настройка подвесов, просмотр массы и расшифровки стоимости в SP.
- Пользовательские пресеты хранятся локально; при недоступности GitHub может использоваться кэш.
- Источник данных: <https://github.com/gszabi99/War-Thunder-Datamine>

Это неофициальный фанатский инструмент, не связанный с Gaijin Entertainment.

## Лицензия

Исходный код распространяется по [лицензии MIT](LICENSE). Она не распространяется на данные War Thunder, названия, изображения, товарные знаки и другой сторонний контент.
