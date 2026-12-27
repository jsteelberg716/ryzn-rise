/** Where each food lies on its plate (560 wide) and on its picture
 *  (public/phone/foods): x, y, width, height, then x, y on the picture. The
 *  empty plate is the top left 560 x 560 of the picture. The one
 *  that flies first comes first. */
export type Food = [number, number, number, number, number, number];
export interface Dish {
  sheet: string;
  w: number;
  h: number;
  foods: Food[];
}

export const PLATE_PX = 560;

export const DISHES: Record<'bowl' | 'steak' | 'fruit' | 'tuna', Dish> = {
  bowl: {
    sheet: '/phone/foods/bowl.webp',
    w: 1180,
    h: 862,
    foods: [
      [87, 19, 200, 232, 562, 277],
      [271, 35, 248, 225, 764, 277],
      [448, 200, 84, 103, 240, 738],
      [249, 228, 106, 108, 132, 738],
      [17, 174, 259, 255, 826, 0],
      [276, 224, 262, 275, 562, 0],
      [72, 318, 246, 225, 562, 511],
      [279, 427, 130, 124, 0, 738],
      [36, 9, 309, 196, 810, 511],
    ],
  },
  steak: {
    sheet: '/phone/foods/steak.webp',
    w: 1180,
    h: 579,
    foods: [
      [204, 14, 250, 181, 799, 229],
      [64, 59, 235, 189, 562, 229],
      [390, 162, 121, 125, 709, 420],
      [163, 139, 248, 225, 743, 0],
      [388, 284, 116, 115, 832, 420],
      [50, 238, 179, 227, 562, 0],
      [152, 325, 177, 193, 993, 0],
      [301, 356, 145, 159, 562, 420],
    ],
  },
  fruit: {
    sheet: '/phone/foods/fruit.webp',
    w: 1180,
    h: 682,
    foods: [
      [158, 44, 129, 160, 751, 513],
      [267, 40, 251, 225, 828, 0],
      [47, 74, 146, 216, 809, 291],
      [147, 170, 245, 220, 562, 291],
      [372, 242, 156, 181, 957, 291],
      [37, 234, 264, 289, 562, 0],
      [276, 338, 187, 169, 562, 513],
    ],
  },
  tuna: {
    sheet: '/phone/foods/tuna.webp',
    w: 1180,
    h: 1030,
    foods: [
      [62, 22, 232, 252, 0, 778],
      [265, 46, 232, 234, 234, 778],
      [442, 204, 93, 104, 715, 778],
      [237, 222, 121, 125, 468, 778],
      [280, 235, 253, 259, 844, 492],
      [23, 247, 280, 284, 562, 492],
      [255, 419, 122, 117, 591, 778],
      [21, 22, 512, 490, 562, 0],
    ],
  },
};
