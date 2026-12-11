import pkg from "../package.json";

export const PACKAGE_VERSION = pkg.version;

export const URL_PRIVACY_POLICY =
  "https://crx-gcal-url-opener.leko.jp/ja/#%E3%83%97%E3%83%A9%E3%82%A4%E3%83%90%E3%82%B7%E3%83%BC%E3%81%B8%E3%81%AE%E5%8F%96%E3%82%8A%E7%B5%84%E3%81%BF";

const ANTILATE_UTM =
  "utm_source=crx-popup--banner&utm_medium=extension&utm_campaign=antilate-launch";

export function antilateUrl(language: string): string {
  const path = language.toLowerCase().startsWith("ja") ? "/ja/" : "/";
  return `https://antilate.leko.dev${path}?${ANTILATE_UTM}`;
}
