import { computed, toValue } from 'vue';
import { b as useJsonLd } from './useJsonLd-CxANjFRi.mjs';
import { u as useI18n, $ as useLocalePath } from './server.mjs';
import { iF as SEO_LOCALE_LANGUAGE } from '../nitro/nitro.mjs';

const text = (value) => String(value != null ? value : "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const useCollectionPageJsonLd = (key, options) => {
  const { locale } = useI18n();
  const localePath = useLocalePath();
  useJsonLd(key, computed(() => {
    const rawPath = text(toValue(options.path));
    const collectionPath = rawPath ? localePath(rawPath) : "";
    const collectionName = text(toValue(options.name));
    if (!collectionName || !collectionPath) return [];
    const itemPath = text(toValue(options.itemPath)) || rawPath;
    const items = (toValue(options.items) || []).flatMap((item, index) => {
      var _a, _b;
      const name = text((_a = item.name) != null ? _a : item.title);
      const rawUrl = text(item.url);
      const slug = text((_b = item.slug) != null ? _b : item.id);
      const itemUrl = rawUrl || (slug ? localePath(`${itemPath}/${slug}`) : "");
      if (!name || !itemUrl) return [];
      const listItem = {
        "@type": "ListItem",
        position: index + 1,
        name,
        item: itemUrl
      };
      return [listItem];
    });
    const itemListId = `${collectionPath}#item-list`;
    return [
      {
        "@type": "CollectionPage",
        "@id": `${collectionPath}#collection`,
        url: collectionPath,
        name: collectionName,
        description: text(toValue(options.description)) || void 0,
        inLanguage: SEO_LOCALE_LANGUAGE[locale.value] || locale.value,
        mainEntity: { "@id": itemListId }
      },
      {
        "@type": "ItemList",
        "@id": itemListId,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: items.length,
        itemListElement: items
      }
    ];
  }));
};

export { useCollectionPageJsonLd as u };
//# sourceMappingURL=useCollectionPageJsonLd-D5q59jRF.mjs.map
