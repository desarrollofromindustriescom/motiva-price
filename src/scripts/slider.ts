import P11 from '@pictures/c883ec40-e15b-4d34-896b-a8953bb943e4.png';
import P21 from '@pictures/27f02334-ebaa-4bda-8ca7-17722db92690.png';
import P31 from '@pictures/e374a514-ec57-4e08-864d-6e874b0e043c.png';
import P41 from '@pictures/cbd594ac-5f42-4c9b-ab1f-7a897a19c6e8.png';
import P51 from '@pictures/a50f441a-b44f-48ba-ba82-be1cc74ce3e8.png';

export const slider: {
   visible: boolean,
   index: number,
   length: number,
   pictures: ImageMetadata[][],
   handlers: HTMLButtonElement[],
   open: (index: number) => void,
   close: () => void,
   prev: () => void,
   next: () => void,
} = {
   visible: false,
   index: 0,
   length: 0,
   pictures: [
      [P11],
      [P21],
      [P31],
      [P41],
      [P51],
   ],
   handlers: [],
   open: () => {},
   close: () => {},
   prev: () => {},
   next: () => {},
}