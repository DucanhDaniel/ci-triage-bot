import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/** Chọn bộ chữ theo ngôn ngữ của trang: useText({en: {...}, vi: {...}}). */
export default function useText(dict) {
  const {i18n} = useDocusaurusContext();
  return dict[i18n.currentLocale] ?? dict.en;
}
