import { defineConfig } from 'orval';
import { API_SWAGGER_PATH } from './next.constants.mjs';

module.exports = defineConfig({
  ivan: {
    output: {
      mode: 'tags-split',
      target: 'api/services.ts',
      schemas: 'api/types',
      client: 'react-query',
      prettier: true,
      override: {
        mutator: {
          path: './util/fetcher/axios.ts',
          name: 'axios',
        },
        query: {
          useQuery: true,
          useInfinite: false,
        },
      },
    },
    input: {
      target: API_SWAGGER_PATH,
    },
  },
});
