/**
 * Путь к файлу из `public/` с учётом basePath.
 *
 * На боевом домене (inbruklin.ru) basePath пустой и путь не меняется.
 * На тестовом адресе GitHub Pages (`<user>.github.io/inbruklin-site`) без
 * префикса картинки искались бы в корне github.io и не находились.
 */
export function asset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
