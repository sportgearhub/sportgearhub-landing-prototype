export type CatalogTaxonomyType = {
  id: string;
  name: string;
  canonicalExamples: string[];
  subcategoryIds: string[];
  filterFields?: string[];
};

export type CatalogTaxonomyGroup = {
  name: string;
  types: CatalogTaxonomyType[];
};

export type CatalogTaxonomyFilterType = 'multi_select' | 'single_select' | 'range' | 'boolean';

export type CatalogTaxonomyFilter = {
  key: string;
  label: string;
  type: CatalogTaxonomyFilterType;
  values?: string[];
  unit?: string;
};

export type CatalogTaxonomyActivity = {
  activityId: string;
  name: string;
  filters?: CatalogTaxonomyFilter[];
  groups: CatalogTaxonomyGroup[];
};
