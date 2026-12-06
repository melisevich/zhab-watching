# Жаб-watching

Вебзастосунок, який упізнає жаб України за голосом. Працює на телефоні, аудіо нікуди не надсилає.

## Запуск

Це статичний сайт без збірки: `python3 -m http.server`, далі http://localhost:8000.
На GitHub: Settings > Pages > Deploy from a branch > main, / (root).

## Модель

Покласти `AnuraSearch.tflite` і `AnuraSearch_Labels.txt` з AnuraSearch_Model.zip у `model/`, у `model/model.json` поставити `"ready": true`, у `sw.js` збільшити номер версії.

## Подяки та ліцензії

- AnuraSearch: Strus et al., 2026, https://doi.org/10.5281/zenodo.17736510, CC BY 4.0
- BirdNET 2.4: Cornell Lab of Ornithology, Chemnitz University of Technology, CC BY-NC-SA 4.0. Тому застосунок некомерційний.
- Мапа: @svg-maps/ukraine, CC BY 4.0
- LiteRT.js: Apache 2.0. Шрифти Unbounded та Onest: OFL.

Тексти карток видів у `species.js` є чернеткою і потребують перевірки герпетологом.
