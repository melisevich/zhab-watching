# Жаб-watching

Вебзастосунок, який упізнає жаб України за голосом. Працює на телефоні, аудіо нікуди не надсилає.

## Запуск

Це статичний сайт без збірки: `python3 -m http.server`, далі http://localhost:8000.
На GitHub: Settings > Pages > Deploy from a branch > main, / (root).

## Модель

`model/AnuraSearch.tflite` розпізнає 11 видів. Порівняно з оригіналом змінено лише метадані: невизначений розмір пакета (-1) замінено на 1, бо цього вимагає LiteRT.js. Ваги й результати ті самі. Скрипт: `docs/fixmodel.py`.

Після заміни моделі збільшити номер версії у `sw.js`, щоб телефони завантажили нову.

## Подяки та ліцензії

- AnuraSearch: Strus et al., 2026, https://doi.org/10.5281/zenodo.17736510, CC BY 4.0
- BirdNET 2.4: Cornell Lab of Ornithology, Chemnitz University of Technology, CC BY-NC-SA 4.0. Тому застосунок некомерційний.
- Мапа: @svg-maps/ukraine, CC BY 4.0
- LiteRT.js: Apache 2.0. Шрифти Unbounded та Onest: OFL.

Тексти карток видів у `species.js` є чернеткою і потребують перевірки герпетологом.
