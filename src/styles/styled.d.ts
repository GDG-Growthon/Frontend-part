import 'styled-components';
import type { AppTheme } from './theme';

// styled-components에서 props.theme 자동완성이 되도록 타입 연결
declare module 'styled-components' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends AppTheme {}
}
