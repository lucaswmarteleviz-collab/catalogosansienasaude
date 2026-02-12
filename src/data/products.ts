export interface Product {
  id: string;
  name: string;
  price: number;
  ref: string;
  density: 'D28' | 'D33';
  height: number;
  maxWeight: number;
  dimensions: string;
  features: string[];
}

export const products: Product[] = [
  {
    id: 'd28-10',
    name: 'Colchão Hospitalar D28 - 10cm',
    price: 215.15,
    ref: 'D28-10',
    density: 'D28',
    height: 10,
    maxWeight: 80,
    dimensions: '1,88m x 0,88m',
    features: ['Capa Bagum', 'Impermeável', 'Anti-ácaro', 'Anti-fungo', 'Lavável'],
  },
  {
    id: 'd28-12',
    name: 'Colchão Hospitalar D28 - 12cm',
    price: 243.39,
    ref: 'D28-12',
    density: 'D28',
    height: 12,
    maxWeight: 90,
    dimensions: '1,88m x 0,88m',
    features: ['Capa Bagum', 'Impermeável', 'Anti-ácaro', 'Anti-fungo', 'Lavável'],
  },
  {
    id: 'd28-14',
    name: 'Colchão Hospitalar D28 - 14cm',
    price: 271.63,
    ref: 'D28-14',
    density: 'D28',
    height: 14,
    maxWeight: 100,
    dimensions: '1,88m x 0,88m',
    features: ['Capa Bagum', 'Impermeável', 'Anti-ácaro', 'Anti-fungo', 'Lavável'],
  },
  {
    id: 'd28-15',
    name: 'Colchão Hospitalar D28 - 15cm',
    price: 285.76,
    ref: 'D28-15',
    density: 'D28',
    height: 15,
    maxWeight: 100,
    dimensions: '1,88m x 0,88m',
    features: ['Capa Bagum', 'Impermeável', 'Anti-ácaro', 'Anti-fungo', 'Lavável'],
  },
  {
    id: 'd33-10',
    name: 'Colchão Hospitalar D33 - 10cm',
    price: 230.20,
    ref: 'D33-10',
    density: 'D33',
    height: 10,
    maxWeight: 100,
    dimensions: '1,88m x 0,88m',
    features: ['Capa Bagum', 'Impermeável', 'Anti-ácaro', 'Anti-fungo', 'Lavável'],
  },
  {
    id: 'd33-12',
    name: 'Colchão Hospitalar D33 - 12cm',
    price: 260.43,
    ref: 'D33-12',
    density: 'D33',
    height: 12,
    maxWeight: 110,
    dimensions: '1,88m x 0,88m',
    features: ['Capa Bagum', 'Impermeável', 'Anti-ácaro', 'Anti-fungo', 'Lavável'],
  },
  {
    id: 'd33-14',
    name: 'Colchão Hospitalar D33 - 14cm',
    price: 290.65,
    ref: 'D33-14',
    density: 'D33',
    height: 14,
    maxWeight: 120,
    dimensions: '1,88m x 0,88m',
    features: ['Capa Bagum', 'Impermeável', 'Anti-ácaro', 'Anti-fungo', 'Lavável'],
  },
  {
    id: 'd33-15',
    name: 'Colchão Hospitalar D33 - 15cm',
    price: 305.77,
    ref: 'D33-15',
    density: 'D33',
    height: 15,
    maxWeight: 120,
    dimensions: '1,88m x 0,88m',
    features: ['Capa Bagum', 'Impermeável', 'Anti-ácaro', 'Anti-fungo', 'Lavável'],
  },
];
