import { imagePath } from './src/utils/imagePath.js';

const consoles = 'Консоли';
const games = 'Игры';

export const products = [
  ['ps5', 'PlayStation 5 Slim', consoles, 57990, true, 4.9, 'Дисковая версия с SSD на 1 ТБ. В комплекте один беспроводной контроллер DualSense.'],
  ['switch2', 'Nintendo Switch 2', consoles, 49990, true, 4.8, 'Гибридная консоль с экраном 7,9 дюйма. Играйте в дороге или подключите док-станцию к телевизору.'],
  ['series-x', 'Xbox Series X', consoles, 54990, true, 4.9, 'Чёрная консоль с дисководом и накопителем на 1 ТБ. В комплекте беспроводной геймпад.'],
  ['series-s', 'Xbox Series S', consoles, 32990, true, 4.7, 'Компактная белая консоль для цифровых игр. Накопитель на 512 ГБ, без дисковода.'],
  ['switch', 'Nintendo Switch OLED', consoles, 26990, false, 4.8, 'Версия с красным и синим Joy-Con. Контроллеры отсоединяются для игры вдвоём.'],
  ['gt7', 'Gran Turismo 7 · PS5', games, 4990, true, 4.8, 'Гонки на PlayStation 5. Собирайте коллекцию автомобилей и настраивайте их под конкретную трассу.'],
  ['horizon', 'Forza Horizon 5 · Xbox', games, 3990, true, 4.9, 'Гонки в открытом мире Мексики. Диск для Xbox Series X, требуется дисковод.'],
  ['tetris', 'Tetris Effect · Switch', games, 2990, true, 4.7, 'Музыкальная головоломка для Nintendo Switch. Ритм и оформление меняются с каждым уровнем.'],
  ['world', 'Mario Kart World · Switch 2', games, 6990, false, 4.8, 'Гонки для Nintendo Switch 2 с открытым миром и заездами по пересечённой местности.'],
].map(([id, title, category, price, inStock, rating, description]) => ({
  id, title, category, price, inStock, rating, description, image: imagePath(id),
}));
